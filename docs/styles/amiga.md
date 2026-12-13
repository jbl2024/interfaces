# Amiga Workbench

**Classification:** Interface paradigm · Workbench 1.x colour-interface reference
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-amiga.html` · `showroom/daily-amiga.html` · `showroom/archive-amiga.html` · `showroom/system-amiga.html` (all twelve component categories on one page) · `showroom/component-amiga.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.amiga`; canonical composition profile `workbench` (`assets/study-profiles.js`).

## Overview

Blue Workbench desktop with striped window titlebars, gadgets and desktop icons.

An Amiga Workbench 1.3 interpretation: a blue desktop with a screen bar and gadgets, white-striped window titlebars, desktop icons on the right and orange selection. Task groups behave as Workbench windows rather than a generic workstation grid.

## Design tokens

Single source of truth: the custom-property block `.amiga` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ff8800` | Accent: selection, primary actions, emphasis |
| `--bg` | `#0055aa` | Page background |
| `--edge` | `#ffffff` | Borders, rules, separators |
| `--fg` | `#ffffff` | Primary text and foreground |
| `--focus` | `#ff8800` | Keyboard focus ring colour |
| `--font` | `'Courier New',monospace` | Body font stack |
| `--font-display` | `'Courier New',monospace` | Display / heading font stack |
| `--font-mono` | `'Courier New',monospace` | Monospace stack |
| `--on-accent` | `#000000` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#2455a3`, `#111111`, `#a24c04`, `#ffffff`

## Typography

- **Body:** `--font` = `'Courier New',monospace`
- **Display/headings:** `--font-display` = `'Courier New',monospace`
- **Monospace:** `'Courier New',monospace`
- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

- Composition profile: `workbench` (entry `amiga` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Style-specific grids: `.amiga .workbench-files .collection-section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}`; `.amiga .workbench-edition .article-list{display:grid;grid-template-columns:1.3fr 1fr;gap:24px}`
- Breakpoints: 520px and 850px media queries in the stylesheets; narrow layouts collapse grids to one column.

## Components

All specimens implement the same twelve component categories (shared markup in `componentHTML`, `assets/apps.js`):

- **Actions** (`button`)
- **Form validation** (`input`)
- **Selection** (`select`)
- **Binary state** (`toggle`)
- **Navigation** (`navigation`)
- **Data table** (`table`)
- **Notification** (`alert`)
- **Modal dialog** (`dialog`)
- **Progress** (`progress`)
- **Status indicators** (`badge`)
- **Disclosure** (`accordion`)
- **Search** (`search`)

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.amiga` scope.
- Verify any component visually on the Design System page: `showroom/system-amiga.html`.


## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Contrasting work areas remain separate. Drawer boundaries explain task ownership, while orange selection distinguishes the control being used.

## Visual grammar

Use blue surroundings, white outlined drawers, compact white title strips and orange selected controls. Separate the drawer interior from the desktop, and keep black text on the white work surface.

## Interaction

Drawer names are headings; section commands lead to actual content. Titles open records with a single activation, keyboard focus stays visible, and the complete fixtures remain resettable. No decorative disk gauges, memory counters or inactive window gadgets are shown.

## Do and do not

| Do | Do not |
|---|---|
| Make selected controls distinct from the surrounding workspace. | Simulate disk activity or memory figures as decoration. |
| Use distinct selection states without inventing disk or memory activity. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse shows status and weather windows beside an active energy window with a bar chart and readings table. Archive places a find window and record inspector beside the collection window. The Daily pairs a reading-list window with the edition window. The Design System lays out the twelve component studies as Workbench windows.

The Design System page (`showroom/system-amiga.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A small palette has to support focus, selection and warning without merging their meanings.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-amiga.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 30 |
| Information density | 95 |
| Physical materiality | 45 |
| Visual expressiveness | 40 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [Wikipedia — Workbench (AmigaOS), Workbench 1.x](https://en.wikipedia.org/wiki/Workbench_(AmigaOS)#Workbench_1.x)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
