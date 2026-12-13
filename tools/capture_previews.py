#!/usr/bin/env python3
"""Deterministic application-preview capture (development tooling only).

Renders every showroom application specimen with a headless Chrome CLI and
writes a static PNG preview to assets/previews/<app>-<style>.png. The site
itself never calls this script; previews are committed static assets used as
contact-sheet thumbnails and no-JavaScript fallbacks.

Standard library only. Requires a Chrome/Chromium binary (system install is
fine): pass --chrome, set CHROME, or have chromium/google-chrome on PATH.
Pulse captures its full document from a 1280x800 base viewport using the optional
development Playwright dependency, then scales to 800px wide. Other apps retain
the configured viewport sample. Resize uses the macOS `sips` tool when present; without it the full-size
capture is kept.

Usage:
    python3 tools/capture_previews.py                 # capture all, skip existing
    python3 tools/capture_previews.py --force         # recapture everything
    python3 tools/capture_previews.py --apps pulse --styles swiss,braun
"""

import argparse
import concurrent.futures
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / 'content/catalog.json'
OUT = ROOT / 'assets/previews'

try:
    import build_specimens
except ImportError:
    from tools import build_specimens


def check_snapshots(root=ROOT, catalog_path=CATALOG):
    """Fail clearly when committed specimen snapshots are stale or missing.

    Direct invocation renders the checkout by file URL, so it must never read
    a snapshot that no longer matches src/. Staged draft directories (not in
    the catalogue) are assembled via extra_ids, same as tools/style.py.
    """
    order = json.loads(catalog_path.read_text())['order']
    src = root / 'src/styles'
    extra = {p.name for p in src.iterdir() if p.is_dir()} - set(order) if src.is_dir() else set()
    expected = build_specimens.assemble(root, extra_ids=extra)
    problems = []
    for name, content in sorted(expected.items()):
        path = root / name
        if not path.is_file():
            problems.append(f'missing {name}')
        elif path.read_text() != content:
            problems.append(f'stale {name}')
    if problems:
        sys.exit('Committed specimen snapshots are out of date; run `make generate` first:\n  '
                 + '\n  '.join(problems))

CHROME_CANDIDATES = [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
]


def find_chrome(arg):
    for candidate in [arg, os.environ.get('CHROME')] + CHROME_CANDIDATES:
        if candidate and Path(candidate).is_file():
            return candidate
    for name in ('google-chrome', 'chromium', 'chromium-browser', 'chrome'):
        found = shutil.which(name)
        if found:
            return found
    sys.exit('No Chrome/Chromium binary found; pass --chrome /path/to/chrome')


def load_targets(apps, styles):
    data = json.loads(CATALOG.read_text())
    style_ids = data['order']
    if styles:
        wanted = set(styles.split(','))
        style_ids = [s for s in style_ids if s in wanted]
    app_names = list(data['apps'])
    if apps:
        wanted = set(apps.split(','))
        app_names = [a for a in app_names if a in wanted]
    return [(app, sid) for app in app_names for sid in style_ids]


def capture(chrome, app, style, width, height, budget, jobs_hint, fit_content=False):
    page = ROOT / 'showroom' / f'{app}-{style}.html'
    if not page.is_file():
        return (app, style, 'missing page')
    # Clean/embed mode: the specimen without the publication navigation shell.
    capture_url = page.as_uri() + '?embed=1'
    out = OUT / f'{app}-{style}.png'
    fit_content = fit_content or app == 'pulse'
    if app == 'pulse':
        height = min(height, 800)
    if fit_content:
        # Optional development dependency already used by the browser smoke checks.
        from playwright.sync_api import sync_playwright
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=chrome, args=['--no-sandbox'])
            try:
                tab = browser.new_page(viewport={'width': width, 'height': height})
                tab.goto(capture_url)
                tab.locator('h1').first.wait_for()
                tab.evaluate('document.fonts.ready')
                tab.wait_for_timeout(300)
                tab.screenshot(path=str(out), full_page=True)
            except Exception as exc:
                return (app, style, str(exc)[-300:])
            finally:
                browser.close()
        return (app, style, None)
    with tempfile.TemporaryDirectory(prefix='chrome-prof-') as profile:
        cmd = [
            chrome, '--headless=new', '--no-sandbox', '--disable-gpu',
            '--hide-scrollbars', '--force-device-scale-factor=1',
            f'--window-size={width},{height}',
            f'--virtual-time-budget={budget}',
            f'--user-data-dir={profile}',
            f'--screenshot={out}',
            capture_url,
        ]
        try:
            proc = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
        except subprocess.TimeoutExpired:
            return (app, style, 'chrome timed out after 90s')
    if not out.is_file() or out.stat().st_size == 0:
        return (app, style, (proc.stderr or proc.stdout).strip()[-300:] or 'no output written')
    return (app, style, None)


