#!/usr/bin/env python3
"""Regenerate docs/styles/<id>.md as full implementation guides (development tooling).

Standard library only. Every style guide follows the same chapter pattern so an
AI coding agent or a human can pick up any file and find the same sections in
the same order. Prose chapters (principles, grammar, interaction, do/don't,
translation, limitations, sources) are preserved from the existing guide;
technical chapters (tokens, typography, layout, components, states, colour
variants, motion, accessibility) are derived from the real assets.

When the optional development Playwright dependency and a Chrome/Chromium
binary are available, technical chapters are instead built from *computed*
styles captured from live renders of every application page (see
tools/style_specs.py): resolved custom properties, type scales, grids,
component styling and interaction states, per application and per viewport.
This reflects the real cascade — every stylesheet layer and renderer
override — unlike regex scraping of stylesheet source. Without Playwright the
guide falls back to stylesheet scraping and says so in its provenance line.

- design tokens: the `.<id>{--…}` custom-property block in
  assets/specimen.css / assets/studies.css / assets/retro.css (fallback), or
  computed custom properties on `body.<id>` per application (rendered capture)
- typography: the `fonts` field of assets/catalog.js + docs/fonts.md (fallback),
  or computed font styles of representative elements (rendered capture)
- layout: the composition profile in assets/study-profiles.js plus any
  per-style `.wrap` / grid rules found in the stylesheets (fallback), or
  computed grid/container geometry at 390/768/1440px (rendered capture)

Usage:
    uv run --locked --with playwright python tools/build_style_docs.py swiss
    python3 tools/build_style_docs.py            # fallback: regenerate all guides
    python3 tools/build_style_docs.py swiss retro --no-capture
"""

import argparse
from datetime import date
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

DNA_LABELS = [
    ('structure', 'Structural rigidity'),
    ('ornament', 'Ornamentation'),
    ('density', 'Information density'),
    ('material', 'Physical materiality'),
    ('expression', 'Visual expressiveness'),
    ('geometry', 'Geometric abstraction'),
    ('colour', 'Chromatic richness'),
]

COMPONENT_CATEGORIES = [
    ('button', 'Actions'), ('input', 'Form validation'), ('select', 'Selection'),
    ('toggle', 'Binary state'), ('navigation', 'Navigation'), ('table', 'Data table'),
    ('alert', 'Notification'), ('dialog', 'Modal dialog'), ('progress', 'Progress'),
    ('badge', 'Status indicators'), ('accordion', 'Disclosure'), ('search', 'Search'),
]

TOKEN_ROLES = {
    '--bg': 'Page background',
    '--fg': 'Primary text and foreground',
    '--surface': 'Panel / raised surface',
    '--edge': 'Borders, rules, separators',
    '--accent': 'Accent: selection, primary actions, emphasis',
    '--on-accent': 'Text/icon colour on accent fills',
    '--focus': 'Keyboard focus ring colour',
    '--font': 'Body font stack',
    '--font-display': 'Display / heading font stack',
    '--font-mono': 'Monospace stack',
    '--terminal-font': 'Terminal / character-display font stack',
}

CHAPTERS = [
    'Overview', 'Design tokens', 'Typography', 'Layout and composition', 'Components',
    'States and feedback', 'Colour variants (dark/light)', 'Motion', 'Accessibility',
    'Principles', 'Visual grammar', 'Interaction', 'Do and do not',
    'Application translations', 'Limitations', 'Implementation acceptance',
    'Visual DNA', 'Sources',
]


def load_json_js(path, var):
    text = path.read_text()
    m = re.search(re.escape(var) + r'\s*=\s*', text)
    start = text.index('{', m.end())
    depth = 0
    for i in range(start, len(text)):
        if text[i] == '{':
            depth += 1
        elif text[i] == '}':
            depth -= 1
            if depth == 0:
                return json.loads(text[start:i + 1])
    raise ValueError(f'cannot parse {var} in {path}')


def load_catalog():
    return load_json_js(ROOT / 'assets/catalog.js', 'window.InterfacesCatalog')


def load_profiles():
    return load_json_js(ROOT / 'assets/study-profiles.js', 'window.InterfacesStudies')


def load_css():
    return {
        'specimen.css': (ROOT / 'assets/specimen.css').read_text(),
        'studies.css': (ROOT / 'assets/studies.css').read_text(),
        'retro.css': (ROOT / 'assets/retro.css').read_text() if (ROOT / 'assets/retro.css').is_file() else '',
    }


def token_block(css, sid):
    for name in ('retro.css', 'specimen.css', 'studies.css'):
        m = re.search(r'\.' + re.escape(sid) + r'\s*{([^}]*--bg[^}]*)}', css.get(name, ''))
        if m:
            return name, m.group(1)
    return None, ''


