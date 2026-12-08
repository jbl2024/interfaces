#!/usr/bin/env python3
"""Regenerate docs/styles/<id>.md as full implementation guides (development tooling).

Standard library only. Every style guide follows the same chapter pattern so an
AI coding agent or a human can pick up any file and find the same sections in
the same order. Prose chapters (principles, grammar, interaction, do/don't,
translation, limitations, sources) are preserved from the existing guide;
technical chapters (tokens, typography, layout, components, states, colour
variants, motion, accessibility) are derived from the real assets:

- design tokens: the `.<id>{--…}` custom-property block in
  assets/specimen.css / assets/studies.css / assets/retro.css
- typography: the `fonts` field of assets/catalog.js + docs/fonts.md
- layout: the composition profile in assets/study-profiles.js plus any
  per-style `.wrap` / grid rules found in the stylesheets

Usage:
    python3 tools/build_style_docs.py            # regenerate all 83 guides
    python3 tools/build_style_docs.py swiss retro
"""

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


def build(style, profiles, css):
    sid = style['id']
    name = style['name']
    old_md_path = ROOT / 'docs/styles' / f'{sid}.md'
    _, secs = parse_sections(old_md_path.read_text()) if old_md_path.is_file() else ('', {})

    css_file, tokens_raw = token_block(css, sid)
    tokens = dict(re.findall(r'(--[\w-]+)\s*:\s*([^;]+);?', tokens_raw))

    fonts = style.get('fonts', {})
    profile = profiles.get(sid, {})
    layout = profile.get('layout', 'base specimen layout')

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

{secs.get('Translation', style.get('translation', ''))}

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
    return doc


def main():
    catalog = load_catalog()
    profiles = load_profiles()
    css = load_css()
    wanted = sys.argv[1:] or [s['id'] for s in catalog['styles']]
    styles = {s['id']: s for s in catalog['styles']}
    for sid in wanted:
        doc = build(styles[sid], profiles, css)
        out = ROOT / 'docs/styles' / f'{sid}.md'
        out.write_text(doc)
        heads = re.findall(r'^## (.+)$', doc, re.M)
        assert heads == CHAPTERS, (sid, heads)
        print(f'wrote {out.relative_to(ROOT)} ({len(doc)} bytes, {len(heads)} chapters)')


if __name__ == '__main__':
    main()
