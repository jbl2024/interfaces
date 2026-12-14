# Flat Design

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-flat.html` · `showroom/daily-flat.html` · `showroom/archive-flat.html` · `showroom/system-flat.html` (all twelve component categories on one page) · `showroom/component-flat.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.flat`; canonical composition profile `modules` (`assets/study-profiles.js`).

## Overview

Solid colours, simplified shapes and minimal representation of physical depth.

A contemporary software interpretation. Shape replaces simulated material. Solid colour fields and flat controls establish hierarchy without relief or texture.

Abstraction can distinguish tasks without simulating physical material. Solid fields and clear boundaries do the work here that bevels and texture do elsewhere. Labels and selected states remain explicit even when depth is absent.

## Design tokens

Single source of truth: the custom-property block `.flat` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#006573` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ecf1ed` | Page background |
| `--edge` | `#a3b8bd` | Borders, rules, separators |
| `--fg` | `#203d46` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Lato', Arial, Helvetica, sans-serif` | Body font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#ecf1ed`, `#203d46`, `#006573`, `#ffffff`

## Typography

- **Body:** `--font` = `'Lato', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** broad solid task planes and crisp typography without relief. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `modules` (entry `flat` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.flat` scope.
- Verify any component visually on the Design System page: `showroom/system-flat.html`.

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

Shape replaces simulated material. Visible borders and text must still distinguish controls from labels.

## Visual grammar

Solid colour fields and flat controls establish hierarchy without relief or texture.

## Interaction

Visible borders and text must still distinguish controls from labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use shape and contrast to distinguish controls from readings. | Remove every boundary and expect users to infer interactivity. |
| Visible borders and text must still distinguish controls from labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse gives weather more area than the energy and status modules. Archive divides its collection field from inspection. The Daily gives the lead story a larger module than secondary stories.

The Design System page (`showroom/system-flat.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Flat surfaces need deliberate hierarchy to avoid making labels and controls look alike.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-flat.html`) render and reset without errors.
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

- [Nielsen Norman Group — Flat UI Elements Attract Less Attention and Cause Uncertainty](https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/)
- [Wikipedia — Flat design (reference context)](https://en.wikipedia.org/wiki/Flat_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
