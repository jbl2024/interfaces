# Amiga Workbench

**Classification:** Interface paradigm · Workbench 1.x colour-interface reference
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-amiga.html` · `showroom/daily-amiga.html` · `showroom/archive-amiga.html` · `showroom/system-amiga.html` (all twelve component categories on one page) · `showroom/component-amiga.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.amiga`; canonical composition profile `workbench` (`assets/study-profiles.js`).

## Overview

High-contrast desktop surfaces, compact windows and distinctive bitmap graphics.

An early Amiga Workbench interpretation: a blue desktop, white drawer windows and orange selection. Task groups behave as drawers rather than a generic workstation grid.

Workbench 1.x used a blue-and-orange colour scheme. This interpretation makes its drawer metaphor explicit: shared commands sit above separate status, measurement and record drawers. Modern labels and keyboard activation replace historical pixel sizing and mouse-only assumptions.

## Design tokens

Single source of truth: the custom-property block `.amiga` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#a24c04` | Accent: selection, primary actions, emphasis |
| `--bg` | `#2455a3` | Page background |
| `--edge` | `#111111` | Borders, rules, separators |
| `--fg` | `#111111` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Pixelify Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f0eee2` | Panel / raised surface |

**Palette:** `#2455a3`, `#111111`, `#a24c04`, `#ffffff`

## Typography

- **Body:** `--font` = `'Pixelify Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** orange selection belongs inside white drawers. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `workbench` (entry `amiga` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Style-specific grids: `.amiga .workbench-files .collection-section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}`; `.amiga .workbench-edition .article-list{display:grid;grid-template-columns:1.3fr 1fr;gap:24px}`
- Finishing breakpoints: 1050px, 800px and 650px in `assets/refinements.css`; reference modules reflow to two columns and then one. Original application breakpoints remain in the base stylesheets. Narrow layouts preserve native controls and complete text.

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

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-workbench` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Pulse gives status its own drawer above separate weather and energy drawers. Archive places a collection drawer beside a record-information drawer. The Daily presents its edition as a field of labelled story objects inside a reading drawer.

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
