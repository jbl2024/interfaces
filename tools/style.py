"""Draft and register a design without publishing incomplete catalogue entries."""
import argparse
from datetime import date
from html import escape
import json
import os
from pathlib import Path
import re
import shutil
from string import Template
import subprocess
import sys
from tempfile import TemporaryDirectory
import xml.etree.ElementTree as ET

from tools import build_site, build_specimens
from tools.build_site import ROOT, require


def read(path):
    return json.loads(path.read_text())


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')


def check_key(key):
    require(key != 'all', 'The all selector is reserved.')
    require(re.fullmatch('[a-z][a-z0-9]*(?:-[a-z0-9]+)*', key),
            'Set STYLE to a lowercase ID, for example STYLE=paper-clock.')


def targets(key, apps):
    # styles/{key}.html is generated into dist/ by tools/build_site.py and is
    # not a committed source, so it is not a protected target here.
    return [f'content/styles/{key}', f'docs/styles/{key}.md', f'assets/{key}.css',
            f'src/styles/{key}', f'assets/{key}.svg',
            *(f'showroom/{app}-{key}.html' for app in [*apps, 'component']),
            *(f'assets/previews/{app}-{key}.png' for app in apps)]


def available(root, key, catalog):
    require(key not in catalog['order'], f'{key} is already registered.')
    for path in targets(key, catalog['apps']):
        require(not (root / path).exists(), f'Cannot overwrite {path}')


def new_style(root, key, name, catalog):
    check_key(key)
    require(name and '\n' not in name, 'Set NAME to the display name.')
    available(root, key, catalog)
    draft = root / 'drafts' / key
    require(not draft.exists(), f'Draft already exists at {draft}')
    meta = dict(id=key, name=name, cardDescription='TODO', family='TODO', kind='TODO',
                era='TODO', date=0, tag='TODO', colors=[], density='TODO',
                dna=dict.fromkeys(build_site.DIMENSIONS), composition='manual',
                collections=[], fonts=dict(body='system', display='system', mono=None),
                guidance=[['TODO', 'TODO']], published=date.today().isoformat(), revision=date.today().isoformat(), aliases='TODO')
    headings = re.findall(r'^## .*$', (root / 'content/styles/swiss/article.md').read_text(), re.M)
    blocks = ['TODO introduction']
    for heading in headings:
        blocks.append(heading)
        if heading.startswith('## Related languages'):
            blocks.append('- [TODO](TODO.html) — TODO nearest contrast and shared task')
        elif heading.startswith('## References'):
            blocks.append('- [TODO](https://TODO)')
        elif not heading.startswith(('## Do & do not', '## Visual DNA')):
            blocks.append('TODO')
    guide = re.findall(r'^## .*$', (root / 'docs/styles/swiss.md').read_text(), re.M)
    draft.mkdir(parents=True)
    save(draft / 'metadata.json', meta)
    (draft / 'article.md').write_text('\n\n'.join(blocks) + '\n')
    (draft / 'guide.md').write_text(f'# {name}\n\n' + ''.join(f'{h}\n\nTODO\n\n' for h in guide))
    (draft / 'style.css').write_text(f'''/* TODO: define the composition and control states for each application. */
body.{key} {{
  --bg: #fff;
  --fg: #171717;
  --surface: #fff;
  --edge: #777;
  --accent: #171717;
  --on-accent: #fff;
  --focus: #17468c;
  --font: system-ui, sans-serif;
  --font-display: var(--font);
}}
''')
    print(f'Created {draft}. Complete the four files and supply an original plate.svg.')


