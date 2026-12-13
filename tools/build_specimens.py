"""Assemble the committed specimen snapshots from src/.

Source ownership (docs/specimen-refactor.md): shared behaviour, fixtures and
composition families live in src/shared/, each style owns src/styles/<id>/.
The browser still receives the same public files — assets/apps.js, the three
shared stylesheets and the dedicated assets/<id>.css copies are committed
snapshots generated here, exactly like assets/catalog.js. A fresh checkout
opens standalone specimens without a build because the snapshots are checked
in; `make check` fails when they drift from src/.

Assembly rules:
- JS: src/shared/js/<NNNN>[-desc].js slices are plain statements (each file is
  individually parseable) wrapped by the assembler in the single strict IIFE:
  JS_OPEN + head slices + renderer.js files (catalogue ID order) + tail slices
  (numbers >= 9000) + JS_CLOSE. Every segment is preceded by a seam
  "\n;/* <relative source path> */\n" so a trailing line comment, a missing
  final newline or a following parenthesised expression cannot merge segments.
  Slices must not contain the wrapper themselves.
- CSS: for each bundle (specimen, studies, refinements), fragments named
  <bundle>.<NNNN>[-desc].css are collected from src/shared/css/ and every
  src/styles/<id>/, sorted by number across both locations, and concatenated.
  Duplicate numbers are rejected; gaps are allowed.
- Registration: each renderer.js must call registerStyle("<id>", …) exactly once;
  duplicate ids throw at load and mismatched ids are rejected here.
- Copies: src/styles/<id>/style.css is emitted as assets/<id>.css, byte for
  byte. EXTRA_COPIES preserves exceptional public filenames explicitly.
- Only catalogue IDs (plus an explicit extra_ids allowlist for a staged draft)
  are assembled; orphan directories, malformed names, duplicate positions and
  unconsumed files are errors. Nothing depends on the current directory.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSS_BUNDLES = ('specimen', 'studies', 'refinements')
TAIL_NUMBER = 9000
# Exceptional dedicated sheets whose public filename differs from the style id.
EXTRA_COPIES = {'retro/giscardpunk.css': 'assets/giscardpunk.css'}
JS_NAME = re.compile(r'^(\d{4})(?:-([a-z0-9][a-z0-9-]*))?\.js$')
# The single strict IIFE wrapper around the concatenated JS (kept out of the
# slices so every source file parses standalone).
JS_OPEN = "/* Shared fixtures and action contracts; visual composition lives in each renderer. */\n(()=>{'use strict';\n"
JS_CLOSE = '})();\n'
CSS_NAME = re.compile(r'^(' + '|'.join(CSS_BUNDLES) + r')\.(\d{4})(?:-([a-z0-9][a-z0-9-]*))?\.css$')
ID = re.compile(r'^[a-z0-9-]+$')
IGNORED = {'.DS_Store', 'Thumbs.db'}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def catalogue_ids(root):
    data = json.loads((root / 'content/catalog.json').read_text())
    order = data.get('order', [])
    require(order and all(ID.match(i) for i in order) and len(order) == len(set(order)),
            'content/catalog.json order must list unique lowercase-hyphenated style ids')
    return order


def _numbered(directory, pattern, kind):
    found = []
    if not directory.is_dir():
        return found
    for path in sorted(directory.iterdir()):
        if not path.is_file() or path.name in IGNORED:
            continue
        m = pattern.match(path.name)
        require(m, f'malformed {kind} filename: {path.relative_to(directory.parent.parent)}')
        found.append((int(m.group(2) if kind == 'css' else m.group(1)), path))
    return found


def assemble(root=ROOT, extra_ids=frozenset()):
    """Return {public relative path: content} for every specimen snapshot."""
    root = Path(root)
    catalog = catalogue_ids(root)
    ids = catalog + sorted(i for i in extra_ids if i not in set(catalog))
    require(all(ID.match(i) for i in ids) and len(ids) == len(set(ids)), 'invalid style id')
    styles_dir = root / 'src/styles'
    known = set(ids)
    present = {p.name for p in styles_dir.iterdir() if p.is_dir()} if styles_dir.is_dir() else set()
    orphans = sorted(present - known)
    require(not orphans,
            f'orphan style director{"y" if len(orphans) == 1 else "ies"} not in the catalogue: '
            + ', '.join(f'src/styles/{o}' for o in orphans)
            + ' (pass extra_ids for a staged draft)')

    outputs = {}

    # --- JavaScript: head slices, then renderer.js per style ID, then tail ---
    shared_js = root / 'src/shared/js'
    require(shared_js.is_dir(), 'missing src/shared/js')
    slices = _numbered(shared_js, JS_NAME, 'js')
    require(slices, 'no JavaScript slices in src/shared/js')
    numbers = [n for n, _ in slices]
    require(len(numbers) == len(set(numbers)), f'duplicate JS slice positions in src/shared/js: {sorted(numbers)}')
    head = [p for n, p in slices if n < TAIL_NUMBER]
    tail = [p for n, p in slices if n >= TAIL_NUMBER]
    require(head and tail, 'src/shared/js needs at least one head slice (<9000) and one tail slice (>=9000)')
    segments = [(f'src/shared/js/{p.name}', p) for p in head]
    for sid in ids:
        renderer = styles_dir / sid / 'renderer.js'
        if renderer.is_file():
            body = renderer.read_text()
            require(re.search(r'registerStyle\(\s*["\']' + re.escape(sid) + r'["\']', body) is not None,
                    f'src/styles/{sid}/renderer.js must call registerStyle("{sid}", …)')
            segments.append((f'src/styles/{sid}/renderer.js', renderer))
    segments += [(f'src/shared/js/{p.name}', p) for p in tail]
    js = JS_OPEN
    for rel, p in segments:
        body = p.read_text()
        # private per-renderer IIFEs are allowed; only the outer wrapper is not
        require("(()=>{'use strict';" not in body,
                f'{rel} must not contain the outer IIFE wrapper')
        # The seam starts with a newline so a trailing line comment in the
        # previous segment cannot swallow it, then an empty statement so a
        # following parenthesised expression cannot merge with the previous
        # one, then a deterministic relative source marker.
        js += f'\n;/* {rel} */\n' + body
    js += '\n;/* end of specimen slices */\n' + JS_CLOSE
    outputs['assets/apps.js'] = js

    # --- CSS bundles: fragments sorted by number across shared/ and style dirs ---
    shared_css = root / 'src/shared/css'
    for bundle in CSS_BUNDLES:
        fragments = _numbered(shared_css, CSS_NAME, 'css') if shared_css.is_dir() else []
        fragments = [(n, p) for n, p in fragments if p.name.startswith(bundle + '.')]
        for sid in ids:
            style_css = styles_dir / sid
            if style_css.is_dir():
                for path in sorted(style_css.iterdir()):
                    if not path.is_file() or path.name in IGNORED:
                        continue
                    m = CSS_NAME.match(path.name)
                    if m and path.name.startswith(bundle + '.'):
                        fragments.append((int(m.group(2)), path))
        require(fragments, f'no CSS fragments for bundle {bundle} in src/shared/css or src/styles/*')
        positions = [n for n, _ in fragments]
        require(len(positions) == len(set(positions)),
                f'duplicate {bundle} CSS fragment positions: {sorted(positions)}')
        outputs[f'assets/{bundle}.css'] = ''.join(p.read_text() for _, p in sorted(fragments, key=lambda t: t[0]))

    # --- Dedicated sheets: byte-for-byte copies with preserved public names ---
    for sid in ids:
        style_dir = styles_dir / sid
        if not style_dir.is_dir():
            continue
        allowed = {'style.css', 'renderer.js'}
        extras = {k.split('/', 1)[1] for k, v in EXTRA_COPIES.items() if k.split('/', 1)[0] == sid}
        allowed |= extras
        for path in sorted(style_dir.iterdir()):
            if not path.is_file() or path.name in IGNORED:
                continue
            if CSS_NAME.match(path.name):
                continue  # consumed as a bundle fragment above
            require(path.name in allowed,
                    f'unconsumed implementation file: {path.relative_to(root)}')
        sheet = style_dir / 'style.css'
        if sheet.is_file():
            require(f'assets/{sid}.css' not in outputs, f'collision on assets/{sid}.css')
            outputs[f'assets/{sid}.css'] = sheet.read_text()
    for rel, public in EXTRA_COPIES.items():
        source = styles_dir / rel
        if source.is_file():
            require(public not in outputs, f'collision on {public}')
            outputs[public] = source.read_text()
    return outputs


def is_snapshot(root, name):
    """True for public asset paths produced by assemble()."""
    root = Path(root)
    if name == 'assets/apps.js' or name in {f'assets/{b}.css' for b in CSS_BUNDLES}:
        return True
    if name in EXTRA_COPIES.values():
        return True
    m = re.fullmatch(r'assets/([a-z0-9-]+)\.css', name)
    if not m:
        return False
    try:
        return m.group(1) in set(catalogue_ids(root))
    except (OSError, ValueError):
        return False  # no catalogue (e.g. a bare dev-server test root): not a snapshot


def snapshot_names(root=ROOT):
    return sorted(assemble(root))


if __name__ == '__main__':
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true',
                        help='fail if a committed snapshot differs from the assembled sources')
    args = parser.parse_args()
    outputs = assemble()
    if args.check:
        stale = [name for name, content in outputs.items()
                 if not (ROOT / name).exists() or (ROOT / name).read_text() != content]
        require(not stale, 'Run make generate. Stale specimen snapshots: ' + ', '.join(stale))
        print('Specimen snapshots checked.')
    else:
        for name, content in outputs.items():
            path = ROOT / name
            if not path.exists() or path.read_text() != content:
                path.write_text(content)
        print(f'Assembled {len(outputs)} specimen snapshots.')
