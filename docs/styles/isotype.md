# Infographic Modernism / ISOTYPE

**Classification:** Design tradition · 1925 · Marie Reidemeister joins the Vienna museum
**Family:** Publishing · **Collections:** The Printed Interface, Systems of Order
**Specimens:** `showroom/pulse-isotype.html` · `showroom/daily-isotype.html` · `showroom/archive-isotype.html` · `showroom/system-isotype.html` (all twelve component categories on one page) · `showroom/component-isotype.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/isotype.css`, scoped to `body.isotype`; canonical composition profile `modules` (`assets/study-profiles.js`).

## Overview

Pictograms, repeated visual units and systematic presentation of quantities.

A contemporary software interpretation. Repeated units make comparison possible. Numbered rows and unit-labelled blocks replace decorative data pictures.

Systematic visual comparison requires a stable unit. This interpretation pairs exact readings with repeated, consistently scaled forms and numbered routes. It borrows the discipline of explanation rather than reproducing historical pictograms or implying a new dataset.

## Design tokens

Single source of truth: the final `body.isotype` blocks in `assets/isotype.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#a63828` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e2dac7` | Page background |
| `--edge` | `#a69e87` | Borders, rules, separators |
| `--fg` | `#282b26` | Primary text and foreground |
| `--focus` | `#365b77` | Keyboard focus ring colour |
| `--font` | `'Trebuchet MS', Arial, sans-serif` | Body font stack |
| `--font-display` | `Futura, 'Century Gothic', 'Trebuchet MS', Arial, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f3ecd9` | Panel / raised surface |
| `--green` | `#31695b` | Pictorial quantities |
| `--blue` | `#365b77` | Weather categories |
| `--paper` | `#f3ecd9` | Printed plate |

**Palette:** `#e2dac7`, `#282b26`, `#a63828`, `#31695b`

## Typography

- **Body:** `--font` = `'Trebuchet MS', Arial, sans-serif`
- **Display/headings:** `--font-display` = `Futura, 'Century Gothic', 'Trebuchet MS', Arial, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- The supplied system stacks are used without font preloads or network font requests. Futura is a local font preference, not a claim of historical typeface fidelity.

## Layout and composition

**Supplied-plate revision (8 December 2026):** `assets/isotype.css` is the final layer after `assets/refinements.css`. It replaces boxed modules with a continuous statistical plate, quantity legends and ruled reading registers. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `modules` (entry `isotype` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Final frame: `body.quality.isotype .wrap` is a paper plate with 1220px maximum width, 32px/44px padding and a 22px outer margin. At 900px it becomes full width; at 680px it uses 18px/19px padding.
- Pulse uses the supplied asymmetric weather/energy plate and two-column service row, collapsing at 680px. Archive uses query, register and inspector columns, with the inspector below the register at 1000px and all columns stacked at 680px. Daily uses a query/tally rail and reading column. The control register uses two columns on wide screens and a single sequence below 1000px.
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.isotype` scope.
- Verify any component visually on the Design System page: `showroom/system-isotype.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The legacy composition profile does not prescribe these dedicated renderers. `isotypePulse`, `isotypeArchive`, `isotypeDaily`, `isotypeSystem` and `isotypeComponent` own the final presentation, while the shared action engine retains domain state and comparison messaging.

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

Repeated units make comparison possible. Equal shapes represent equal values; never substitute pictograms for exact readings.

## Visual grammar

Numbered rows and unit-labelled blocks replace decorative data pictures.

## Interaction

Equal shapes represent equal values; never substitute pictograms for exact readings. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use equal visual units for equal quantities. | Change symbol size or meaning between comparable readings. |
| Equal shapes represent equal values; never substitute pictograms for exact readings. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a pictorial statistics plate: equal-sized plugs encode grouped canonical energy readings, drops show humidity and clocks show the travel delay. Archive and The Daily pair filtered records and stories with exact category tallies. The Design System uses a numbered control register and a pictorial completion scale with an explicit unit.

The Design System page (`showroom/system-isotype.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A pictorial system is misleading when the reader cannot recover the exact value and unit.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-isotype.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 15 |
| Information density | 80 |
| Physical materiality | 10 |
| Visual expressiveness | 50 |
| Geometric abstraction | 75 |
| Chromatic richness | 45 |

## Sources

- [University of Reading — Marie Neurath Collection](https://collections.reading.ac.uk/special-collections/collections/marie-neurath-collection/)
- [University of Reading — Gerd Arntz](https://collections.reading.ac.uk/art-collections/collections/arntz-gerd/)
- [Wikipedia — Isotype (picture language) (reference context)](https://en.wikipedia.org/wiki/Isotype_(picture_language))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.

### Supplied implementation revision — 8 December 2026

`assets/isotype.css` is the final scoped layer. Original plug, drop, clock, service and rain silhouettes and the grain texture come from the supplied `isotype-pulse.html`; document and completion-block silhouettes are original additions. No historical pictogram assets are reproduced. Attached reference links and historical claims were not imported.

Pulse keeps the shared twelve readings in both modes. Integer thousandths of kWh preserve their values; three consecutive readings form each of four chart rows. Today groups six hours per row with one plug worth 0.1 kWh. The weekly sample groups illustrative intervals with one plug worth 0.2 kWh; it does not substitute the supplied seven-day series. Exact raw values remain in a native disclosure and reset closes it. Clipped fractions use the supplied horizontal silhouette-width convention, not a claim of exact filled-area equivalence.

Archive and Daily tallies use one document symbol per visible result and update with search, category and saved-only filters. Symbols are hidden from assistive technology where adjacent text supplies the count. The progress control uses ten fixed block positions, each worth ten percentage points, alongside the exact percentage and native progress element. Service icons identify categories rather than quantities.

Nearest contrast: Scientific Rationalism. Compare a week sample, filter the archive to Technology, then adjust progress: Isotype adds explicit pictorial units and legends while Scientific Rationalism organises the same tasks as a measurement reference. This relationship is an editorial comparison.
