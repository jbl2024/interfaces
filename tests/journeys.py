"""Optional browser acceptance journeys for the UX implementation guide.

Run with Playwright + a Chrome/Chromium binary on PATH as `chromium` or
`google-chrome` (or set CHROME):  python tests/journeys.py
Covers journeys A-E from docs/interfaces-ux-implementation-guide.md §12.2 at
1440x900 and 390x844: axis switching, return context, history traversal,
compare synchronisation/swap/scenario/display, and failure cases.
"""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import os
import re
import shutil
import sys
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def find_chrome():
    for name in (os.environ.get('CHROME'), shutil.which('chromium'), shutil.which('google-chrome')):
        if name and (Path(name).is_file() or shutil.which(name)):
            return name
    sys.exit('no chromium/google-chrome binary found; set CHROME')


class BrowserServer(ThreadingHTTPServer):
    # Avoid dropping bursts of simultaneous stylesheet, script and font requests.
    request_queue_size = 128


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def archive_focus_return(page, base):
    # Keep the full list. Filtering to one record hides the scroll regression.
    for width in (390, 1440):
        page.set_viewport_size({'width': width, 'height': 844})
        for style in ('anti-design', 'typographic-computing', 'palm', 'windows31'):
            page.goto(f'{base}/showroom/archive-{style}.html?embed=1')
            title = page.locator('[data-action=select][data-value=b]')
            title.press('Enter')
            page.locator('[data-action=close]').press('Enter')
            expect(title).to_be_focused()
            assert title.evaluate("""el => {
                const {top, bottom} = el.getBoundingClientRect();
                const css = getComputedStyle(el);
                const ring = parseFloat(css.outlineWidth) + parseFloat(css.outlineOffset);
                return el.matches(':focus-visible') && top >= ring && bottom + ring <= innerHeight;
            }"""), (style, width, title.bounding_box())
            page.keyboard.press('Tab')
            expect(page.locator('[data-action=save][data-value=b]')).to_be_focused()


def browse_urls(page, base):
    # The static links use both spellings of a space. Loading a valid link
    # must not rewrite its query, append defaults or discard its fragment.
    for route in ('styles.html', 'showroom.html', 'laboratory.html', 'specimens.html'):
        page.goto(f'{base}/{route}')
        assert page.url == f'{base}/{route}', page.url
    for collection in ('Systems%20of%20Order', 'Systems+of+Order'):
        url = f'{base}/styles.html?collection={collection}'
        page.goto(url)
        assert page.url == url, page.url
        assert page.locator('#collection').input_value() == 'Systems of Order'
        page.locator('#clear-filters').press('Enter')
        assert page.url == base + '/styles.html', page.url
        page.go_back()
        assert page.url == url, page.url
        assert page.locator('#collection').input_value() == 'Systems of Order'
    for app in ('pulse', 'daily', 'archive', 'system'):
        url = f'{base}/showroom.html?app={app}'
        page.goto(url)
        assert page.url == url, page.url
        assert page.locator('#app-select').input_value() == app
        assert page.locator(f'[data-app-section="{app}"]').is_visible()
    url = base + '/showroom.html?view=gallery&app=archive#main'
    page.goto(url)
    assert page.url == url, page.url
    page.locator('button[data-view=contact]').press('Enter')
    contact = page.url
    assert 'view=gallery' not in contact
    page.go_back()
    assert page.url == url, page.url
    expect(page.locator('button[data-view=gallery]')).to_have_attribute('aria-pressed', 'true')
    page.go_forward()
    assert page.url == contact, page.url
    # Changing the live frame must not add another history entry.
    page.locator('[data-app-tab=daily]').press('Enter')
    preview = page.frame_locator('#show-frame').locator('body')
    expect(preview).to_have_attribute('data-app', 'daily')
    daily = page.url
    page.go_back()
    assert page.url == contact, page.url
    expect(preview).to_have_attribute('data-app', 'archive')
    page.go_forward()
    assert page.url == daily, page.url
    expect(preview).to_have_attribute('data-app', 'daily')