def entries(stage, meta, catalog):
    key, name = meta['id'], escape(meta['name'])
    layout = meta['composition']
    require(re.fullmatch('[a-z][a-z0-9-]*', layout), 'Invalid composition ID')
    profiles = stage / 'assets/study-profiles.js'
    header, data = profiles.read_text().split(' = ', 1)
    studies = json.loads(data.rstrip(';\n'))
    studies[key] = dict(name=meta['name'], layout=layout)
    profiles.write_text(header + ' = ' + json.dumps(studies, indent=2, ensure_ascii=False) + ';\n')
    apps = catalog['apps']
    shell = Template((stage / 'templates/specimen.html.tmpl').read_text())
    links = ' · '.join(f'<a href="{app}-{key}.html">{escape(info[0])}</a>' for app, info in apps.items())
    first, previous = catalog['order'][0], catalog['order'][-1]
    for app, (label, description) in {**apps, 'component': ['Component', 'A single component study.']}.items():
        preview = f'{key}.svg' if app == 'component' else f'previews/{app}-{key}.png'
        html = shell.substitute(id=key, name=name, label=escape(label), description=escape(description),
                                app=app, layout=layout, links=links, previous=previous, next=first,
                                preview=preview, compare='system' if app == 'component' else app)
        (stage / f'showroom/{app}-{key}.html').write_text(html)
        for neighbor, rel in [(previous, 'next'), (first, 'prev')]:
            path = stage / f'showroom/{app}-{neighbor}.html'
            text, n = re.subn(f'href="{app}-[a-z0-9-]+.html" rel="{rel}"',
                              f'href="{app}-{key}.html" rel="{rel}"', path.read_text())
            require(n == 1, f'Check {rel} fallback in {path.name}')
            path.write_text(text)
    catalog['order'].append(key)
    save(stage / 'content/catalog.json', catalog)


def insert(text, start, end, extra):
    """Append inside one known static index. Fail if its markup has drifted."""
    require(text.count(start) == 1, f'Expected one {start}')
    pos = text.index(end, text.index(start) + len(start))
    return text[:pos] + extra + text[pos:]


def indexes(stage, meta, catalog):
    key, name, family, tag = (escape(meta[k]) for k in ('id', 'name', 'family', 'tag'))
    apps = catalog['apps']
    collections = list(map(escape, meta['collections']))
    count = len(catalog['order'])
    link = f'<a href="styles/{key}.html">{name}</a>'
    aliases = meta['aliases']
    terms = escape(' '.join([meta['name'], meta['family'], meta['tag'], *meta['collections'],
                             aliases if isinstance(aliases, str) else ' '.join(aliases)]).lower())
    # index.html has no style selects since the homepage redesign; the remaining
    # shells carry the hand-maintained selects.
    selects = {'showroom': ['style-select'],
               'laboratory': ['left-style', 'right-style'], 'specimens': ['component-style']}
    # Journal pages are generated from content/journal/; only root pages carry
    # hand-maintained selects and indexes.
    for path in stage.glob('*.html'):
        text = path.read_text()
        if path.parent == stage:
            for select in selects.get(path.stem, []):
                text = insert(text, f'<select id="{select}">', '</select>',
                              f'<option value="{key}">{name}</option>')
        if path.name == 'styles.html':
            require(f'<option>{family}</option>' in text, 'Choose an existing family')
            require(meta['density'] in ('Low', 'Medium', 'High'), 'Invalid density')
            group = f'data-collection-heading="{collections[0]}"'
            card = (f'<article class="entry" data-style="{key}" data-family="{family}" data-search="{terms}">'
                    f'<a href="styles/{key}.html"><img src="assets/previews/pulse-{key}.png" '
                    f'alt="Pulse specimen preview in {name}" loading="lazy">'
                    f'<span class="meta">{count} / {collections[0]}</span><h3>{name}</h3></a>'
                    f'<p>{escape(meta["cardDescription"])}</p></article>')
            require(text.count(group) == 1, 'Choose an existing primary collection')
            # Keep curated order within each collection.
            end = text.index('</div>', text.index(group))
            next_group = text.find('<h2 class="collection-group-heading"', text.index(group), end)
            pos = next_group if next_group != -1 else end
            text = text[:pos] + card + text[pos:]
            scores = ''.join(f'<td>{meta["dna"][dim]}</td>' for dim in build_site.DIMENSIONS)
            text = insert(text, 'id="dna-matrix"', '</tbody>',
                          f'<tr data-dna-style="{key}"><th scope="row">{link}</th>{scores}</tr>')
        elif path.name == 'collections.html':
            for collection in collections:
                start = f'<h2>{collection}</h2>'
                require(text.count(start) == 1, f'Unknown collection {collection}')
                block = text.split(start, 1)[1].split('</section>', 1)[0]
                updated = insert(block, 'class="collection-index"', '</ul>', f'<li>{link}<span>{tag}</span></li>')
                size = updated.split('class="collection-index"', 1)[1].count('<li>')
                updated = re.sub(r'Full index \(\d+ styles\)', f'Full index ({size} styles)', updated)
                text = text.replace(block, updated)
        elif path.name == 'timeline.html':
            row = (f'<article class="timeline-row" id="style-{key}"><span class="meta">{escape(meta["era"])}</span>'
                   f'<div><p class="meta">{escape(meta["kind"])}</p><h2>{link}</h2><p>{tag}</p></div></article>')
            text = insert(text, '<main ', '</main>', row)
        elif path.name == 'specimens.html':
            url = f'showroom/component-{key}.html?component=button'
            text = insert(text, 'id="component-grid"', '</div>',
                          f'<section class="spec-card" data-style="{key}"><h2>{name}</h2>'
                          f'<iframe loading="lazy" title="{name} component" data-src="{url}"></iframe>'
                          f'<p><a class="component-link" href="{url}">Open specimen ↗</a> · '
                          f'<a href="assets/{key}.css">CSS</a> · '
                          f'<a href="showroom/system-{key}.html">Design system ↗</a></p></section>')
        elif path.name == 'showroom.html':
            cells = []
            for app, (label, _) in apps.items():
                url = f'showroom/{app}-{key}.html'
                card = (f'<article class="sheet-card" data-style="{key}" data-search="{terms}">'
                        f'<a class="sheet-thumb" href="{url}"><img src="assets/previews/{app}-{key}.png" '
                        f'alt="{escape(label)} specimen in {name}" loading="lazy"><span class="meta">{name}</span></a>'
                        f'<span class="sheet-actions"><a href="laboratory.html?app={app}&amp;left={key}">Compare ↗</a>'
                        '</span></article>')
                text = insert(text, f'data-app-section="{app}"', '</div>', card)
                cells.append(f'<td><a href="{url}" aria-label="Open {escape(label)} — {name}">Open ↗</a></td>')
            text = insert(text, '<table class="matrix">', '</tbody>', f'<tr><th>{name}</th>{"".join(cells)}</tr>')
        old = count - 1
        for before, after in [(f'{old} of {old} styles', f'{count} of {count} styles'),
                              (f'{old*4} specimen entries', f'{count*4} specimen entries'),
                              (f'{old*3} application', f'{count*3} application'),
                              ('Eighty-five monographs', f'{count} monographs'),
                              ('across eighty-five languages', f'across {count} languages')]:
            text = text.replace(before, after)
        text = re.sub(fr'\b{old} (?=design languages|design systems|interpretations|styles\b|monographs|languages\b)',
                      str(count)+' ', text)
        build_site.write(path, text)


