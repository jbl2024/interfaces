# Bento UI

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-bento.html` · `showroom/daily-bento.html` · `showroom/archive-bento.html` · `showroom/system-bento.html` (all twelve component categories on one page) · `showroom/component-bento.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.bento`; canonical composition profile `modules` (`assets/study-profiles.js`).

## Overview

Unequal rectangular modules arranged within a shared grid.

A contemporary software interpretation. Unequal modules share a finite field. A compact matrix assigns more area to the current reading than to secondary controls.

A finite modular field can assign different amounts of space to different tasks. Weather receives a broad module while status occupies a tall supporting bay. The matrix is an allocation of attention, not a rule that every item needs a card.

## Design tokens

Single source of truth: the custom-property block `.bento` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#205d56` | Accent: selection, primary actions, emphasis |
| `--bg` | `#dfe5df` | Page background |
| `--edge` | `#99afa6` | Borders, rules, separators |
| `--fg` | `#263d3d` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Manrope', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'DM Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f5f8ee` | Panel / raised surface |

**Palette:** `#dfe5df`, `#263d3d`, `#205d56`, `#f5f8ee`

## Typography

- **Body:** `--font` = `'Manrope', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'DM Sans', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** variable cells reflect task weight instead of repeating equal cards. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `modules` (entry `bento` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Style-specific grids: `.bento .module-layout{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}`; `.bento .module-layout{grid-template-columns:minmax(0,1fr)}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.bento` scope.
- Verify any component visually on the Design System page: `showroom/system-bento.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-modules` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Unequal modules share a finite field. Reflow modules in reading order instead of shrinking the desktop mosaic.

## Visual grammar

A compact matrix assigns more area to the current reading than to secondary controls.

## Interaction

Reflow modules in reading order instead of shrinking the desktop mosaic. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Allocate module area according to information priority. | Preserve a desktop mosaic by shrinking everything on mobile. |
| Reflow modules in reading order instead of shrinking the desktop mosaic. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse gives weather more area than the energy and status modules. Archive divides its collection field from inspection. The Daily gives the lead story a larger module than secondary stories.

The Design System page (`showroom/system-bento.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The grid becomes a conventional dashboard if every module receives equal weight.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-bento.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 10 |
| Information density | 65 |
| Physical materiality | 5 |
| Visual expressiveness | 50 |
| Geometric abstraction | 90 |
| Chromatic richness | 40 |

## Sources

- [MDN — Basic concepts of grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts)
- [Wikipedia — Information design (reference context)](https://en.wikipedia.org/wiki/Information_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
