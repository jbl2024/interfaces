#!/usr/bin/env python3
"""Export a journal essay as Substack-ready Markdown plus assets (local only, no API).

Why export instead of automation: Substack's Terms of Use prohibit automated
access ("crawls, scrapes, or spiders ... through use of manual or automated
means") and credential sharing, and the official Developer API (terms updated
2026-01-08) is read-only — there is no supported way to create or publish
posts programmatically. So this tool never touches the network and needs no
credentials; it only prepares files:

    uv run --locked python -m tools.substack_export <slug> [--out DIR] [--site URL]
    make substack ARGS="dark-mode"
    make substack            # no args: show this help plus the exportable essays

Manual publish workflow in Substack's own editor:
1. New post → set the title and subtitle from <slug>.meta.json.
2. Paste <slug>.md into the body. Substack converts pasted Markdown
   (headings, links, lists, emphasis, blockquotes, and ![alt](url) images,
   which it re-hosts on publish). Raw HTML is not supported, so the exporter
   already flattened figures/divs into images.
3. Assets: image URLs in the Markdown point at the deployed site and are
   re-hosted by Substack, or upload the files from <slug>-assets/ manually
   (drag & drop) for full control.
4. Post settings → set the canonical URL to the Interfaces article page
   (in meta.json) so search engines credit the original.
5. Publish manually.

Output (default substack-export/, gitignored):
  <slug>.md          body Markdown, hero image first
  <slug>.meta.json   title, subtitle, slug, canonicalUrl, published
  <slug>-assets/     every local image the article references
"""
import argparse
import html
import json
from pathlib import Path
import re
import shutil
import sys

try:
    import build_journal
except ImportError:
    from tools import build_journal

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SITE = 'https://interfaces.apps.jbl2024.com'
DEFAULT_OUT = ROOT / 'substack-export'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def to_substack_markdown(body, site):
    """Rewrite our article Markdown for Substack: absolute URLs, figures as
    Markdown images, wrapper divs and the note paragraph flattened."""
    body = re.sub(r'(\]\(|src="|href=")\.\./', lambda m: m.group(1) + site + '/', body)

    def figure(match):
        inner = match.group(0)
        img = re.search(r'<img\b[^>]*>', inner)
        if not img:
            return ''
        src = re.search(r'src="([^"]+)"', img.group(0))
        alt = re.search(r'alt="([^"]*)"', img.group(0))
        cap = re.search(r'<figcaption[^>]*>(.*?)</figcaption>', inner, re.S)
        if not src:
            return ''
        caption = html.unescape(re.sub(r'<[^>]+>', '', cap.group(1))).strip() if cap else ''
        out = f'![{html.unescape(alt.group(1)) if alt else ""}]({src.group(1)})'
        if caption:
            out += f'\n\n{caption}'
        return out + '\n\n'

    body = re.sub(r'<figure\b[^>]*>.*?</figure>', figure, body, flags=re.S)
    body = re.sub(r'</?div\b[^>]*>\s*', '', body)
    body = re.sub(r'<p class="note">(.*?)</p>',
                  lambda m: html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() + '\n\n',
                  body, flags=re.S)
    for entity, char in [('&amp;', '&'), ('&quot;', '"'), ('&#x27;', "'"), ('&apos;', "'")]:
        body = body.replace(entity, char)
    return re.sub(r'\n{3,}', '\n\n', body).strip() + '\n'


def build_payload(root, slug, site=DEFAULT_SITE):
    """Map content/journal/<slug>/article.md to a Substack post payload (local only)."""
    require(re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug), f'invalid slug: {slug}')
    source = root / 'content/journal' / slug / 'article.md'
    require(source.is_file(), f'no essay source at {source}')
    props, body = build_journal.parse_frontmatter(source.read_text())
    for key in ('title', 'description', 'published'):
        require(props.get(key), f'{slug}: missing {key}')
    canonical = f'{site}/journal/{props["published"]}-{slug}.html'
    md = to_substack_markdown(body, site)
    hero = ''
    if props.get('hero'):
        asset = f'{site}/assets/journal/{props["published"]}-{slug}/{props["hero"]}'
        hero = f'![{props["heroAlt"]}]({asset})\n\n{props["heroCaption"]}\n\n'
    md = hero + md
    md += (f'\n---\n\nFirst published on [Interfaces]({site}/) — '
           f'[{props["title"]}]({canonical}) with working specimens, comparisons and references.\n')
    return dict(title=props['title'],
                subtitle=props.get('lede') or props['description'],
                body=md, slug=slug, tags=[], canonical=canonical,
                published=props['published'])


def list_slugs(root):
    return sorted(p.name for p in (root / 'content/journal').iterdir() if p.is_dir())


def export(root, slug, out_dir, site):
    """Write <slug>.md, <slug>.meta.json and copy referenced local images. Returns paths."""
    payload = build_payload(root, slug, site)
    out_dir = Path(out_dir)
    assets = out_dir / f'{slug}-assets'
    assets.mkdir(parents=True, exist_ok=True)
    copied = []
    for url in re.findall(r'!\[[^\]]*\]\(([^)]+)\)', payload['body']):
        if url.startswith(site + '/'):
            local = root / url[len(site) + 1:]
            if local.is_file():
                shutil.copy2(local, assets / local.name)
                copied.append(local.name)
    (out_dir / f'{slug}.md').write_text(payload['body'])
    (out_dir / f'{slug}.meta.json').write_text(json.dumps({
        'title': payload['title'], 'subtitle': payload['subtitle'],
        'slug': payload['slug'], 'canonicalUrl': payload['canonical'],
        'published': payload['published'], 'tags': payload['tags'],
        'assets': sorted(copied),
    }, ensure_ascii=False, indent=2) + '\n')
    return payload, copied


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('slug', nargs='?', help='essay slug in content/journal/')
    parser.add_argument('--list', action='store_true', help='list available essay slugs')
    parser.add_argument('--site', default=DEFAULT_SITE, help='canonical site base URL used for absolute links')
    parser.add_argument('--out', default=str(DEFAULT_OUT), help='export directory (default: substack-export/)')
    args = parser.parse_args(argv)
    if args.list or not args.slug:
        # No args (or --list): show usage plus the essays available for export.
        parser.print_help()
        slugs = list_slugs(ROOT)
        print('\nExportable essays (content/journal/):')
        print('\n'.join(f'  {s}' for s in slugs) if slugs else '  (none)')
        print('\nExample: make substack ARGS="dark-mode"')
        return 0
    site = args.site.rstrip('/')
    payload, copied = export(ROOT, args.slug, args.out, site)
    print(f'Exported {args.slug} to {args.out}/ (no network call was made):')
    print(f'  {args.slug}.md          {len(payload["body"])} chars of Markdown, hero first')
    print(f'  {args.slug}.meta.json   title/subtitle/slug/canonicalUrl')
    print(f'  {args.slug}-assets/    {len(copied)} image(s): {", ".join(copied) if copied else "none"}')
    print('\nPublish manually in the Substack editor: set title + subtitle from the meta file,')
    print(f'paste {args.slug}.md into the body, upload images from the assets folder if you do not')
    print(f'want to rely on the deployed URLs, set the canonical URL to {payload["canonical"]}.')
    return 0


if __name__ == '__main__':
    sys.exit(main())