def style_rules(css, sid, needle):
    """Rules whose selector mentions .<sid> and whose body contains needle."""
    out = []
    for name, text in css.items():
        for sel, body in re.findall(r'([^{}]+)\{([^{}]*)\}', text):
            if ('.' + sid) in sel and needle in body:
                out.append(f'`{sel.strip()}{{{body.strip()}}}`')
    return out


def parse_sections(md):
    """Split an existing guide into {heading: body} plus preamble."""
    pre = re.match(r'(.*?)(?=^## )', md, re.S | re.M)
    preamble = pre.group(1) if pre else ''
    secs = {}
    for m in re.finditer(r'^## (.+?)\n(.*?)(?=^## |\Z)', md, re.S | re.M):
        secs[m.group(1).strip()] = m.group(2).strip()
    return preamble, secs


def luminance(hexcolor):
    h = hexcolor.lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255


# ---------------------------------------------------------------------------
# Rendered-spec chapters (computed styles captured by tools/style_specs.py)
# ---------------------------------------------------------------------------

TYPE_ROWS = ['h1', 'h2', 'h3', 'p', '.brand', '.kicker', '.metric',
             '.reading strong', '.total strong', '.index', '.sectionhead h2',
             'button', 'input', 'select', 'table', 'th', 'td', '.badge',
             '.state', 'summary', 'label', '.footer', '.notice',
             '.summary strong', '.period-label', '.peak', '.service h3',
             '.service p', '.weather-sub h3', '.chart-note', '.notice strong',
             '.reset', '.notice-toggle', '.seg button', '.edition',
             '.date strong', '.date time', '.component-number']
LAYOUT_ROWS = ['.wrap', '.sheet', '.mast', '.bar', '.identity', '.date',
               '.weather', '.energy', '.pulse-layout', '.archive-layout',
               '.article-list', '.lower', '.service-grid', '.notice-col',
               '.panel', '.lead', '.digest', '.data-row', '.seg', '.chart',
               '.footer', '.system-grid', '.component-demo', '.reference-index',
               '.filter', '.actions', '.summary', '.detail', '.article-body']


def _hex(value):
    """Compact computed colours: rgb() to hex, transparent alpha to a word.

    Translucent colours keep their rgba() notation: dropping alpha would
    misdocument frosted or blended surfaces as solid fills.
    """
    v = (value or '').strip()
    m = re.fullmatch(r'rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)', v)
    if m:
        r, g, b, a = m.groups()
        if a is None or float(a) == 1:
            return '#%02x%02x%02x' % (int(r), int(g), int(b))
        if float(a) == 0:
            return 'transparent'
        return v
    return v


def _hex_all(value):
    return re.sub(r'rgba?\([^)]*\)', lambda m: _hex(m.group(0)), value or '')


def _family(stack):
    first = (stack or '').split(',')[0].strip().strip('\'"')
    return first or (stack or '—')


def _tracks(value):
    parts = (value or '').split()
    if not parts or parts == ['none']:
        return None
    if len(set(parts)) == 1:
        return f'{len(parts)} × {parts[0]}'
    return f'{len(parts)} tracks'


def _widest(specs):
    return str(max(specs['widths']))


def _app_data(specs, app, width=None):
    return specs['apps'].get(app, {}).get(width or _widest(specs))


def _app_label(apps, app):
    info = apps.get(app)
    return info[0] if info else app


def spec_tokens(specs, style, apps):
    sid = style['id']
    width = _widest(specs)
    groups = []
    for app in apps:
        data = _app_data(specs, app, width)
        if not data:
            continue
        items = tuple(sorted((k, v) for k, v in data['tokens'].items() if v))
        for g in groups:
            if g[0] == items:
                g[1].append(app)
                break
        else:
            groups.append((items, [app]))
    lines = [f'Resolved custom properties on `body.{sid}`, captured from live renders at {width}px. '
             'Values are computed, after every stylesheet layer (later sheets override earlier ones). '
             'Applications with identical resolved tokens are grouped. '
             'Tokens defined on descendant elements rather than `body` are not listed.', '']
    for items, group_apps in groups:
        label = ' · '.join(_app_label(apps, a) for a in group_apps)
        lines += [f'### {label}', '']
        sheets = {a: _app_data(specs, a, width)['meta']['sheets'] for a in group_apps}
        if len({tuple(s) for s in sheets.values()}) == 1:
            lines.append('Stylesheet order: ' + ' → '.join(f'`{s}`' for s in next(iter(sheets.values()))) + '.')
        else:
            for a in group_apps:
                lines.append(f'- **{_app_label(apps, a)}:** ' + ' → '.join(f'`{s}`' for s in sheets[a]))
        lines += ['', '| Token | Value | Role |', '|---|---|---|']
        order = list(TOKEN_ROLES)
        for k, v in sorted(items, key=lambda kv: (order.index(kv[0]) if kv[0] in order else 99, kv[0])):
            lines.append(f'| `{k}` | `{v}` | {TOKEN_ROLES.get(k, "Style-specific token")} |')
        lines.append('')
    lines.append('**Palette:** ' + ', '.join(f'`{c}`' for c in style['colors']))
    return '\n'.join(lines).rstrip()


