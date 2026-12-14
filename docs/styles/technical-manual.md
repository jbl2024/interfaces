# Technical Manual

**Classification:** Design tradition · Technical publishing tradition
**Family:** Publishing · **Collections:** The Printed Interface, Systems of Order
**Specimens:** `showroom/pulse-technical-manual.html` · `showroom/daily-technical-manual.html` · `showroom/archive-technical-manual.html` · `showroom/system-technical-manual.html` (all twelve component categories on one page) · `showroom/component-technical-manual.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.technical-manual`; canonical composition profile `manual` (`assets/study-profiles.js`).

## Overview

Numbered procedures, functional diagrams, labels and structured reference information.

A contemporary software interpretation. Find the procedure, then the detail. Numbered sections, a contents rail and cross-reference rules organise every operation.

A manual makes information findable by assigning stable places to procedures and reference details. Here contents links lead through numbered readings, queries and records. The organisation is procedural; it does not invent engineering specifications or extra confirmation steps.

## Design tokens

Single source of truth: the custom-property block `.technical-manual` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#1e4b69` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f8f7ed` | Page background |
| `--edge` | `#9baab0` | Borders, rules, separators |
| `--fg` | `#26343c` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#f8f7ed`, `#26343c`, `#1e4b69`, `#ffffff`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** numbered procedures and a persistent reference rail. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `manual` (entry `technical-manual` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.technical-manual` scope.
- Verify any component visually on the Design System page: `showroom/system-technical-manual.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-manual` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Find the procedure, then the detail. Instructions describe real controls; no procedural theatre or fabricated specifications.

## Visual grammar

Numbered sections, a contents rail and cross-reference rules organise every operation.

## Interaction

Instructions describe real controls; no procedural theatre or fabricated specifications. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Number sections and link the contents to actual destinations. | Add procedural steps that perform no useful action. |
| Instructions describe real controls; no procedural theatre or fabricated specifications. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a numbered reference document with a linked contents rail. Archive proceeds from query to index to record. The Daily places a contents-and-controls margin beside the text.

The Design System page (`showroom/system-technical-manual.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Numbering helps only when the sequence and labels stay consistent across screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-technical-manual.html`) render and reset without errors.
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
| Physical materiality | 20 |
| Visual expressiveness | 25 |
| Geometric abstraction | 55 |
| Chromatic richness | 10 |

## Sources

- [Google developer documentation style guide — Procedures](https://developers.google.com/style/procedures)
- [Wikipedia — Technical writing (reference context)](https://en.wikipedia.org/wiki/Technical_writing)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
