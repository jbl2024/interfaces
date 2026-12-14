# De Stijl

**Classification:** Historical reference · 1917 · first issue of De Stijl
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-de-stijl.html` · `showroom/daily-de-stijl.html` · `showroom/archive-de-stijl.html` · `showroom/system-de-stijl.html` (all twelve component categories on one page) · `showroom/component-de-stijl.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.de-stijl`; canonical composition profile `planes` (`assets/study-profiles.js`).

## Overview

Orthogonal divisions, rectangular planes and primary-colour accents.

A contemporary software interpretation. Each function occupies a plane. Black orthogonal divisions separate unequal red, blue, yellow and white fields.

Orthogonal planes provide a model of adjacent, unequal territories. Weather, systems and energy occupy different fields with strong shared boundaries. The same boundary logic separates collection results from the selected record.

## Design tokens

Single source of truth: the custom-property block `.de-stijl` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#b82021` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f3eedc` | Page background |
| `--edge` | `#141414` | Borders, rules, separators |
| `--fg` | `#141414` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Work Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fffaf0` | Panel / raised surface |

**Palette:** `#f3eedc`, `#141414`, `#b82021`, `#fffaf0`

## Typography

- **Body:** `--font` = `'Work Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Archivo', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** orthogonal, unequal fields; colour defines distinct task areas. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `planes` (entry `de-stijl` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.de-stijl` scope.
- Verify any component visually on the Design System page: `showroom/system-de-stijl.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-planes` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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