def spec_typography(specs, apps, prose=''):
    width = _widest(specs)
    widths = sorted((int(w) for w in specs['widths']), reverse=True)
    lines = ['Element rows describe the first matching element inside the specimen root '
             '(`#app`, or the main element of bespoke pages) at the widest captured viewport; '
             'the scale table lists every element whose size changes across viewports.', '']
    for app in apps:
        data = _app_data(specs, app, width)
        if not data:
            continue
        meta = data['meta']
        lines += [f'### {_app_label(apps, app)}', '',
                  f'Body: `{meta["bodySize"]}/{meta["bodyLineHeight"]}` {_family(meta["bodyFont"])} stack, '
                  f'text `{_hex(meta["bodyColor"])}` on `{_hex(meta["bodyBg"])}`.', '',
                  '| Element | Family | Size | Weight | Line | Tracking | Colour |',
                  '|---|---|---|---|---|---|---|']
        for sel in TYPE_ROWS:
            t = data['text'].get(sel)
            if not t:
                continue
            lines.append(f'| `{sel}` | {_family(t["font-family"])} | {t["font-size"]} | {t["font-weight"]} '
                         f'| {t["line-height"]} | {t["letter-spacing"]} | {_hex(t["color"])} |')
        scale = []
        for sel in data['text']:
            per_width = {w: ((_app_data(specs, app, str(w)) or {}).get('text', {}) or {}).get(sel)
                         for w in widths}
            sizes = {w: (v or {}).get('font-size') for w, v in per_width.items() if v}
            if len(set(sizes.values())) > 1:
                scale.append((sel, sizes))
        if scale:
            lines += ['', 'Size changes across viewports:', '',
                      '| Element | ' + ' | '.join(f'{w}px' for w in widths) + ' |',
                      '|---|' + '---|' * len(widths)]
            for sel, sizes in scale:
                lines.append(f'| `{sel}` | ' + ' | '.join(sizes.get(w, '—') for w in widths) + ' |')
        lines.append('')
    if prose:
        lines += [prose, '']
    lines.append('Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in '
                 '`assets/fonts/fonts.css`; licences and provenance are in each family directory and '
                 '`docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve '
                 'to whatever the rendering machine provides.')
    return '\n'.join(lines).rstrip()


def _layout_cell(props):
    parts = []
    display = props.get('display', '')
    is_grid = display in ('grid', 'inline-grid')
    if display and display != 'block':
        parts.append(display)
    if is_grid:
        tracks = _tracks(props.get('grid-template-columns', ''))
        if tracks:
            parts.append(tracks)
        gap = props.get('column-gap', '')
        if gap and gap not in ('normal', '0px'):
            parts.append(f'gap {gap}')
    span = props.get('grid-column', '')
    if span and span not in ('auto', 'none'):
        parts.append(f'column {span}')
    maxw = props.get('max-width', '')
    if maxw and maxw != 'none':
        parts.append(f'max {maxw}')
    pad = props.get('padding', '')
    if pad and pad != '0px':
        parts.append(f'padding {pad}')
    for side in ('border-top', 'border-bottom'):
        b = props.get(side, '')
        if re.search(r'(solid|dashed|dotted|double)', b):
            parts.append(f'{side[7:]} {_hex_all(b)}')
    return ' · '.join(parts) if parts else 'block flow'


def spec_layout(specs, style, apps, profile_note):
    width = _widest(specs)
    widths = sorted((int(w) for w in specs['widths']), reverse=True)
    lines = [profile_note, '',
             f'Container geometry below is computed from live renders at {", ".join(str(w) for w in widths)}px. '
             'Grids report their resolved track sizes; `column` notes a grid-column span.', '']
    for app in apps:
        if not _app_data(specs, app, width):
            continue
        lines += [f'### {_app_label(apps, app)}', '']
        root_info = specs.get('roots', {}).get(app)
        if root_info and root_info.get('sel') != '#app':
            lines += [f'Probe root: `{root_info.get("desc") or root_info.get("sel")}` — this page does not use '
                      '`#app`; every probe for this application is scoped to that root.', '']
        lines += ['| Container | ' + ' | '.join(f'{w}px' for w in widths) + ' |',
                  '|---|' + '---|' * len(widths)]
        sels = [s for s in LAYOUT_ROWS
                if any(_app_data(specs, app, str(w)) and s in _app_data(specs, app, str(w))['layout'] for w in widths)]
        for sel in sels:
            cells = []
            for w in widths:
                data = _app_data(specs, app, str(w))
                props = data['layout'].get(sel) if data else None
                cells.append(_layout_cell(props) if props else '—')
            lines.append(f'| `{sel}` | ' + ' | '.join(cells) + ' |')
        overflow = [w for w in widths
                    if ((_app_data(specs, app, str(w)) or {}).get('meta') or {}).get('overflowX')]
        note = (f'Horizontal overflow detected at {overflow}px.' if overflow
                else f'No horizontal overflow at any captured width (document width tracks the viewport).')
        lines += ['', note, '']
    return '\n'.join(lines).rstrip()


