# Scientific Publishing

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-scientific-publishing.html` · `showroom/daily-scientific-publishing.html` · `showroom/archive-scientific-publishing.html` · `showroom/system-scientific-publishing.html` (all twelve component categories on one page) · `showroom/component-scientific-publishing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.scientific-publishing`; canonical composition profile `laboratory` (`assets/study-profiles.js`).

## Overview

Structured figures, captions, units, observations and research-oriented typography.

A contemporary software interpretation. Separate observations from interpretation. Labelled figures, units and a narrow annotation rail create an evidence-oriented page.

Scientific presentation separates observations, figures and interpretation. Here a measurement figure sits beside explanatory context and the reading page keeps clear section labels. The fixtures are demonstrations rather than evidence for a research finding.

## Design tokens

Single source of truth: the custom-property block `.scientific-publishing` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#245675` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f8f9f2` | Page background |
| `--edge` | `#a5b1b8` | Borders, rules, separators |
| `--fg` | `#243542` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'STIX Two Text', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#f8f9f2`, `#243542`, `#245675`, `#ffffff`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'STIX Two Text', Georgia, 'Times New Roman', serif`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

- Composition profile: `laboratory` (entry `scientific-publishing` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- No style-specific grid-template rules; use the base single-column flow.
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.scientific-publishing` scope.
- Verify any component visually on the Design System page: `showroom/system-scientific-publishing.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-laboratory` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Separate observations from interpretation. The fixture is a demonstration, not experimental evidence or a scientific finding.

## Visual grammar

Labelled figures, units and a narrow annotation rail create an evidence-oriented page.

## Interaction

The fixture is a demonstration, not experimental evidence or a scientific finding. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Label figures and distinguish supplied observations from interpretation. | Turn a fictional fixture into a scientific conclusion. |
| The fixture is a demonstration, not experimental evidence or a scientific finding. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse treats energy as a labelled figure with observations beside it. Archive uses a collection register and inspection column. The Daily separates edition context from the reading column.

The Design System page (`showroom/system-scientific-publishing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Precision of presentation must not imply precision or validity of the underlying sample.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-scientific-publishing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 5 |
| Information density | 85 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [Wikipedia — Scientific literature (reference context)](https://en.wikipedia.org/wiki/Scientific_literature)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
