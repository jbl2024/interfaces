#!/usr/bin/env python3
"""Export the build's canonical sitemap, optionally for a different host."""
import argparse
from pathlib import Path

if __package__:
    from . import build_metadata, build_site
else:
    import build_metadata
    import build_site

ROOT = build_site.ROOT
DEFAULT_BASE = build_metadata.BASE


def routes(root=ROOT):
    for path, _ in build_metadata.sitemap_entries(build_site.generate(root)):
        yield path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--base', default=DEFAULT_BASE)
    parser.add_argument('--out', type=Path, default=ROOT / 'sitemap.xml')
    args = parser.parse_args()
    outputs = build_site.generate(ROOT)
    xml = build_metadata.sitemap(outputs, args.base.rstrip('/') + '/')
    args.out.write_text(xml)
    print(f'wrote {args.out} with {xml.count("<loc>")} URLs')


if __name__ == '__main__':
    main()