def _spec_cell(props):
    parts = []
    fam = _family(props.get('font-family', ''))
    size = props.get('font-size', '')
    weight = props.get('font-weight', '')
    if fam and size:
        parts.append(f'{fam} {size}' + (f'/{weight}' if weight and weight != '400' else ''))
    colour = _hex(props.get('color', ''))
    bg = _hex(props.get('background-color', ''))
    if bg and bg not in ('transparent', 'rgba(0, 0, 0, 0)'):
        parts.append(f'{colour} on {bg}' if colour else f'on {bg}')
    elif colour:
        parts.append(colour)
    image = props.get('background-image', '')
    if image and image != 'none':
        parts.append('image ' + _image_label(image) if 'data:image' in image
                     else 'image ' + (image if len(image) <= 90 else image[:87] + '…'))
    sides = {s: props.get(f'border-{s}', '') for s in ('top', 'bottom', 'left', 'right')}
    if len(set(sides.values())) == 1 and re.search(r'(solid|dashed|dotted|double)', next(iter(sides.values()))):
        parts.append(f'border {_hex_all(next(iter(sides.values())))}')
    else:
        seen = [f'{s} {_hex_all(v)}' for s, v in sides.items() if re.search(r'(solid|dashed|dotted|double)', v)]
        if seen:
            parts.append('border ' + ', '.join(seen))
    radius = props.get('border-radius', '')
    if radius and radius != '0px':
        parts.append(f'radius {radius}')
    pad = props.get('padding', '')
    if pad and pad != '0px':
        parts.append(f'padding {pad}')
    shadow = props.get('box-shadow', '')
    if shadow and shadow != 'none':
        parts.append(f'shadow {_hex_all(shadow)}')
    opacity = props.get('opacity', '')
    if opacity and opacity != '1':
        parts.append(f'opacity {opacity}')
    if props.get('outline-style', 'none') != 'none':
        parts.append(f'outline {_hex(props.get("outline-color", ""))} {props.get("outline-style")} '
                     f'{props.get("outline-width")}, offset {props.get("outline-offset")}')
    deco = props.get('text-decoration-line', '')
    if deco and deco != 'none':
        parts.append(f'decoration {deco}')
    accent = props.get('accent-color', '')
    if accent and accent != 'auto':
        parts.append(f'accent-color {_hex(accent)}')
    return ' · '.join(parts) if parts else '—'


def spec_components(specs, style, apps):
    sid = style['id']
    width = _widest(specs)
    cats = specs.get('categories', {})
    lines = [f'All twelve categories were probed on `showroom/system-{sid}.html` at {width}px '
             '(computed styles; the dialog study was opened before probing). '
             'Verify any component visually on the Design System page.', '',
             '| Category | Control | Resolved specification |', '|---|---|---|']
    missing = []
    for key, label in COMPONENT_CATEGORIES:
        probes = cats.get(key)
        if not probes:
            missing.append(label)
            continue
        for control, props in probes.items():
            lines.append(f'| {label} | `{control}` | {_spec_cell(props)} |')
    if missing:
        lines += ['', 'Not found on the Design System page at capture time: ' + ', '.join(missing) + '.']
    if specs.get('categoriesError'):
        lines += ['', f'Probe note: {specs["categoriesError"]}']
    return '\n'.join(lines).rstrip()


def _image_label(image):
    """Compact an image value: inline data textures get a short label."""
    if 'data:image' in image:
        m = re.search(r'data:image/([\w+.-]+)', image)
        return f'data:image/{m.group(1)} texture (inline)' if m else 'inline data texture'
    return image if len(image) <= 70 else image[:67] + '…'


def _hover_cell(h):
    parts = [f'bg `{_hex(h.get("bg", ""))}`', f'text `{_hex(h.get("color", ""))}`']
    shadow = _hex_all(h.get('shadow') or '')
    if shadow and shadow != 'none':
        parts.append('shadow ' + (shadow if len(shadow) <= 70 else shadow[:67] + '…'))
    image = h.get('image') or ''
    if image and image != 'none':
        parts.append('image ' + _image_label(image))
    outline = h.get('outline') or ''
    if h.get('outlineStyle') not in (None, '', 'none'):
        parts.append(f'outline {_hex_all(outline)}')
    decoration = h.get('decoration') or ''
    if decoration and decoration != 'none':
        parts.append(f'decoration {decoration}')
    transform = h.get('transform') or ''
    if transform and transform != 'none':
        parts.append(f'transform {transform}')
    filter_ = h.get('filter') or ''
    if filter_ and filter_ != 'none':
        parts.append(f'filter {filter_}')
    return ', '.join(parts)


