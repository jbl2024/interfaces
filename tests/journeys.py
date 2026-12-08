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
import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def find_chrome():
    for name in (os.environ.get('CHROME'), shutil.which('chromium'), shutil.which('google-chrome')):
        if name and (Path(name).is_file() or shutil.which(name)):
            return name
    sys.exit('no chromium/google-chrome binary found; set CHROME')


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
    Thread(target=server.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{server.server_port}'
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=find_chrome(), args=['--no-sandbox'])
        page = browser.new_page(viewport={'width': 1440, 'height': 900})
        page.on('pageerror', lambda e: errors.append(str(e)))

        # Journey A — discover by style: monograph -> specimens -> compare keeps style/app.
        page.goto(base + '/styles/memphis.html')
        plates = page.locator('.specimen-plates .plates-grid a')
        assert plates.count() == 4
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
        page.goto(base + '/showroom.html?app=archive&collection=Forgotten+Computers')
        assert '18 of 85 styles' in page.locator('#sheet-count').inner_text()
        first = page.locator('[data-app-section="archive"] .sheet-card:not([hidden]) .sheet-thumb').first
        href = first.get_attribute('href')
        assert 'return=' in href, href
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
        assert '85 of 85 styles' in page.locator('#sheet-count').inner_text()
        page.goto(base + '/showroom.html?app=archive&q=zzzz-no-match')
        assert not page.locator('#sheet-empty').is_hidden()
        page.locator('#sheet-empty-clear').click()
        assert '85 of 85 styles' in page.locator('#sheet-count').inner_text()

        # Journey D — search alias -> monograph; monograph back link with return context.
        page.goto(base + '/search.html?q=Giscardpunk')
        assert page.locator('#search-results article').count() > 0
        page.goto(base + '/styles.html?q=swiss')
        card = page.locator('#style-grid article:not([hidden]) a').first
        card.click()
        page.wait_for_url('**/styles/swiss.html**')
        assert '/styles/swiss.html' in page.url and 'return=' in page.url, page.url
        assert page.locator('.back a').inner_text() == '← Back to collection'

        # Mobile viewport: specimen nav wraps, lab defaults usable, no page overflow.
        mob = browser.new_page(viewport={'width': 390, 'height': 844})
        mob.on('pageerror', lambda e: errors.append('mobile: ' + str(e)))
        mob.goto(base + '/showroom/archive-terminal.html')
        assert mob.locator('.spec-nav').is_visible()
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/laboratory.html?app=pulse&left=swiss&right=brutal')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/showroom.html?app=system')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/styles/memphis.html')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')
        mob.goto(base + '/styles.html?q=memphis')
        assert mob.evaluate('document.documentElement.scrollWidth <= 390')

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