def checkout_files(stage):
    # Generated styles/ and journal/ pages live only in stage/dist and are
    # never written back to the repo root.
    for folder in ('assets', 'content', 'showroom', 'docs', 'src'):
        yield from (path for path in (stage / folder).rglob('*') if path.is_file())
    yield from stage.glob('*.html')
    yield stage / 'sitemap.xml'


def source_inputs(root):
    """Every root file that generated outputs are derived from (src/, content/,
    templates/, public assets, root shells). Recorded before staging so a
    concurrent edit to any of them aborts the apply instead of publishing
    generated assets that no longer match their sources."""
    state = {}
    for folder in ('src', 'content', 'templates', 'assets', 'showroom', 'docs'):
        for path in (root / folder).rglob('*'):
            if path.is_file():
                state[path.relative_to(root)] = path.stat().st_mtime_ns
    for path in list(root.glob('*.html')) + [root / 'sitemap.xml']:
        if path.is_file():
            state[path.relative_to(root)] = path.stat().st_mtime_ns
    return state


def apply_changes(root, stage, original, inputs=None):
    # Guard the source inputs first: if any of them changed in the root while
    # the stage was being captured/built, the generated outputs in the stage
    # are stale and must not be applied.
    for rel, mtime in (inputs or {}).items():
        require((root / rel).stat().st_mtime_ns == mtime,
                f'{rel} changed during staging. Retry after reviewing it.')
    # Limit writes to files actually changed by this command. Editing another
    # page during Chrome capture must never cause it to be replaced.
    changes = []
    for path in checkout_files(stage):
        rel = path.relative_to(stage)
        dest = root / rel
        if original.get(rel) == path.stat().st_mtime_ns:
            continue
        if dest.exists() and dest.read_bytes() == path.read_bytes():
            continue
        current = dest.stat().st_mtime_ns if dest.exists() else None
        require(current == original.get(rel), f'{rel} changed during staging. Retry after reviewing it.')
        changes.append((path, dest))
    for path, dest in changes:
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, dest)


