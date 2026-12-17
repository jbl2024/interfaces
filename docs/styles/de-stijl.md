# De Stijl

**Classification:** Historical reference · 1917 · De Stijl journal founded
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-de-stijl.html` · `showroom/daily-de-stijl.html` · `showroom/archive-de-stijl.html` · `showroom/system-de-stijl.html` (all twelve component categories on one page) · `showroom/component-de-stijl.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/de-stijl.css`, scoped to `body.de-stijl`; canonical composition profile `planes` (`assets/study-profiles.js`).

## Overview

Orthogonal divisions, rectangular planes and primary-colour accents.

A contemporary software interpretation. Each function occupies a plane. Black orthogonal divisions separate unequal red, blue, yellow and white fields.

Orthogonal planes provide a model of adjacent, unequal territories. Weather, systems and energy occupy different fields with strong shared boundaries. The same boundary logic separates collection results from the selected record.

## Design tokens

The palette combines the shared De Stijl tokens in `assets/studies.css` with the blue and yellow planes in `assets/de-stijl.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#c52324` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f8f7f2` | Page background |
| `--edge` | `#151515` | Borders, rules, separators |
| `--fg` | `#151515` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Helvetica Neue', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Helvetica Neue', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fffefa` | Panel / raised surface |
| `--blue` | `#174a9e` | Chart, weather symbol and index |
| `--yellow` | `#f2cc25` | Notice, lead story and record |

**Palette:** `#f8f7f2`, `#151515`, `#c52324`, `#fffefa`

## Typography

- **Body:** `--font` = `'Helvetica Neue', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Helvetica Neue', Arial, Helvetica, sans-serif`
The body uses 16px type with a line height of 1.45. Helvetica Neue falls back to Arial or Helvetica on the device.

## Layout and composition

The dedicated renderer and stylesheet live in `src/styles/de-stijl/`. A red date block occupies one quarter of the masthead. The frame measures up to 1180px across. Its black divisions narrow from 7px to 5px at 850px, where the main columns stack.

Pulse gives weather and services five parts of the grid and energy seven. A blue rain symbol sits above the humidity reading. The yellow notice can be collapsed independently of service status. Both chart ranges use the shared twelve intervals. A square marks the peak above its red bar.

The Daily sets its lead story on a yellow plane beside shorter stories. Archive reverses the Pulse proportions to give more space to the list. Selecting a record fills the yellow reading pane. The Design System links to twelve numbered examples from a blue index. Its three columns become two at 950px and one at 680px.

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

- Per-component styling lives in `assets/de-stijl.css` under the `.de-stijl` scope.
- Verify any component visually on the Design System page: `showroom/system-de-stijl.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-planes` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/de-stijl.css`; application composition is in `assets/apps.js`.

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

Each function occupies a plane. Preserve a logical reading order when planes stack on mobile.

## Visual grammar

Black orthogonal divisions separate unequal red, blue, yellow and white fields.

## Interaction

Preserve a logical reading order when planes stack on mobile. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Let shared edges explain which information belongs together. | Put an arbitrary coloured rectangle around every control. |
| Preserve a logical reading order when planes stack on mobile. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse assigns readings to unequal orthogonal regions. Archive gives results and the inspected record different planes. The Daily keeps its lead story spatially distinct from the remaining stories.

The Design System page (`showroom/system-de-stijl.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Heavy divisions need more space than ordinary rules and can dominate a small screen.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-de-stijl.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 20 |
| Information density | 55 |
| Physical materiality | 5 |
| Visual expressiveness | 80 |
| Geometric abstraction | 100 |
| Chromatic richness | 65 |

## Sources

- [MoMA — De Stijl](https://www.moma.org/collection/terms/de-stijl)
- [Rijksmuseum — catalogue record for the journal facsimile](https://www.rijksmuseum.nl/en/collection/publication/De-Stijl-maandblad-voor-de-beeldende-vakken--2ea5e522fbefd7dc4dd15323624d25b0)
- [Wikipedia — De Stijl (reference context)](https://en.wikipedia.org/wiki/De_Stijl)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
