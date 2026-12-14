# Paper Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-paper-computing.html` · `showroom/daily-paper-computing.html` · `showroom/archive-paper-computing.html` · `showroom/system-paper-computing.html` (all twelve component categories on one page) · `showroom/component-paper-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.paper-computing`; canonical composition profile `documents` (`assets/study-profiles.js`).

## Overview

Original study organised around document-like surfaces and print-derived navigation.

An original Interfaces study. Software as a collection of documents. Paper-like sheets and a narrow shared command rail distinguish files from controls.

Paper Computing asks what happens when documents remain the primary objects of software. Shared commands sit outside a field of selectable sheets. The metaphor organises work without importing paper's arbitrary limits on size or movement.

## Design tokens

Single source of truth: the custom-property block `.paper-computing` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#69563d` | Accent: selection, primary actions, emphasis |
| `--bg` | `#d7d0bc` | Page background |
| `--edge` | `#9d947d` | Borders, rules, separators |
| `--fg` | `#3a382e` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Literata', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fff8e7` | Panel / raised surface |

**Palette:** `#d7d0bc`, `#3a382e`, `#69563d`, `#fff8e7`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Literata', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** command rail and sheets with visible edges. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `documents` (entry `paper-computing` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Composition and reference-module geometry are refined in the style’s named block in `assets/refinements.css`; keep its task hierarchy when extending it.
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.paper-computing` scope.
- Verify any component visually on the Design System page: `showroom/system-paper-computing.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-documents` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Software as a collection of documents. Do not force dragging, paper page sizes or other physical limitations.

## Visual grammar

Paper-like sheets and a narrow shared command rail distinguish files from controls.

## Interaction

Do not force dragging, paper page sizes or other physical limitations. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep common commands separate from the document field. | Require dragging or fake page sizes to work with records. |
| Do not force dragging, paper page sizes or other physical limitations. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse becomes a set of labelled sheets with shared contents. Archive separates selectable documents from a reading pane. The Daily treats the edition as a collection of document objects.

The Design System page (`showroom/system-paper-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A sheet metaphor can become cumbersome if every piece of metadata becomes another document.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-paper-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 20 |
| Information density | 60 |
| Physical materiality | 60 |
| Visual expressiveness | 35 |
| Geometric abstraction | 75 |
| Chromatic richness | 5 |

## Sources

- [Microsoft Research — Abigail Sellen and Richard Harper, The Myth of the Paperless Office](https://www.microsoft.com/en-us/research/publication/myth-paperless-office/)
- [Kenton O’Hara and Abigail Sellen — A comparison of reading on-line and paper documents, CHI 1997](https://www.microsoft.com/en-us/research/publication/a-comparison-of-reading-on-line-and-paper-documents/)
- [Wikipedia — Book design (reference context)](https://en.wikipedia.org/wiki/Book_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