def stage_checkout(root, stage):
    for folder in ('assets', 'content', 'templates', 'showroom', 'docs', 'tools', 'tests', 'src'):
        shutil.copytree(root / folder, stage / folder, ignore=shutil.ignore_patterns('__pycache__', '.DS_Store'))
    for path in (p for p in root.iterdir() if p.is_file()):
        shutil.copy2(path, stage / path.name)


def prepare(stage, draft, key, catalog, register):
    meta = read(draft / 'metadata.json')
    require(meta['id'] == key, 'Keep the draft ID identical to its directory name.')
    # Specimen sources are staged under src/; the build assembles the public
    # assets/<key>.css snapshot from src/styles/<key>/style.css.
    src_dir = stage / 'src/styles' / key
    src_dir.mkdir(parents=True)
    shutil.copy2(draft / 'style.css', src_dir / 'style.css')
    if (draft / 'renderer.js').is_file():
        shutil.copy2(draft / 'renderer.js', src_dir / 'renderer.js')
    if register:
        build_site.validate(meta, key)
        for file in ('metadata.json', 'article.md', 'guide.md', 'style.css'):
            require('TODO' not in (draft / file).read_text(), f'Complete {file} before registration.')
        require(ET.parse(draft / 'plate.svg').getroot().tag.endswith('svg'), 'Supply an SVG plate.')
        folder = stage / 'content/styles' / key
        folder.mkdir()
        for file in ('article.md', 'metadata.json'):
            shutil.copy2(draft / file, folder / file)
        shutil.copy2(draft / 'guide.md', stage / f'docs/styles/{key}.md')
        shutil.copy2(draft / 'plate.svg', stage / f'assets/{key}.svg')
    entries(stage, meta, catalog)
    if register:
        indexes(stage, meta, catalog)


def run(root, action, key):
    catalog = read(root / 'content/catalog.json')
    drafts = root / 'drafts'
    if action == 'list-styles':
        for ident in catalog['order']:
            print(ident, read(root / 'content/styles' / ident / 'metadata.json')['name'], sep='\t')
        for folder in sorted(drafts.glob('*/metadata.json')):
            if folder.parent.name not in catalog['order']:
                print(folder.parent.name, read(folder)['name'], '(draft)', sep='\t')
        return
    check_key(key)
    if action == 'new-style':
        return new_style(root, key, os.getenv('NAME', '').strip(), catalog)
    register = action == 'add-style'
    unpublished = key not in catalog['order']
    draft = drafts / key
    if register or unpublished:
        available(root, key, catalog)
        require(draft.is_dir(), f'No draft for {key}. Start with make new-style.')
    if register:
        build_site.build(root, check=True)

    # Work in isolation so a bad draft or failed capture never enters the public catalogue.
    with TemporaryDirectory(prefix='interfaces-style-') as tmp:
        stage = Path(tmp).resolve()
        stage_checkout(root, stage)
        original = {p.relative_to(stage): p.stat().st_mtime_ns for p in checkout_files(stage)}
        inputs = source_inputs(root)
        if unpublished:
            prepare(stage, draft, key, catalog, register)
        # Assemble the staged specimen sources and write only those public
        # outputs into the stage, so capture reads fresh CSS/JS by file URL —
        # never a full publication build and never the stale committed snapshot.
        for name, content in build_specimens.assemble(
                stage, extra_ids={key} if unpublished else frozenset()).items():
            build_site.write(stage / name, content)
        subprocess.run([sys.executable, 'tools/capture_previews.py', '--styles', key, '--force'],
                       cwd=stage, check=True)
        if unpublished and not register:
            previews = draft / 'previews'
            previews.mkdir(exist_ok=True)
            for app in catalog['apps']:
                shutil.copy2(stage / f'assets/previews/{app}-{key}.png', previews)
            print(f'Draft screenshots saved in {previews}')
            return

        build_site.build(stage, update=True)
        if register:
            subprocess.run([sys.executable, 'tools/make_sitemap.py'], cwd=stage, check=True)
        subprocess.run([sys.executable, '-m', 'unittest', 'discover', '-s', 'tests'], cwd=stage, check=True)
        apply_changes(root, stage, original, inputs)
    build_site.build(root)
    print(f'Updated {key}. Review the changes before committing.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['new-style', 'style-previews', 'add-style', 'list-styles'])
    try:
        run(ROOT, parser.parse_args().action, os.getenv('STYLE', ''))
    except (ValueError, KeyError, TypeError, OSError, ET.ParseError, subprocess.CalledProcessError) as error:
        parser.exit(1, f'{error}\n')
