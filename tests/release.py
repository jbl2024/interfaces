"""Audit dist over HTTP. Run after make dist, from the checkout root."""
import argparse
import json
import os
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urljoin, urlsplit, unquote
from urllib.request import urlopen

from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

SIZES = [(320,700), (390,844), (768,1024), (1024,768), (1440,900), (1920,1080)]
ROOT = Path('dist')
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--engine', choices=['chromium','webkit','firefox'], default='chromium')
parser.add_argument('--out', type=Path, default=Path('release-qa'))
parser.add_argument('--styles', help='Comma-separated specimen subset')
args = parser.parse_args()
out = args.out / args.engine
out.mkdir(exist_ok=True, parents=True)
issues = []


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 128


server = Server(('127.0.0.1', 0), partial(Quiet, directory='dist'))
Thread(target=server.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{server.server_port}/'
routes = sorted(p.relative_to(ROOT).as_posix() for p in ROOT.rglob('*.html'))
assert 'styles/swiss.html' in routes, 'Run make dist first'


def inspect(route):
    with urlopen(base + route, timeout=15) as response:
        soup = BeautifulSoup(response.read(), 'html.parser')
    if not soup.title or not soup.html.get('lang'):
        issues.append([route, 'title or language'])
    if route.startswith('styles/') and route.endswith('.html'):
        canonical = soup.select_one('link[rel=canonical]')
        social = soup.select_one('meta[property="og:url"]')
        if not canonical or not social or canonical['href'] != social['content'] or not canonical['href'].endswith('/' + route):
            issues.append([route, 'canonical and social URL'])
    if soup.select_one('img:not([alt])'):
        issues.append([route, 'missing alt attribute'])
    for node in soup.select('[src], [href]'):
        target = urljoin(base + route, node.get('src') or node.get('href'))
        if target.startswith(base):
            path = unquote(urlsplit(target).path.lstrip('/')) or 'index.html'
            if not (ROOT / path).is_file():
                issues.append([route, path])


with ThreadPoolExecutor(max_workers=6) as pool:
    list(pool.map(inspect, routes))
print(len(routes), 'HTTP routes checked', len(issues), 'findings', flush=True)
with sync_playwright() as pw:
    executable = os.getenv(args.engine.upper() + '_PATH')
    browser = getattr(pw, args.engine).launch(executable_path=executable)
    page = browser.new_page(reduced_motion='reduce')
    page.on('pageerror', lambda e: issues.append([page.url, str(e)]))
    page.on('response', lambda r: issues.append([r.url, r.status]) if r.status >= 400 else None)
    selected = args.styles.split(',') if args.styles else None
    if selected:
        available = {Path(r).stem[6:] for r in routes if r.startswith('showroom/pulse-')}
        if set(selected) - available:
            parser.error('Unknown styles: ' + ', '.join(sorted(set(selected) - available)))
    captures = []
    for route in routes:
        specimen = route.startswith('showroom/')
        if not specimen and 'http-equiv="refresh"' in (ROOT / route).read_text().lower():
            continue
        if selected and (not specimen or Path(route).stem.split('-',1)[1] not in selected):
            continue
        page.goto(base + route + ('?embed=1' if specimen else ''))
        if specimen:
            if not page.locator('#app, main').first.inner_text().strip():
                issues.append([route, 'empty specimen'])
            # WebKit on macOS uses Option-Tab to include links and buttons.
            page.keyboard.press('Alt+Tab' if args.engine == 'webkit' else 'Tab')
            if not page.evaluate("document.activeElement.matches(':focus-visible')"):
                issues.append([route, 'first focus'])
        for w,h in SIZES if specimen else SIZES[1:2]:
            page.set_viewport_size(dict(width=w, height=h))
            width = page.evaluate('async () => {await document.fonts.ready; return document.documentElement.scrollWidth}')
            if width > w + 1:
                issues.append([route, w, width])
            if specimen and 'component-' not in route and w in (390,1440):
                name = f'{w}-{Path(route).stem}.jpg'
                page.screenshot(path=out/name, quality=80)
                captures.append(name)
        if len(captures) % 40 == 0 and specimen:
            print(route, len(captures), len(issues), flush=True)
    if not selected:
        static = browser.new_page(java_script_enabled=False)
        for route in routes:
            if not (route.startswith(('styles/', 'journal/')) or route in ('index.html', 'about.html')):
                continue
            if 'http-equiv="refresh"' in (ROOT / route).read_text().lower():
                continue
            for w,h in (SIZES[0], SIZES[4]):
                static.set_viewport_size(dict(width=w, height=h))
                static.goto(base + route)
                if not static.locator('h1').first.is_visible() or static.evaluate('document.documentElement.scrollWidth') > w+1:
                    issues.append([route, w, 'static heading or overflow'])
    browser.close()
server.shutdown()
(out/'report.json').write_text(json.dumps(dict(routes=len(routes), captures=len(captures), issues=issues), indent=2))
for width in (390,1440):
    names = sorted((n for n in captures if n.startswith(str(width))), key=lambda n:n.split('-',2)[2])
    (out/f'{width}.html').write_text('<!doctype html><title>Review</title><style>body{display:grid;grid-template-columns:repeat(4,1fr)}img{width:100%}</style>' +
        ''.join(f'<a href="{n}">{n}<img loading="lazy" src="{n}"></a>' for n in names))
print(len(captures), 'captures', len(issues), 'findings')
raise SystemExit(bool(issues))