def spec_states(specs, apps):
    width = _widest(specs)
    lines = [f'Interaction states below were probed with a real keyboard and pointer at {width}px '
             '(Tab focus, hover, pressed and disabled controls).', '',
             '### Keyboard focus ring', '',
             '| App | Focus stop | Computed outline |', '|---|---|---|']
    for app in apps:
        states = specs.get('states', {}).get(app)
        if not states:
            continue
        for stop in states.get('focus', [])[:2]:
            desc = f'`{stop["tag"].lower()}' + (f'.{stop["cls"]}`' if stop['cls'] else '`') \
                + f' “{stop["text"]}”'
            ring = (f'`{_hex(stop["outlineColor"])}` {stop["outlineStyle"]} {stop["outlineWidth"]}, '
                    f'offset {stop["outlineOffset"]}')
            if not stop['focusVisible']:
                ring += ' (not :focus-visible)'
            lines.append(f'| {_app_label(apps, app)} | {desc} | {ring} |')
    lines += ['', '### Hover (first visible `#app button`)', '',
              '| App | Control | Rest | Hover |', '|---|---|---|---|']
    any_hover = False
    probed_hover = False
    for app in apps:
        states = specs.get('states', {}).get(app)
        if not states or not states.get('hover'):
            continue
        probed_hover = True
        before, after = states['hover'], states.get('hoverAfter') or states['hover']

        def sig(h):
            return (h.get('bg'), h.get('color'), h.get('border'),
                    h.get('shadow'), h.get('image'), h.get('outline'),
                    h.get('decoration'), h.get('transform'), h.get('filter'))
        if sig(before) == sig(after):
            continue
        any_hover = True
        desc = f'`button' + (f'.{before["cls"]}`' if before['cls'] else '`') + f' “{before["text"]}”'
        lines.append(f'| {_app_label(apps, app)} | {desc} | {_hover_cell(before)} '
                     f'| {_hover_cell(after)} |')
    if not any_hover:
        msg = ('No computed change on the probed control in any application.' if probed_hover
               else 'No visible button was found to probe in any application.')
        lines.append(f'| — | — | {msg} | — |')
    lines += ['', '### Pressed (`[aria-pressed=true]`)', '',
              '| App | Control | Resolved pressed state |', '|---|---|---|']
    any_pressed = False
    for app in apps:
        states = specs.get('states', {}).get(app)
        pressed_list = (states or {}).get('pressed') or []
        if isinstance(pressed_list, dict):
            pressed_list = [pressed_list]
        rows = {}
        order = []
        for pressed in pressed_list[:6]:
            desc = f'`{pressed["tag"].lower()}' + (f'.{pressed["cls"]}`' if pressed['cls'] else '`') \
                + f' “{pressed["text"]}”'
            cell = _hover_cell(pressed)
            marker = pressed.get('marker')
            if marker:
                content = marker.get('content') or ''
                if content.startswith('"'):
                    cell += f', `{marker["pseudo"]}` text marker {content}'
                else:
                    cell += (f', `{marker["pseudo"]}` marker `{_hex(marker["bg"])}` '
                             f'{marker["w"]}×{marker["h"]}')
            else:
                cell += ', marker none'
            key = (desc, cell)
            if key not in rows:
                rows[key] = [desc, cell, 1]
                order.append(key)
            else:
                rows[key][2] += 1
        for key in order:
            desc, cell, count = rows[key]
            any_pressed = True
            suffix = f' (×{count} identical controls)' if count > 1 else ''
            lines.append(f'| {_app_label(apps, app)} | {desc}{suffix} | {cell} |')
    if not any_pressed:
        lines.append('| — | — | No pressed control in the default fixture state. |')
    lines += ['', '### Disabled controls', '',
              '| App | Control | Opacity | Text | Cursor |', '|---|---|---|---|---|']
    any_disabled = False
    for app in apps:
        states = specs.get('states', {}).get(app)
        disabled = (states or {}).get('disabled')
        if not disabled:
            continue
        any_disabled = True
        desc = f'`{disabled["tag"].lower()}' + (f'.{disabled["cls"]}`' if disabled['cls'] else '`') \
            + f' “{disabled["text"]}”'
        lines.append(f'| {_app_label(apps, app)} | {desc} | {disabled["opacity"]} | '
                     f'`{_hex(disabled["color"])}` | {disabled["cursor"]} |')
    if not any_disabled:
        lines.append('| — | — | No disabled control in the default fixture state. | — | — |')
    notes = []
    for app in apps:
        st = specs.get('states', {}).get(app) or {}
        for k, v in sorted(st.items()):
            if k == 'error' or k.endswith('Error'):
                notes.append(f'- **{_app_label(apps, app)}** {k}: {v}')
    if notes:
        lines += ['', 'Probe notes (recorded at capture; not resolved in this guide):'] + notes
    lines += ['',
              '- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly '
              'muted) and error (textual message, never colour alone).',
              '- Selection/active markers must remain visible without hover and be announced by accessible '
              'names or status text.']
    return '\n'.join(lines).rstrip()


