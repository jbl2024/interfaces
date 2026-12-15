"""Optional browser smoke tests. Run with Python + Playwright + Chromium.

Environment note: this suite serves the CHECKOUT ROOT over HTTP, so it also
validates standalone specimen operation from a checkout (file://-equivalent);
the dist/ production output is covered by tests/journeys.py (make test-browser).

The specimens share an action contract, not a presentation: controls carry
data-action/data-value/data-field attributes (apps.js), fixtures are fixed, and
comparison panes sync through interfaces:action messages. These checks therefore
drive that contract over real HTTP pages (so self-hosted fonts load) and assert
outcomes — pressed state, visible close buttons, row counts, readout text — never
style-specific classes or button labels. Dedicated renderers may look entirely
different and still pass.

Run from the project root:  python tests/inline_smoke.py
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
from urllib.parse import urlsplit, unquote
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import json, re, shutil, sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from tools import build_site

STYLES = [s['id'] for s in json.loads((ROOT/'assets/catalog.js').read_text().split(' = ', 1)[1].rstrip(';\n'))['styles']]
GENERATED = set(build_site.generate())  # published under dist/ only; not in a fresh checkout

# Phase 1: every local reference in a source HTML file resolves (generated pages are
# built into dist/ at publish time, so references to them are skipped here).
failures = []; count = 0
for f in ROOT.rglob('*.html'):
    if f.relative_to(ROOT).parts[0] in ('dist', 'release-qa'):
        continue
    soup = BeautifulSoup(f.read_text(), 'html.parser')
    for el in soup.find_all(['a', 'link', 'script', 'img', 'iframe']):
        u = el.get('href') or el.get('src')
        if not u:
            continue
        q = urlsplit(u)
        if q.scheme or not q.path:
            continue
        rel = (f.parent / unquote(q.path)).resolve().relative_to(ROOT).as_posix()
        if rel in GENERATED:
            continue
        count += 1
        if not (f.parent / unquote(q.path)).exists():
            failures.append((str(f.relative_to(ROOT)), u))
assert not failures, failures
print(f'PASS: {count} local asset and navigation references across source HTML files')


class BrowserServer(ThreadingHTTPServer):
    # Avoid dropping bursts of simultaneous stylesheet, script and font requests.
    request_queue_size = 128


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass


server = BrowserServer(('127.0.0.1', 0), partial(Quiet, directory=str(ROOT)))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}'


def first(page, sel):
    loc = page.locator(sel)
    assert loc.count() >= 1, f'missing {sel}'
    return loc.first


def act(page, action, value=''):
    """Drive one shared action: click the visible control when the style renders
    one, otherwise use the interfaces:action sync protocol (same handler as the
    laboratory uses) so every dedicated renderer is covered uniformly."""
    sel = f'[data-action={action}]' + (f'[data-value={value}]' if value else '')
    loc = page.locator(sel)
    if loc.count() and loc.first.is_visible():
        loc.first.click()
    elif action == 'units' and page.locator('[data-aqua-unit=f]').count():
        page.locator('[data-aqua-unit=f]').check()
    elif action == 'alerts' and page.locator('[data-aqua-notice]').count():
        cb = page.locator('[data-aqua-notice]')
        (cb.uncheck() if cb.is_checked() else cb.check())
    else:
        page.evaluate(
            "window.dispatchEvent(new MessageEvent('message',{data:{type:'interfaces:action',"
            "action:'%s',value:'%s'},origin:location.origin,source:window}))" % (action, value))
    page.wait_for_timeout(150)


def pulse_journey(page, s):
    page.goto(base + f'/showroom/pulse-{s}.html')
    page.locator('#app, main').first.wait_for()
    page.wait_for_timeout(150)
    # apps.js specimens render into #app; a self-contained supplied page (e.g.
    # atompunk) has no #app and speaks the same protocol from <body>.
    scope = page.locator('#app') if page.locator('#app > *').count() else page.locator('body')
    initial = scope.inner_text()
    before_html = scope.inner_html()
    act(page, 'units', 'f')
    if page.locator('[data-action=units][data-value=f]').count():
        assert first(page, '[data-action=units][data-value=f]').get_attribute('aria-pressed') == 'true'
    assert scope.inner_html() != before_html, 'units action changed nothing observable'
    act(page, 'range', 'week')
    if page.locator('[data-action=range][data-value=week]').count():
        assert first(page, '[data-action=range][data-value=week]').get_attribute('aria-pressed') == 'true'
    before_html = scope.inner_html()
    act(page, 'alerts')
    assert scope.inner_html() != before_html, 'alerts toggle changed nothing observable'
    act(page, 'reset')
    if page.locator('[data-action=units][data-value=c]').count():
        assert first(page, '[data-action=units][data-value=c]').get_attribute('aria-pressed') == 'true'
    assert scope.inner_text() == initial, 'reset did not restore the initial render'


def record_count(page):
    """Records are list rows with select buttons, or — in the card-stack
    composition — card-index buttons. Both are the shared contract."""
    return page.locator('[data-action=select]').count() + page.locator('.card-index-btn').count()


def archive_journey(page, s):
    page.goto(base + f'/showroom/archive-{s}.html')
    first(page, '[data-field=query]').fill('domestic')
    page.wait_for_timeout(150)
    assert record_count(page) == 1, 'query did not narrow to one record'
    sel = page.locator('[data-action=select]')
    if sel.count():
        sel.first.click()
        assert first(page, '[data-action=close]').is_visible(), 'select did not open a record'
        first(page, '[data-action=close]').click()
    first(page, '[data-action=save]').click()
    assert first(page, '[data-action=save]').get_attribute('aria-pressed') == 'true'
    first(page, '[data-action=savedOnly]').click()
    assert record_count(page) == 1, 'saved filter lost the record'
    act(page, 'reset')
    assert record_count(page) == 6 and not first(page, '[data-field=query]').input_value()


def daily_journey(page, s):
    page.goto(base + f'/showroom/daily-{s}.html')
    assert record_count(page) == 4, 'edition does not list four stories'
    sel = page.locator('[data-action=select]')
    if sel.count():
        sel.first.click()
        assert first(page, '[data-action=close]').is_visible(), 'select did not open a story'
        first(page, '[data-action=close]').click()
        assert record_count(page) == 4, 'close did not return to the edition'
    else:
        page.locator('.card-index-btn[data-value="1"]').click()
        page.wait_for_timeout(150)
        assert 'card 2 of 4' in page.locator('.card-count').inner_text().lower(), 'card navigation did not change the current card'
    first(page, '[data-action=save]').click()
    assert first(page, '[data-action=save]').get_attribute('aria-pressed') == 'true'

    act(page, 'reset')
    assert record_count(page) == 4
    assert first(page, '[data-action=save]').get_attribute('aria-pressed') == 'false'


def component_check(c, sc, page):
    st = sc.locator('.demo-status')
    def status():
        return st.inner_text().lower()  # some styles render status text in CSS uppercase
    if c == 'button':
        first(page, '.component-demo [data-demo=action]').click()
        assert 'completed' in status()
    elif c == 'input':
        sc.locator('input').fill('Ada')
        first(page, '.component-demo .demo-form button').click()
        assert 'valid' in status()
    elif c == 'select':
        sc.locator('select').select_option('Culture')
        assert 'culture' in status()
    elif c == 'toggle':
        sc.locator('input[type=checkbox]').check()
        assert 'on.' in status()
    elif c == 'navigation':
        sc.get_by_role('button', name='Settings').click()
        assert 'settings' in status()
    elif c == 'table':
        sc.locator('.demo-sort').click()
        assert 'descending' in status()
    elif c == 'alert':
        first(page, '.component-demo [data-demo=dismiss]').click()
        assert not sc.locator('.demo-alert').is_visible()
        first(page, '.component-demo [data-demo=restore]').click()
        assert sc.locator('.demo-alert').is_visible()
    elif c == 'dialog':
        first(page, '.component-demo [data-demo=open]').click()
        assert sc.locator('dialog').is_visible()
        sc.locator('dialog button').click()
        assert not sc.locator('dialog').is_visible()
    elif c == 'progress':
        sc.locator('input[type=range]').fill('70')
        assert '70%' in status()
    elif c == 'badge':
        assert sc.get_by_text(re.compile('published', re.I)).first.is_visible()
    elif c == 'accordion':
        sc.locator('summary').first.click()
        assert sc.locator('details').first.get_attribute('open') is not None
    elif c == 'search':
        sc.locator('input[type=search]').fill('atlas')
        assert status() == '1 results'


def find_chrome():
    import os
    for candidate in [os.environ.get('CHROME'), shutil.which('chromium'), shutil.which('google-chrome')]:
        if candidate:
            return candidate
    raise SystemExit('no chromium/google-chrome binary found; set CHROME')


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=find_chrome(), args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 1440, 'height': 1000})
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))

    requested = sys.argv[1:] or STYLES
    assert set(requested) <= set(STYLES), 'unknown style id'
    for s in requested:
        if s == 'unix-workstation':
            page.goto(base + '/showroom/pulse-unix-workstation.html')
            page.locator('.workspace[data-view="2"]').press('Enter')
            assert page.locator('[data-pane]:visible').count() == 1
            page.locator('[data-value=week]').press('Enter')
            assert page.locator('.energy.maximised').is_visible()
            page.locator('.energy .mini').press('Enter')
            assert page.locator('.energy .workarea').is_hidden()
            page.locator('.dock-control[data-mini="2"]').press('Enter')
            assert page.locator('[data-value=week][aria-pressed=true]').is_visible()
            page.locator('.footer-strip button').press('Enter')
            assert page.locator('[data-value=today][aria-pressed=true]').is_visible()
            assert page.locator('.workarea:visible').count() == 3
        if s == 'atari-st':
            page.goto(base + '/showroom/component-atari-st.html?component=input')
            field = page.locator('.demo-form input')
            field.fill('Ada Lovelace')
            page.locator('.full-box').press('Enter')
            page.locator('.close-box').press('Enter')
            assert page.locator('.window').is_hidden()
            page.locator('.desktop-icon').press('Enter')
            assert field.input_value() == 'Ada Lovelace'
            page.locator('.window-status button').click()
            assert field.input_value() == ''
            assert page.locator('.full-box').get_attribute('aria-pressed') == 'false'
        pulse_journey(page, s)
        archive_journey(page, s)
        daily_journey(page, s)
        for c in ['button', 'input', 'select', 'toggle', 'navigation', 'table', 'alert', 'dialog', 'progress', 'badge', 'accordion', 'search']:
            page.goto(base + f'/showroom/component-{s}.html?component={c}')
            sc = page.locator('.component-demo')
            sc.wait_for()
            component_check(c, sc, page)
        page.set_viewport_size({'width': 390, 'height': 844})
        for a in ['pulse', 'archive', 'daily', 'system']:
            page.goto(f'{base}/showroom/{a}-{s}.html')
            w = page.evaluate('document.documentElement.scrollWidth')
            assert w <= 391, (s, a, w)
        page.goto(f'{base}/showroom/component-{s}.html?component=button')
        w = page.evaluate('document.documentElement.scrollWidth')
        assert w <= 391, (s, 'component', w)
        page.set_viewport_size({'width': 1440, 'height': 1000})
        print('PASS application, component and responsive checks:', s, flush=True)

    # Comparison panes stay in sync through the action contract.
    page.goto(base + '/laboratory.html?app=pulse&left=swiss&right=skeuo')
    left = page.frame_locator('#left-frame'); right = page.frame_locator('#right-frame')
    left.locator('[data-action=units][data-value=f]').first.click()
    right.get_by_text('54°F', exact=False).first.wait_for()
    print('PASS laboratory synchronisation')

    page.goto(base + '/specimens.html?component=dialog&style=swiss')
    frame = page.frame_locator('.spec-card[data-style=swiss] iframe')
    frame.get_by_role('button', name='Open dialog').click()
    assert frame.locator('dialog').is_visible()
    frame.get_by_role('button', name='Close').click()
    assert not frame.locator('dialog').is_visible()
    print('PASS embedded component specimen')

    # Publication pages over the same HTTP server.
    page.goto(base + '/styles.html'); page.locator('#style-search').fill('Swiss'); assert page.locator('#style-count').inner_text() == '1 style'
    page.goto(base + '/search.html?q=Giscardpunk'); assert page.locator('#search-results article').count() > 0
    page.set_viewport_size({'width': 390, 'height': 844})
    page.goto(base + '/index.html'); assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
    page.set_viewport_size({'width': 1440, 'height': 1000})
    assert not errors, errors
    print('PASS catalogue, search, responsive mobile overflow, JS errors check')
    browser.close()
server.shutdown()
print('ALL PASS')