def comparison_and_component_urls(page, base):
    comparison = base + '/laboratory.html?right=isotype&left=memphis&app=pulse#main'
    page.goto(comparison)
    assert page.url == comparison, page.url
    left = page.frame_locator('#left-frame').locator('body')
    expect(left).to_have_attribute('data-style', 'memphis')
    page.locator('#lab-swap').press('Enter')
    expect(left).to_have_attribute('data-style', 'isotype')
    swapped = page.url
    page.go_back()
    assert page.url == comparison, page.url
    expect(left).to_have_attribute('data-style', 'memphis')
    page.go_forward()
    assert page.url == swapped, page.url
    expect(left).to_have_attribute('data-style', 'isotype')

    components = base + '/specimens.html?style=swiss'
    page.goto(components)
    assert page.url == components, page.url
    assert page.locator('#component-grid iframe[src]').count() == 1
    card = page.locator('.spec-card[data-style=swiss]')
    frame = card.frame_locator('iframe')
    frame.locator('.component-demo [data-demo=action]').wait_for()
    page.locator('#component-select').select_option('dialog')
    modal = page.url
    assert 'component=dialog' in modal and 'style=swiss' in modal
    frame.get_by_role('button', name='Open dialog').wait_for()
    page.go_back()
    assert page.url == components, page.url
    assert page.locator('#component-select').input_value() == 'button'
    frame.locator('.component-demo [data-demo=action]').wait_for()
    page.go_forward()
    assert page.url == modal, page.url
    frame.get_by_role('button', name='Open dialog').press('Enter')
    expect(frame.locator('dialog')).to_be_visible()
    assert card.locator('.component-link').get_attribute('href').endswith('?component=dialog')


def rectangle_essay(browser, base):
    """The three interactive illustrations must work without JavaScript."""
    page = browser.new_page(java_script_enabled=False, reduced_motion='reduce')
    for width in (390, 1440):
        page.set_viewport_size({'width': width, 'height': 900})
        page.goto(base + '/journal/2026-12-24-all-i-wanted-was-a-rectangle.html')
        hero = page.locator('.article-hero img')
        expect(hero).to_have_attribute('width', '1774')
        hero.evaluate('img => img.decode()')
        selected = hero.evaluate('img => img.currentSrc')
        assert selected.endswith('-480.webp' if width == 390 else '/rectangle-hero.webp'), selected
        expect(page.locator('figure.rect')).to_have_count(10)

        text = page.locator('#large ~ .box')
        size = text.bounding_box()['height']
        toggle = page.get_by_label('Enlarge the type')
        toggle.press('Space')
        assert text.bounding_box()['height'] > size
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        toggle.press('Space')

        summary = page.locator('.rect summary')
        notice = page.locator('.rect details .box')
        summary.press('Enter')
        expect(notice).to_be_hidden()
        summary.press('Space')
        expect(notice).to_be_visible()
        expect(notice).to_have_css('animation-name', 'none')

        offset = page.get_by_label('Move the shadow down six pixels')
        for pixels in (6, 0):
            offset.press('Space')
            expect(page.locator('.shadow .box')).to_have_css('box-shadow', re.compile(f'0px {pixels}px 12px'))
    page.close()