def spec_motion(specs, apps):
    width = _widest(specs)
    lines = [f'Computed motion census at {width}px (elements inside the specimen root):', '']
    for app in apps:
        data = _app_data(specs, app, width)
        if not data:
            continue
        m = data['meta']['motion']
        lines.append(f'- **{_app_label(apps, app)}:** {m["transitioned"]} of {m["total"]} elements transition, '
                     f'{m["animated"]} animate.')
    lines.append('')
    lines.append('The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth '
                 'scrolling; every state change must also be observable through text or a status region, '
                 'not motion alone.')
    return '\n'.join(lines).rstrip()


def spec_colour(specs, style, apps):
    width = _widest(specs)
    schemes = {}
    for app in apps:
        data = _app_data(specs, app, width)
        if data:
            raw = data['meta']['colorScheme']
            bg = _hex(data['meta']['bodyBg'])
            schemes.setdefault((raw, bg), []).append((app, raw))
    lines = []
    for (scheme, bg), group in schemes.items():
        label = ' · '.join(_app_label(apps, a) for a, _ in group)
        tone = ''
        if re.fullmatch(r'#[0-9a-fA-F]{6}', bg):
            tone = ' (dark background)' if luminance(bg) < 0.5 else ' (light background)'
        declared = [_app_label(apps, a) for a, raw in group if raw != 'normal']
        note = ''
        if declared and len(declared) < len(group):
            note = (' (' + ', '.join(declared) + ' declares `color-scheme` explicitly; '
                    'the rest use the `normal` default)')
        lines.append(f'Computed on `body` at {width}px: `color-scheme: {scheme}`, '
                     f'background `{bg}`{tone} — {label}{note}.')
    lines.append('')
    lines.append('This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` '
                 'switching is implemented in the specimens; do not add a dark/light variant without an '
                 'explicit project decision. The publication shell around specimens stays monochrome and '
                 'is not themed per style.')
    return '\n'.join(lines).rstrip()


def spec_acceptance_note(specs, apps):
    width = _widest(specs)
    widths = sorted(int(w) for w in specs['widths'])
    problems = []
    for app in apps:
        errors = specs.get('errors', {}).get(app) or []
        if errors:
            problems.append(f'{_app_label(apps, app)}: {len(errors)} capture problem(s)')
        for w in widths:
            data = _app_data(specs, app, str(w))
            if data and data['meta']['overflowX']:
                problems.append(f'{_app_label(apps, app)}: horizontal overflow at {w}px')
    stamp = date.today().isoformat()
    if problems:
        return (f'- Machine-checked at capture ({stamp}): ISSUES FOUND — ' + '; '.join(problems) + '.')
    return (f'- Machine-checked at capture ({stamp}): all {len(apps)} application pages rendered with no '
            f'page errors and no horizontal overflow at {"/".join(str(w) for w in widths)}px.')


def _prose_lines(body):
    """Curated paragraph lines of a chapter body, excluding generated content.

    Generated material (tables, headings, bullets and the known generated
    sentences) is filtered out so re-running the generator never duplicates
    previously generated lines into the preserved prose.
    """
    generated = ('|', '#', '-', 'Body:', 'Faces are self-hosted',
                 'Size changes across viewports', 'Element rows describe',
                 '- Machine-checked at capture')
    return '\n'.join(l for l in body.splitlines()
                     if l.strip() and not l.strip().startswith(generated))


