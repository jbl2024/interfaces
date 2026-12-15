#!/usr/bin/env python3
"""Fetch the curated font library for Interfaces specimens (development tool).

Downloads the latin subset of each family used by the style font map from
Google Fonts (SIL OFL 1.1 or Apache-2.0 licensed), writes WOFF2 files to
assets/fonts/<slug>/, generates assets/fonts/fonts.css with @font-face rules
(font-display: swap, latin unicode-range) and assets/fonts/README.md with
provenance: upstream URL, font version (from the gstatic URL), license,
sha256 of every file and retrieval date. Variable families are fetched as a
single variable file where Google Fonts offers a weight range.

The site loads assets/fonts/fonts.css only on specimen pages; no font is
fetched at runtime from the network. Re-run to refresh; files are overwritten.

    python3 tools/fetch_fonts.py
"""

import datetime
import hashlib
import json
import re
import sys
import urllib.request
from pathlib import Path

LATIN_URANGE = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD'

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/fonts'
CSS_OUT = OUT / 'fonts.css'
README_OUT = OUT / 'README.md'

UA = ('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 '
      '(KHTML, like Gecko) Chrome/126.0 Safari/537.36')

# family name -> css2 axis query fragment (None = default 400 only)
FAMILIES = {
    'Inter': 'wght@100..900',
    'Archivo': 'wght@100..900',
    'Archivo Black': None,
    'Source Sans 3': 'wght@200..900',
    'Barlow': 'wght@100..900',
    'Barlow Condensed': 'wght@100..900',
    'IBM Plex Sans': 'wght@400;700',
    'IBM Plex Sans Condensed': 'wght@400;700',
    'IBM Plex Mono': 'wght@400;500;700',
    'Share Tech Mono': None,
    'Space Grotesk': 'wght@300..700',
    'Jost': 'wght@100..900',
    'Oswald': 'wght@200..700',
    'PT Sans': 'wght@400;700',
    'Work Sans': 'wght@100..900',
    'Poiret One': None,
    'Cormorant Garamond': 'wght@500;600',
    'Fredoka': 'wght@300..700',
    'Figtree': 'wght@300..900',
    'Pixelify Sans': 'wght@400..700',
    'Arimo': 'wght@400;700',
    'Cousine': 'wght@400;700',
    'Nunito Sans': 'opsz,wght@6..12,200..1000',
    'Nunito': 'wght@200..1000',
    'Lato': 'wght@400;700;900',
    'Michroma': None,
    'Silkscreen': 'wght@400;700',
    'Rajdhani': 'wght@500;600;700',
    'Antonio': 'wght@600;700',
    'Righteous': None,
    'Oxanium': 'wght@200..800',
    'Manrope': 'wght@200..800',
    'Fraunces': 'opsz,wght@9..144,300..900',
    'Source Serif 4': 'opsz,wght@8..60,200..900',
    'Newsreader': 'opsz,wght@6..72,200..800',
    'Literata': 'opsz,wght@7..72,200..900',
    'Bodoni Moda': 'opsz,wght@6..96,400..900',
    'Cormorant': None,  # unused alias guard
    'DM Sans': 'opsz,wght@9..40,100..1000',
    'Special Elite': None,
    'Alegreya': 'wght@400..900',
    'Alegreya Sans': 'wght@400..900',
    'Libre Baskerville': 'wght@400;700',
    'Libre Caslon Text': None,
    'STIX Two Text': 'wght@400;700',
    'Public Sans': 'wght@100..900',
    'Roboto': 'wght@400;500;700',
    'Geist': 'wght@100..900',
    'Unbounded': 'wght@200..900',
    'Space Mono': 'wght@400;700',
    'Atkinson Hyperlegible': 'wght@400;700',
    'Plus Jakarta Sans': 'wght@200..800',
    'Zen Kaku Gothic New': 'wght@400;500;700;900',
    'Noto Serif JP': 'wght@400;700',
}
del FAMILIES['Cormorant']


def slug(name):
    return re.sub(r'[^a-z0-9]', '', name.lower())


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def licenses():
    """Map family slug -> license using the google/fonts repo directory layout."""
    out = {}
    for top, lic in (('ofl', 'SIL Open Font License 1.1'), ('apache', 'Apache License 2.0')):
        try:
            data = json.loads(fetch(f'https://api.github.com/repos/google/fonts/contents/{top}?per_page=100'))
            # paginated; fetch all pages
            names = {e['name'] for e in data}
            link = None
            # simple: only first 100; families we need are many, so use git trees API instead
        except Exception:
            names = set()
        out[top] = names
    # use the git tree API for a complete listing (single call)
    tree = json.loads(fetch('https://api.github.com/repos/google/fonts/git/trees/main?recursive=0'))
    lic_map = {}
    for entry in tree.get('tree', []):
        if entry['type'] == 'tree' and entry['path'] in ('ofl', 'apache', 'ufl'):
            sub = json.loads(fetch(entry['url']))
            lic = {'ofl': 'SIL Open Font License 1.1', 'apache': 'Apache License 2.0', 'ufl': 'Ubuntu Font License 1.0'}[entry['path']]
            for e in sub.get('tree', []):
                if e['type'] == 'tree':
                    lic_map[e['path'].split('/')[-1]] = lic
    return lic_map


def latin_blocks(css):
    """Return the @font-face blocks marked /* latin */."""
    blocks = re.findall(r'/\* latin \*/\s*(@font-face \{[^}]+\})', css)
    return blocks