def resize(path, max_dim, fit_content=False):
    sips = shutil.which('sips')
    if not sips:
        return
    subprocess.run([sips, '--resampleWidth' if fit_content else '-Z', str(max_dim), str(path)], capture_output=True, timeout=60)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--chrome')
    ap.add_argument('--apps', help='Comma-separated subset of pulse,daily,archive')
    ap.add_argument('--styles', help='Comma-separated subset of style ids')
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--height', type=int, default=2000)
    ap.add_argument('--budget', type=int, default=5000, help='virtual time budget in ms')
    ap.add_argument('--jobs', type=int, default=4)
    ap.add_argument('--resize', type=int, default=1250, help='downscale max dimension with sips (1250 for the 1280x2000 capture gives 800x1250); 0 keeps full size')
    ap.add_argument('--fit-content', action='store_true', help='capture full document from the chosen viewport; --resize becomes output width (requires development Playwright)')
    ap.add_argument('--force', action='store_true', help='recapture even when the preview exists')
    args = ap.parse_args()

    check_snapshots()
    chrome = find_chrome(args.chrome)
    OUT.mkdir(exist_ok=True)
    targets = load_targets(args.apps, args.styles)
    if not args.force:
        targets = [t for t in targets if not (OUT / f'{t[0]}-{t[1]}.png').is_file()]
    if not targets:
        print('Nothing to capture.')
        return
    print(f'Capturing {len(targets)} previews with {chrome} at {args.width}x{args.height} (Pulse: full document from at most 800px base height)...')
    failures = []
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures = {pool.submit(capture, chrome, a, s, args.width, args.height, args.budget, args.jobs, args.fit_content): (a, s) for a, s in targets}
        for fut in concurrent.futures.as_completed(futures):
            app, style, err = fut.result()
            if err:
                failures.append((app, style, err))
                print(f'FAIL {app}-{style}: {err}', file=sys.stderr)
            else:
                done += 1
    for app, style in targets:
        p = OUT / f'{app}-{style}.png'
        if p.is_file() and args.resize:
            resize(p, 800 if app == 'pulse' else args.resize, args.fit_content or app == 'pulse')
    manifest = {
        'tool': 'tools/capture_previews.py',
        'browser': chrome,
        'viewport': [args.width, 2000 if args.fit_content else args.height],
        'pulseCapture': {'viewport': [args.width, min(args.height, 800)], 'fullPage': True, 'outputWidth': 800},
        'resizeMax': 1250 if args.fit_content else args.resize,
                'captured': len(list(OUT.glob('*.png'))),
        'failed': len(failures),
        'note': 'Static embedded captures of fictional specimens. Pulse uses a 1280x800 base viewport and captures the full document, downscaled to 800px wide with natural height. Other apps use the 1280x2000 viewport sample, downscaled to 800x1250. Regenerate after rendering changes; Pulse capture requires development Playwright.',
    }
    (OUT / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(f'Done: {done} captured, {len(failures)} failed. Manifest written to assets/previews/manifest.json')
    if failures:
        sys.exit(1)


if __name__ == '__main__':
    main()
