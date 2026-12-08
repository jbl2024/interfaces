# Constructivism

**Classification:** Historical reference · Early twentieth-century art reference
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-constructivism.html` · `showroom/daily-constructivism.html` · `showroom/archive-constructivism.html` · `showroom/system-constructivism.html` (all twelve component categories on one page) · `showroom/component-constructivism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.constructivism`; canonical composition profile `dispatch` (`assets/study-profiles.js`).

## Overview

Diagonal composition, bold geometric shapes and directional typography.

A contemporary software interpretation. Direction establishes priority. An offset red headline band directs the eye into a dense black news column.

A directional composition asks the reader to enter at a particular point. Here the system brief leads, while measurements sit in a secondary column. The news interpretation uses unequal headline weight rather than treating every story as equally important.

## Design tokens

Single source of truth: the custom-property block `.constructivism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ae261e` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ece0c8` | Page background |
| `--edge` | `#171719` | Borders, rules, separators |
| `--fg` | `#171719` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'PT Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Oswald', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f7ecd5` | Panel / raised surface |

**Palette:** `#ece0c8`, `#171719`, `#ae261e`, `#f7ecd5`

## Typography

- **Body:** `--font` = `'PT Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Oswald', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** an agitational headline and a disciplined register. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `dispatch` (entry `constructivism` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.constructivism .study-heading h1{text-transform:uppercase;max-width:9ch;font-weight:900}`
- Style-specific grids: `.constructivism .daily-montage-layout .article-list{grid-template-columns:1.6fr 1fr}`; `.constructivism .daily-montage-layout .article-list{grid-template-columns:minmax(0,1fr)}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.constructivism` scope.
- Verify any component visually on the Design System page: `showroom/system-constructivism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-dispatch` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Direction establishes priority. Angle the framing, never paragraphs or form fields.

## Visual grammar

An offset red headline band directs the eye into a dense black news column.

## Interaction

Angle the framing, never paragraphs or form fields. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make the reading direction and lead item unmistakable. | Rotate body text or force readers to decode diagonals. |
| Angle the framing, never paragraphs or form fields. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse leads with system conditions rather than the largest number. Archive places the inspection brief beside the query and list. The Daily favours a lead story with secondary dispatches.

The Design System page (`showroom/system-constructivism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Directional emphasis becomes noise when several elements compete to be the entry point.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-constructivism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 30 |
| Information density | 85 |
| Physical materiality | 10 |
| Visual expressiveness | 85 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [Wikipedia — Constructivism (art) (reference context)](https://en.wikipedia.org/wiki/Constructivism_(art))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