def parse_block(block):
    weight = re.search(r'font-weight:\s*([^;]+);', block).group(1).strip()
    style = re.search(r'font-style:\s*([^;]+);', block).group(1).strip()
    url = re.search(r'url\((https://[^)]+)\)', block).group(1)
    urange = re.search(r'unicode-range:\s*([^;]+);', block).group(1).strip()
    return weight, style, url, urange


def main():
    OUT.mkdir(exist_ok=True)
    lic_map = licenses()
    today = datetime.date.today().isoformat()
    css_out = ['/* Generated by tools/fetch_fonts.py — latin subsets, font-display: swap. Do not edit by hand. */']
    rows = []
    failures = []
    for name, axes in FAMILIES.items():
        fam = name.replace(' ', '+')
        query = f'family={fam}' + (f':{axes}' if axes else '') + '&display=swap'
        url = f'https://fonts.googleapis.com/css2?{query}'
        try:
            css = fetch(url).decode()
        except Exception as e:
            # retry with plain 400
            try:
                css = fetch(f'https://fonts.googleapis.com/css2?family={fam}&display=swap').decode()
            except Exception as e2:
                failures.append((name, str(e2)))
                continue
        blocks = latin_blocks(css)
        if not blocks:
            failures.append((name, 'no latin block'))
            continue
        # static families coerce a range query to 400; refetch common discrete weights
        weights = {parse_block(b)[0] for b in blocks}
        if axes and weights == {'400'}:
            try:
                css2 = fetch(f'https://fonts.googleapis.com/css2?family={fam}:wght@400;500;600;700;900&display=swap').decode()
                blocks2 = latin_blocks(css2)
                if len(blocks2) > len(blocks):
                    blocks = blocks2
            except Exception:
                pass
        s = slug(name)
        fam_dir = OUT / s
        fam_dir.mkdir(exist_ok=True)
        faces = []
        for block in blocks:
            weight, style, file_url, urange = parse_block(block)
            version = file_url.split('/s/')[1].split('/')[0] if '/s/' in file_url else 'unknown'
            data = fetch(file_url)
            wlabel = 'var' if ' ' in weight or '..' in weight else weight
            fname = f'{s}-{wlabel}.woff2'
            (fam_dir / fname).write_bytes(data)
            faces.append({'weight': weight, 'style': style, 'file': f'{s}/{fname}',
                          'url': file_url, 'version': version, 'unicode_range': urange,
                          'sha256': hashlib.sha256(data).hexdigest()[:16], 'bytes': len(data)})
        for f in faces:
            css_out.append(
                "@font-face{font-family:'%s';font-style:%s;font-weight:%s;font-display:swap;"
                "src:url('%s') format('woff2');unicode-range:%s}" % (name, f['style'], f['weight'], f['file'], f['unicode_range']))
        lic = lic_map.get(s, 'SEE UPSTREAM — not found in google/fonts ofl/apache listing')
        rows.append({'family': name, 'slug': s, 'license': lic,
                     'upstream': f'https://fonts.google.com/specimen/{fam}',
                     'css2': url, 'version': faces[0]['version'], 'retrieved': today, 'faces': faces})
    css_out.append("@font-face{font-family:'VT323';font-style:normal;font-weight:400;font-display:swap;"
                 "src:url('vt323/VT323-Regular.ttf') format('truetype')}")
    for w in (400, 600, 700):
        css_out.append("@font-face{font-family:'Selawik';font-style:normal;font-weight:%d;font-display:swap;"
                       "src:url('selawik/selawik-%d.woff2') format('woff2');unicode-range:%s}" % (w, w, LATIN_URANGE))
    for w in (400, 500, 700):
        css_out.append("@font-face{font-family:'M PLUS 1p';font-style:normal;font-weight:%d;font-display:swap;"
                       "src:url('mplus1p/mplus1p-%d.woff2') format('woff2')}" % (w, w))
    CSS_OUT.write_text('\n'.join(css_out) + '\n')
    # README provenance
    lines = ['# Bundled specimen fonts', '',
             'All files are latin-subset WOFF2 fetched from Google Fonts by `tools/fetch_fonts.py`.',
             'No font is loaded from the network at runtime; `assets/fonts/fonts.css` is linked only by',
             'specimen pages (`showroom/*.html`). Publication pages keep system fonts.', '',
             f'Retrieved: {today}. Licenses verified against the `google/fonts` repository layout;',
             'the font version is the `vNN` segment of the gstatic URL. sha256 is truncated to 16 hex chars.', '',
             '| Family | License | Version | Files (sha256[:16], bytes) | Upstream |', '|---|---|---|---|---|']
    for r in rows:
        files = ', '.join(f"{f['file']} `{f['sha256']}` {f['bytes']}B w{f['weight']}" for f in r['faces'])
        lines.append(f"| {r['family']} | {r['license']} | {r['version']} | {files} | {r['upstream']} |")
    lines += ['', 'VT323 is bundled separately under `assets/fonts/vt323/` (SIL OFL 1.1, see its README).',
             'Selawik 1.01 is bundled separately under `assets/fonts/selawik/` (SIL OFL 1.1, from the Microsoft GitHub release; see its README).', '']
    # Preserve manually documented additions and binary licence checks.
    if README_OUT.exists():
        _, heading, notes = README_OUT.read_text().partition('### ')
        if heading:
            lines.append(heading + notes)
    README_OUT.write_text('\n'.join(lines))
    (OUT / 'manifest.json').write_text(json.dumps({'retrieved': today, 'families': [r['family'] for r in rows], 'failures': failures}, indent=2) + '\n')
    print(f'fonts.css: {len(css_out)-1} @font-face rules, {len(rows)} families')
    if failures:
        print('FAILURES:', failures)
        sys.exit(1)


if __name__ == '__main__':
    main()