def apply_specs(doc, style, specs, old_secs, apps, profile_note):
    """Replace the technical chapters of a legacy-built guide with rendered specs."""
    sid = style['id']
    pre, chapters = parse_sections(doc)
    width = _widest(specs)
    widths = sorted(int(w) for w in specs['widths'])
    provenance = (f'**Spec provenance:** computed styles captured from live renders on '
                  f'{date.today().isoformat()} ({specs.get("browser", "headless Chrome")}, `?embed=1`, '
                  f'viewports {"/".join(str(w) for w in widths)}px). Regenerate with '
                  f'`uv run --locked --with playwright python tools/build_style_docs.py {sid}`; '
                  'without Playwright the technical chapters fall back to stylesheet scraping.')
    pre = pre.rstrip('\n') + '\n\n' + provenance + '\n\n'

    typo_prose = _prose_lines(old_secs.get('Typography', ''))
    chapters['Design tokens'] = spec_tokens(specs, style, apps)
    chapters['Typography'] = spec_typography(specs, apps, typo_prose)
    chapters['Layout and composition'] = spec_layout(specs, style, apps, profile_note)
    chapters['Components'] = spec_components(specs, style, apps)
    chapters['States and feedback'] = spec_states(specs, apps)
    chapters['Colour variants (dark/light)'] = spec_colour(specs, style, apps)
    chapters['Motion'] = spec_motion(specs, apps)
    chapters['Accessibility'] = (chapters['Accessibility'].rstrip()
        + f'\n- Keyboard focus rings were verified by Tab probe on every application at capture time '
          f'(see States and feedback).')
    acceptance = '\n'.join(l for l in chapters['Implementation acceptance'].splitlines()
                           if not l.strip().startswith('- Machine-checked at capture'))
    chapters['Implementation acceptance'] = (acceptance.rstrip()
        + '\n' + spec_acceptance_note(specs, apps))
    return pre + ''.join(f'## {h}\n\n{chapters[h].strip()}\n\n' for h in CHAPTERS).rstrip('\n') + '\n'