def main():
    # Publication journeys run against the built dist/ (generated styles/ and
    # journal/ pages exist only there); fall back to the checkout for file-mode.
    serve = ROOT / 'dist' if (ROOT / 'dist' / 'styles').is_dir() else ROOT
    server = BrowserServer(('127.0.0.1', 0), partial(Quiet, directory=str(serve)))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=find_chrome(), args=['--no-sandbox'])
        rectangle_essay(browser, base)
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.on('pageerror', lambda e: errors.append(str(e)))

        # Check both edges beyond the desktop cap and at each narrower gutter.
        for width in (1800, 768, 390):
            page.set_viewport_size({'width': width, 'height': 900})
            for route in ('index', 'styles', 'showroom', 'laboratory', 'journal', 'search'):
                page.goto(f'{base}/{route}.html')
                nav = page.locator('.publication-header nav').bounding_box()
                for selector in ('main', '.shell > footer'):
                    box = page.locator(selector).bounding_box()
                    assert (box['x'], box['width']) == (nav['x'], nav['width']), (route, width, selector)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), (route, width)
        page.set_viewport_size({'width': 1440, 'height': 900})
        browse_urls(page, base)
        comparison_and_component_urls(page, base)

        # Journey A — discover by style: monograph -> specimens -> compare keeps style/app.
        page.goto(base + '/styles/memphis.html')
        plates = page.locator('.specimen-plates .plates-grid a')
        assert plates.count() == 4
        for plate in plates.all():
            box = plate.bounding_box()
            assert abs(box['height'] - box['width'] * .75) < 1, box
            image = plate.locator('img').bounding_box()
            assert abs(image['width'] - box['width']) <= 3, image
            assert abs(image['y'] - box['y']) <= 2, image
        plates.nth(2).click()  # Archive specimen
        page.wait_for_url('**/showroom/archive-memphis.html')
        assert page.url.endswith('/showroom/archive-memphis.html'), page.url
        nav = page.locator('.spec-nav')
        assert 'Archive' in nav.locator('.spec-row-apps a[aria-current="page"]').inner_text()
        nav.locator('.spec-row-apps a', has_text='Pulse').click()  # switch app keeps style
        page.wait_for_url('**/showroom/pulse-memphis.html')
        assert page.url.endswith('/showroom/pulse-memphis.html')
        nav.locator('.spec-style-select').select_option('isotype')  # style select keeps app
        page.wait_for_url('**/showroom/pulse-isotype.html')
        assert page.url.endswith('/showroom/pulse-isotype.html')
        nav.locator('.spec-links a', has_text='Compare').click()
        page.wait_for_url('**/laboratory.html**')
        assert 'left=isotype' in page.url and 'app=pulse' in page.url, page.url
        page.go_back()
        assert 'pulse-isotype.html' in page.url, page.url

        # Journey B — return context: filtered showroom -> specimen -> Exit restores filter.
        # Links stay clean at load (crawlers see canonical URLs); the return
        # context is stamped onto the href only when the visitor uses the link.
        page.goto(base + '/showroom.html?app=archive&collection=Forgotten+Computers')
        assert '18 of 85 styles' in page.locator('#sheet-count').inner_text()
        first = page.locator('[data-app-section="archive"] .sheet-card:not([hidden]) .sheet-thumb').first
        href = first.get_attribute('href')
        assert 'return=' not in href, href
        first.hover()
        assert 'return=' not in first.get_attribute('href'), 'hover alone must not decorate'
        first.click()
        page.wait_for_url('**/showroom/archive-*.html**')
        assert 'return=' in page.url, page.url
        page.locator('.spec-exit').click()
        page.wait_for_url('**/showroom.html**')
        assert 'collection=Forgotten+Computers' in page.url and 'app=archive' in page.url, page.url
        assert '18 of 85 styles' in page.locator('#sheet-count').inner_text()
        # invalid return context is rejected, not followed
        page.goto(base + '/showroom/pulse-swiss.html?return=' + 'https%3A%2F%2Fevil.example%2Fshowroom.html')
        exit_href = page.locator('.spec-exit').get_attribute('href')
        assert 'evil' not in exit_href and exit_href == '../showroom.html', exit_href  # origin stripped, not followed
        page.goto(base + '/showroom/pulse-swiss.html?return=' + 'javascript%3Aalert(1)')
        assert page.locator('.spec-exit').get_attribute('href') == '../showroom.html?app=pulse'

        # Journey C — compare: sync, swap, scenario, display, deep link.
        page.goto(base + '/laboratory.html?app=pulse&left=memphis&right=isotype&scenario=fahrenheit')
        left = page.frame_locator('#left-frame')
        right = page.frame_locator('#right-frame')
        right.get_by_text('54°F', exact=True).wait_for()
        left.get_by_role('button', name='°C', exact=True).click()  # sync on: forwards
        right.get_by_text('12°C', exact=True).wait_for()
        page.locator('#sync').uncheck()
        left.get_by_role('button', name='°F', exact=True).click()
        page.wait_for_timeout(300)
        assert right.get_by_text('12°C', exact=True).is_visible()  # not forwarded
        page.locator('#lab-swap').click()
        assert page.locator('#left-style').input_value() == 'isotype'
        assert 'left=isotype' in page.url
        page.locator('#view-left').click()
        assert 'display=left' in page.url
        assert page.locator('.compare.show-left').count() == 1
        page.locator('#view-both').click()
        page.goto(base + '/laboratory.html?app=pulse&left=her&right=nosedive&display=right')
        assert page.locator('.compare.show-right').count() == 1
        # invalid ids fall back without blank screens
        page.goto(base + '/laboratory.html?app=pulse&left=bogus&right=also-bogus')
        assert page.locator('#left-frame').get_attribute('src').endswith('pulse-swiss.html?embed=1')
        page.goto(base + '/showroom.html?app=bogus')
        assert page.locator('#app-select').input_value() == 'pulse'
        assert 'bogus' not in page.url, page.url
        assert '85 of 85 styles' in page.locator('#sheet-count').inner_text()
        page.goto(base + '/showroom.html?app=archive&q=zzzz-no-match')
        assert not page.locator('#sheet-empty').is_hidden()
        page.locator('#sheet-empty-clear').click()
        assert '85 of 85 styles' in page.locator('#sheet-count').inner_text()

        # Journey D — search alias -> monograph; monograph back link with return context.
        page.goto(base + '/search.html')
        page.keyboard.type('Amiga')
        assert page.locator('#global-search').input_value() == 'Amiga'
        page.goto(base + '/search.html?q=Giscardpunk')
        assert page.locator('#global-search:focus').input_value() == 'Giscardpunk'
        assert page.locator('#search-results article').count() > 0
        page.goto(base + '/styles.html?q=swiss')
        card = page.locator('#style-grid article:not([hidden]) a').first
        assert 'return=' not in card.get_attribute('href'), 'monograph links stay clean at load'
        card.click()
        page.wait_for_url('**/styles/swiss.html**')
        assert '/styles/swiss.html' in page.url and 'return=' in page.url, page.url
        assert page.locator('.back a').inner_text() == '← Back to collection'

        # Mobile viewport: specimen nav wraps, lab defaults usable, no page overflow.
        mob = browser.new_page(viewport={'width': 390, 'height': 844})
        mob.on('pageerror', lambda e: errors.append('mobile: ' + str(e)))
        mob.goto(base + '/showroom/archive-terminal.html')
        mob.locator('.spec-nav').wait_for(state='visible', timeout=5000)
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/laboratory.html?app=pulse&left=swiss&right=brutal')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/showroom.html?app=system')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/styles/memphis.html')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/styles.html?q=memphis')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')


        # Reviewer acceptance checklist (review §4): axis switches, return context, history, compare, keyboard.
        page.goto(base + '/showroom.html?app=archive&collection=Forgotten+Computers')
        page.locator('[data-app-section="archive"] .sheet-card[data-style="nextstep"] .sheet-thumb').click()
        page.wait_for_url('**/showroom/archive-nextstep.html**')
        assert 'return=' in page.url and 'Forgotten' in page.url  # return context carried
        # switch style NeXTSTEP -> Macintosh without changing the application
        page.locator('.spec-style-select').select_option('macintosh')
        page.wait_for_url('**/showroom/archive-macintosh.html**')
        assert 'archive-macintosh' in page.url and 'return=' in page.url
        # switch application Archive -> Pulse without changing the style
        page.locator('.spec-row-apps a', has_text='Pulse').click()
        page.wait_for_url('**/showroom/pulse-macintosh.html**')
        # open the monograph (style notes), then return to the filtered showroom
        page.locator('.spec-links a', has_text='Style notes').click()
        page.wait_for_url('**/styles/macintosh.html**')
        page.locator('.back a').click()
        page.wait_for_url('**/showroom.html**')
        assert 'collection=Forgotten+Computers' in page.url and 'app=archive' in page.url
        # browser Back restores the filtered list and scroll position
        page.evaluate('window.scrollTo(0, 600)')
        page.goto(base + '/styles/memphis.html')
        page.go_back()
        page.wait_for_timeout(400)
        assert 'collection=Forgotten+Computers' in page.url
        assert page.evaluate('window.scrollY') > 0  # scroll position restored
        # preconfigured comparison: Memphis vs ISOTYPE, sync, scenario, reset
        page.goto(base + '/laboratory.html?app=pulse&left=memphis&right=isotype')
        lf, rf = page.frame_locator('#left-frame'), page.frame_locator('#right-frame')
        rf.get_by_text('12°C', exact=True).wait_for()
        lf.get_by_role('button', name='°F', exact=True).click()
        rf.get_by_text('54°F', exact=True).wait_for()  # synchronised
        page.locator('#lab-scenario').select_option('week')
        lf.get_by_text('Week sample').first.wait_for()
        rf.get_by_text('Week sample').first.wait_for()  # scenario applied to both
        page.locator('#lab-reset').click()
        rf.get_by_text('12°C', exact=True).wait_for()
        # share URL restores configuration in a fresh tab
        share_url = page.url
        pg2 = browser.new_page(viewport={'width': 1440, 'height': 900})
        pg2.goto(share_url)
        assert pg2.locator('#left-style').input_value() == 'memphis'
        assert pg2.locator('#right-style').input_value() == 'isotype'
        pg2.frame_locator('#right-frame').get_by_text('12°C', exact=True).wait_for()
        pg2.close()
        # A local window action must preserve the open document and keyboard focus.
        for app in ('pulse', 'archive', 'daily', 'system', 'component'):
            page.goto(base + f'/showroom/{app}-aqua.html?embed=1')
            if app == 'archive':
                page.locator('[data-action=select]').first.click()
            before = page.locator('#window').inner_text()
            page.locator('#minimize').press('Enter')
            assert page.locator('#restore:focus').is_visible()
            page.keyboard.press('Enter')
            assert page.locator('#zoom:focus').is_visible()
            assert page.locator('#window').inner_text() == before
            page.keyboard.press('Enter')
            assert page.locator('#zoom').get_attribute('aria-pressed') == 'true'
            page.locator('#close').press('Enter')
            assert page.locator('#restore:focus').is_visible()
        for left_id, right_id in [('swiss','memphis'), ('skeuo','radical-minimalism'),
                                  ('amiga','atari-st'), ('isotype','cyberpunk'),
                                  ('retro','clinical-futurism'), ('braun','atompunk')]:
            page.goto(base + f'/laboratory.html?app=pulse&left={left_id}&right={right_id}')
            page.wait_for_function("document.querySelector('#lab-status').textContent.startsWith('Both ready')")
            page.locator('#lab-app').select_option('archive')
            page.locator('#lab-scenario').select_option('find')
            for frame in (lf, rf):
                frame.locator('[data-field=query]').first.wait_for()
                expect(frame.locator('[data-field=query]').first).to_have_value('domestic')
            page.locator('#lab-reset').click()
            assert 'scenario=' not in page.url
            page.go_back()
            assert page.locator('#lab-scenario').input_value() == 'find'
        page.locator('#left-style').select_option('amiga')
        page.wait_for_function("document.querySelector('#lab-status').textContent.startsWith('Both ready')")
        assert page.locator('#right-style').input_value() == 'atompunk'
        page.locator('#lab-app').select_option('pulse')
        page.locator('#lab-scenario').select_option('disruption')
        lf.locator('#notice-message').wait_for()
        page.locator('#lab-scenario').select_option('morning')
        lf.locator('#notice-message').wait_for(state='hidden')
        # display modes at three widths
        for w in (390, 768, 1440):
            vp = browser.new_page(viewport={'width': w, 'height': 900})
            vp.goto(base + '/laboratory.html?app=pulse&left=swiss&right=brutal')
            vp.wait_for_timeout(300)
            vp.locator('#view-left').click()
            assert vp.locator('.compare.show-left').count() == 1
            assert 'display=left' in vp.url
            vp.close()
        # keyboard: tab through the specimen toolbar, activate a link with Enter
        page.goto(base + '/showroom/pulse-memphis.html')
        page.keyboard.press('Tab')  # skip link
        focused = []
        for _ in range(12):
            fid = page.evaluate('document.activeElement && (document.activeElement.className || document.activeElement.tagName)')
            focused.append(str(fid))
            if 'spec-style-select' in ' '.join(focused):
                break
            page.keyboard.press('Tab')
        assert any('spec-style-select' in f for f in focused), focused
        # embed mode: no publication nav inside the frame document
        page.goto(base + '/showroom/pulse-memphis.html?embed=1')
        assert page.locator('.spec-nav').count() == 0

        archive_focus_return(page, base)

        # Storage disabled: browse and deep links still work.
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, storage_state=None)
        ctx.add_init_script('Object.defineProperty(window, "sessionStorage", { get() { throw new Error("blocked"); } });')
        sp = ctx.new_page()
        sp.goto(base + '/showroom.html?app=daily&view=gallery&q=memphis')
        count = sp.locator('#sheet-count').inner_text()
        assert ' of 85 styles' in count and not count.startswith('85'), count
        sp.goto(base + '/laboratory.html?app=archive&left=her&right=terminal')
        sp.frame_locator('#left-frame').get_by_text('A language of grids', exact=False).first.wait_for()
        ctx.close()

        browser.close()
    server.shutdown()
    assert not errors, errors
    print('PASS journeys A-E (1440x900, 390x844, storage-blocked context)')


if __name__ == '__main__':
    main()
