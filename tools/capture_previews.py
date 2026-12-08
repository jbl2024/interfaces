#!/usr/bin/env python3
"""Deterministic application-preview capture (development tooling only).

Renders every showroom application specimen with a headless Chrome CLI and
writes a static PNG preview to assets/previews/<app>-<style>.png. The site
itself never calls this script; previews are committed static assets used as
contact-sheet thumbnails and no-JavaScript fallbacks.

Standard library only. Requires a Chrome/Chromium binary (system install is
fine): pass --chrome, set CHROME, or have chromium/google-chrome on PATH.
Resize uses the macOS `sips` tool when present; without it the full-size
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
CATALOG = ROOT / 'assets/catalog.js'
OUT = ROOT / 'assets/previews'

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
    data = json.loads(CATALOG.read_text().split(' = ', 1)[1].rstrip(';\n'))
    style_ids = [s['id'] for s in data['styles']]
    if styles:
        wanted = set(styles.split(','))
        style_ids = [s for s in style_ids if s in wanted]
    app_names = list(data['apps'])
    if apps:
        wanted = set(apps.split(','))
        app_names = [a for a in app_names if a in wanted]
    return [(app, sid) for app in app_names for sid in style_ids]


def capture(chrome, app, style, width, height, budget, jobs_hint):
    page = ROOT / 'showroom' / f'{app}-{style}.html'
    if not page.is_file():
        return (app, style, 'missing page')
    # Clean/embed mode: the specimen without the publication navigation shell.
    capture_url = page.as_uri() + '?embed=1'
    out = OUT / f'{app}-{style}.png'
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
        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=90)
    if not out.is_file() or out.stat().st_size == 0:
        return (app, style, (proc.stderr or proc.stdout).strip()[-300:] or 'no output written')
    return (app, style, None)


def resize(path, max_dim):
    sips = shutil.which('sips')
    if not sips:
        return
    subprocess.run([sips, '-Z', str(max_dim), str(path)], capture_output=True, timeout=60)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--chrome')
    ap.add_argument('--apps', help='Comma-separated subset of pulse,daily,archive')
    ap.add_argument('--styles', help='Comma-separated subset of style ids')
    ap.add_argument('--width', type=int, default=1280)
    ap.add_argument('--height', type=int, default=800)
    ap.add_argument('--budget', type=int, default=5000, help='virtual time budget in ms')
    ap.add_argument('--jobs', type=int, default=4)
    ap.add_argument('--resize', type=int, default=800, help='downscale max dimension with sips; 0 keeps full size')
    ap.add_argument('--force', action='store_true', help='recapture even when the preview exists')
    args = ap.parse_args()

    chrome = find_chrome(args.chrome)
    OUT.mkdir(exist_ok=True)
    targets = load_targets(args.apps, args.styles)
    if not args.force:
        targets = [t for t in targets if not (OUT / f'{t[0]}-{t[1]}.png').is_file()]
    if not targets:
        print('Nothing to capture.')
        return
    print(f'Capturing {len(targets)} previews with {chrome} at {args.width}x{args.height}...')
    failures = []
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.jobs) as pool:
        futures = {pool.submit(capture, chrome, a, s, args.width, args.height, args.budget, args.jobs): (a, s) for a, s in targets}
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
            resize(p, args.resize)
    manifest = {
        'tool': 'tools/capture_previews.py',
        'browser': chrome,
        'viewport': [args.width, args.height],
        'resizeMax': args.resize,
        'captured': len(targets) - len(failures),
        'failed': len(failures),
        'note': 'Static dev-time captures of fictional specimens in clean embed mode (?embed=1, no publication nav) at the canonical 1280x800 viewport; regenerate with --force after changing specimen rendering.',
    }
    (OUT / 'manifest.json').write_text(json.dumps(manifest, indent=2) + '\n')
    print(f'Done: {done} captured, {len(failures)} failed. Manifest written to assets/previews/manifest.json')
    if failures:
        sys.exit(1)


if __name__ == '__main__':
    main()
