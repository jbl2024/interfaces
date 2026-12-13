#!/usr/bin/env python3
"""Generate sitemap.xml from the static route inventory (development tooling).

Standard library only. Every committed HTML page except 404.html becomes a
URL. The base defaults to the public deployment domain; override with --base
for previews. Re-run after adding or removing pages.

    python3 tools/make_sitemap.py
    python3 tools/make_sitemap.py --base https://preview.example.com/
"""

import argparse
import datetime
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_BASE = 'https://interfaces.apps.jbl2024.com/'


def routes():
    pages = (
        sorted(ROOT.glob('*.html'))
        + sorted(ROOT.glob('styles/*.html'))
        + sorted(ROOT.glob('journal/*.html'))
        + sorted(ROOT.glob('showroom/*.html'))
    )
    for page in pages:
        rel = page.relative_to(ROOT).as_posix()
        if rel != '404.html' and '<meta name="journal-alias"' not in page.read_text():
            yield rel


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--base', default=DEFAULT_BASE, help='absolute base URL, with trailing slash')
    ap.add_argument('--out', default=str(ROOT / 'sitemap.xml'))
    args = ap.parse_args()
    base = args.base if args.base.endswith('/') else args.base + '/'
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    count = 0
    for rel in routes():
        mtime = datetime.datetime.fromtimestamp((ROOT / rel).stat().st_mtime, datetime.timezone.utc)
        lines.append(f'  <url><loc>{escape(base + rel)}</loc><lastmod>{mtime:%Y-%m-%d}</lastmod></url>')
        count += 1
    lines.append('</urlset>')
    Path(args.out).write_text('\n'.join(lines) + '\n')
    print(f'wrote {args.out} with {count} URLs (base {base})')


if __name__ == '__main__':
    main()
