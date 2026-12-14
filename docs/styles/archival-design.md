# Archival Design

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-archival-design.html` · `showroom/daily-archival-design.html` · `showroom/archive-archival-design.html` · `showroom/system-archival-design.html` (all twelve component categories on one page) · `showroom/component-archival-design.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.archival-design`; canonical composition profile `register` (`assets/study-profiles.js`).

## Overview

Catalogue records, index numbers, provenance and documentary annotations.

A contemporary software interpretation. Keep the record and its context together. Accession-like fixture identifiers, cream slips and a separate inspection column reveal context.

A record gains usefulness from the context supplied alongside it. Here fixture identifiers, cream slips and a separate inspection column keep supplied metadata close to each title. No accession history or institutional stamp is invented.

## Design tokens

Single source of truth: the custom-property block `.archival-design` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#744535` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e3d8bf` | Page background |
| `--edge` | `#b4a07c` | Borders, rules, separators |
| `--fg` | `#3a3025` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Libre Baskerville', Georgia, 'Times New Roman', serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fbf3dc` | Panel / raised surface |

**Palette:** `#e3d8bf`, `#3a3025`, `#744535`, `#fbf3dc`

## Typography

- **Body:** `--font` = `'Libre Baskerville', Georgia, 'Times New Roman', serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** accession marks and cream slips, separated from inspection. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `register` (entry `archival-design` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.archival-design` scope.
- Verify any component visually on the Design System page: `showroom/system-archival-design.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-register` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Keep the record and its context together. Do not invent provenance, acquisition dates or institutional stamps.

## Visual grammar

Accession-like fixture identifiers, cream slips and a separate inspection column reveal context.

## Interaction

Do not invent provenance, acquisition dates or institutional stamps. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep supplied identifiers and metadata beside the selected record. | Invent acquisition dates, provenance chains or official stamps. |
| Do not invent provenance, acquisition dates or institutional stamps. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates a status register from two reading columns. Archive maintains a list beside a selected record slip. The Daily separates edition information from story text.

The Design System page (`showroom/system-archival-design.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Paper styling can imply authority; the fictional nature of the collection must remain visible.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-archival-design.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 10 |
| Information density | 85 |
| Physical materiality | 35 |
| Visual expressiveness | 25 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Sources

- [Library of Congress — Navigating Finding Aids](https://guides.loc.gov/finding-aids/navigating)
- [Wikipedia — Archival science (reference context)](https://en.wikipedia.org/wiki/Archival_science)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