def build(style, profiles, css, specs=None, apps=None):
    sid = style['id']
    name = style['name']
    old_md_path = ROOT / 'docs/styles' / f'{sid}.md'
    _, secs = parse_sections(old_md_path.read_text()) if old_md_path.is_file() else ('', {})

    css_file, tokens_raw = token_block(css, sid)
    tokens = dict(re.findall(r'(--[\w-]+)\s*:\s*([^;]+);?', tokens_raw))

    fonts = style.get('fonts', {})
    profile = profiles.get(sid, {})
    layout = profile.get('layout', 'base specimen layout')
    profile_note = (f'Composition profile: `{layout}`'
                    + (f' (entry `{sid}` in `assets/study-profiles.js`)' if sid in profiles
                       else ' — the original six styles use the base specimen layout in `assets/specimen.css`')
                    + '.')

    wrap_rules = style_rules(css, sid, 'max-width')[:2]
    grid_rules = [r for r in style_rules(css, sid, 'grid-template-columns') if r.count(',') <= 2][:3]
    focus_rules = style_rules(css, sid, 'outline')[:2]
    motion_count = sum(len(style_rules(css, sid, n)) for n in ('transition', 'animation'))

    bg = tokens.get('--bg', '#ffffff')
    scheme = 'dark' if luminance(bg) < 0.5 else 'light'

    dna_rows = '\n'.join(
        f'| {label} | {style["dna"][key]} |' for key, label in DNA_LABELS)

    palette = ', '.join(f'`{c}`' for c in style['colors'])

    token_rows = []
    for var in sorted(tokens):
        role = TOKEN_ROLES.get(var, 'Style-specific token')
        token_rows.append(f'| `{var}` | `{tokens[var].strip()}` | {role} |')
    token_table = '\n'.join(token_rows)

    font_lines = [
        f'- **Body:** `--font` = `{tokens.get("--font", fonts.get("body", "system"))}`',
        f'- **Display/headings:** `--font-display` = `{tokens.get("--font-display", fonts.get("display", "—"))}`',
    ]
    if tokens.get('--font-mono') or fonts.get('mono'):
        font_lines.append(f'- **Monospace:** `{tokens.get("--font-mono", fonts.get("mono"))}`')
    if tokens.get('--terminal-font'):
        font_lines.append(f'- **Terminal/character display:** `--terminal-font` = `{tokens["--terminal-font"]}`')
    font_lines.append('- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).')
    font_lines.append('- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.')
    if 'Typography' in secs:
        # keep only licence/provenance prose, not previously generated bullets
        prose = '\n'.join(l for l in secs['Typography'].splitlines() if l.strip() and not l.strip().startswith('- '))
        if prose:
            font_lines.append('')
            font_lines.append(prose)

    overview = f'{style["tag"]}.\n\n{style["intro"]}'
    if 'Context' in secs:
        overview += f'\n\n{secs["Context"]}'

    components_list = '\n'.join(f'- **{label}** (`{key}`)' for key, label in COMPONENT_CATEGORIES)
    component_guidance = secs.get('Component guidance', '')

    acceptance = secs.get('Implementation acceptance',
        '- All four application pages (`pulse-`, `daily-`, `archive-`, `system-' + sid + '.html`) render and reset without errors.\n'
        '- Every control is keyboard-operable with a visible focus ring (`--focus`).\n'
        '- State changes are announced through text or a status region, never colour alone.\n'
        '- The twelve component categories on the Design System page match the tokens above.\n'
        '- Layout holds at 390px, 768px and 1440px without horizontal overflow.')

    limitations = secs.get('Limitations',
        'This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.')

    # The Design System boilerplate line is appended by the template below;
    # strip it from a preserved body so regeneration stays idempotent.
    translation = secs.get('Application translations', style.get('translation', ''))
    boiler = (f'The Design System page (`showroom/system-{sid}.html`) renders all twelve component '
              'categories together in this style; use it as the component-level reference.')
    if translation.rstrip().endswith(boiler):
        translation = translation.rstrip()[:-len(boiler)].rstrip()

    doc = f"""# {name}

**Classification:** {style['kind']} · {style['era']}
**Family:** {style['family']} · **Collections:** {', '.join(style.get('collections') or [style['collection']])}
**Specimens:** `showroom/pulse-{sid}.html` · `showroom/daily-{sid}.html` · `showroom/archive-{sid}.html` · `showroom/system-{sid}.html` (all twelve component categories on one page) · `showroom/component-{sid}.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`{f' + `assets/retro.css`' if css_file == 'retro.css' else ''}, scoped to `body.{sid}`; canonical composition profile `{layout}` (`assets/study-profiles.js`).

## Overview

{overview}

## Design tokens

Single source of truth: the custom-property block `.{sid}` in `assets/{css_file}`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
{token_table}

**Palette:** {palette}

## Typography

{chr(10).join(font_lines)}

## Layout and composition

- Composition profile: `{layout}`{f' (entry `{sid}` in `assets/study-profiles.js`)' if sid in profiles else ' — the original six styles use the base specimen layout in `assets/specimen.css`'}.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
{f'- Style-specific container rules: ' + '; '.join(wrap_rules) if wrap_rules else '- No style-specific container override; use the base `.wrap`.'}
{f'- Style-specific grids: ' + '; '.join(grid_rules) if grid_rules else '- No style-specific grid-template rules; use the base single-column flow.'}
- Breakpoints: 520px and 850px media queries in the stylesheets; narrow layouts collapse grids to one column.

## Components

All specimens implement the same twelve component categories (shared markup in `componentHTML`, `assets/apps.js`):

{components_list}

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.{sid}` scope.
- Verify any component visually on the Design System page: `showroom/system-{sid}.html`.
{('\n' + component_guidance) if component_guidance else ''}

## States and feedback

{f'- Style-specific focus rule: ' + '; '.join(focus_rules) if focus_rules else '- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).'}
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single {scheme} colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

{f'- Style-specific transition/animation rules found: {motion_count}.' if motion_count else '- No style-specific transitions or animations.'} The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

{secs.get('Principles', style.get('philosophy', ''))}

## Visual grammar

{secs.get('Visual grammar', style.get('grammar', ''))}

## Interaction

{secs.get('Interaction', style.get('interaction', ''))}

## Do and do not

{secs.get('Do and do not', '')}

## Application translations

{translation}

The Design System page (`showroom/system-{sid}.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

{limitations}

## Implementation acceptance

{acceptance}

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
{dna_rows}

## Sources

{secs.get('Sources', '')}
"""
    if specs:
        doc = apply_specs(doc, style, specs, secs, apps or {}, profile_note)
    return doc


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('sids', nargs='*', help='style ids to regenerate (default: all)')
    parser.add_argument('--no-capture', action='store_true',
                        help='skip the rendered-spec capture and use stylesheet scraping')
    parser.add_argument('--chrome', help='Chrome/Chromium binary for the rendered capture')
    parser.add_argument('--specs-out', help='also write the raw captured specs JSON to this path')
    args = parser.parse_args()

    catalog = load_catalog()
    profiles = load_profiles()
    css = load_css()
    wanted = args.sids or [s['id'] for s in catalog['styles']]
    styles = {s['id']: s for s in catalog['styles']}
    apps = catalog['apps']
    for sid in wanted:
        specs = None
        if not args.no_capture:
            try:
                try:
                    import style_specs
                except ImportError:
                    from tools import style_specs
                chrome = style_specs.find_chrome(args.chrome)
                print(f'capturing rendered specs for {sid} with {chrome}...')
                specs = style_specs.capture(ROOT, sid, list(apps), chrome)
                if args.specs_out:
                    Path(args.specs_out).write_text(json.dumps(specs, indent=1) + '\n')
            except Exception as exc:
                print(f'warning: {sid}: rendered capture unavailable ({exc}); '
                      'falling back to stylesheet scraping', file=sys.stderr)
                specs = None
        doc = build(styles[sid], profiles, css, specs=specs, apps=apps)
        out = ROOT / 'docs/styles' / f'{sid}.md'
        out.write_text(doc)
        heads = re.findall(r'^## (.+)$', doc, re.M)
        assert heads == CHAPTERS, (sid, heads)
        print(f'wrote {out.relative_to(ROOT)} ({len(doc)} bytes, {len(heads)} chapters)')


if __name__ == '__main__':
    main()
