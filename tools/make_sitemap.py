#!/usr/bin/env python3
"""Generate sitemap.xml from the published route inventory (development tooling).

Routes are computed from the sources, not from the filesystem: generated pages
(styles/, journal/) come from tools/build_site.py's outputs and the rest from
the public files. Run after `make generate` (or any dist build) so lastmod
dates come from dist/:

    uv run --locked python tools/make_sitemap.py
    uv run --locked python tools/make_sitemap.py --base https://preview.example.com/
"""

import argparse
import datetime
from pathlib import Path
from xml.sax.saxutils import escape

try:
    import build_site
except ImportError:
    from tools import build_site

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_BASE = 'https://interfaces.apps.jbl2024.com/'


def routes(root=ROOT):
    """Every published HTML route: generated outputs plus public files."""
    outputs = build_site.generate(root)
    files = build_site.public_files(root, exclude=set(outputs))
    names = sorted(name for name in set(outputs) | set(files) if name.endswith('.html'))
    for name in names:
        if name == '404.html':
            continue
        body = outputs.get(name)
        if body is None:
            body = (root / name).read_text()
        if '<meta name="journal-alias"' in body:
            continue
        yield name


def lastmod(root, name):
    for base in (root / 'dist', root):
        path = base / name
        if path.is_file():
            return datetime.datetime.fromtimestamp(path.stat().st_mtime, datetime.timezone.utc)
    return datetime.datetime.now(datetime.timezone.utc)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--base', default=DEFAULT_BASE, help='absolute base URL, with trailing slash')
    ap.add_argument('--out', default=str(ROOT / 'sitemap.xml'))
    args = ap.parse_args()
    base = args.base if args.base.endswith('/') else args.base + '/'
    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    count = 0
    for rel in routes(ROOT):
        lines.append(f'  <url><loc>{escape(base + rel)}</loc><lastmod>{lastmod(ROOT, rel):%Y-%m-%d}</lastmod></url>')
        count += 1
    lines.append('</urlset>')
    Path(args.out).write_text('\n'.join(lines) + '\n')
    print(f'wrote {args.out} with {count} URLs (base {base})')


if __name__ == '__main__':
    main()
