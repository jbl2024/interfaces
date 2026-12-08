# Braun Functionalism

**Classification:** Design tradition · Postwar industrial-design reference
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-braun.html` · `showroom/daily-braun.html` · `showroom/archive-braun.html` · `showroom/system-braun.html` (all twelve component categories on one page) · `showroom/component-braun.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/braun.css`, scoped to `body.braun`; canonical composition profile `instrument` (`assets/study-profiles.js`).

## Overview

Restrained industrial forms, labelled controls and deliberate functional grouping.

A contemporary software interpretation. A tool explains its own use. A pale chassis separates large readouts from a compact bank of dark controls.

The control surface of a tool should reveal what can be adjusted and what can only be read. Here the weather reading is separated from a compact key bank and measurement area. Quiet materials leave the operational grouping visible.

## Design tokens

The current instrument overrides live in `assets/braun.css`; the legacy defaults below remain in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#b34b12` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e3dfd4` | Page background |
| `--edge` | `#a29e91` | Borders, rules, separators |
| `--fg` | `#272b29` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f4f1e9` | Panel / raised surface |

**Palette:** `#e3dfd4`, `#272b29`, `#b34b12`, `#f4f1e9`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Barlow', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

### Supplied instrument revision (8 December 2026)

All five Braun entries load `assets/braun.css` last and uses `braunPulse()` in `assets/apps.js`. The supplied enamel housing, recessed dark energy display, humidity scale, round unit/period keys and service lamps replace its former instrument deck. Helvetica system typography follows the reference. Archive uses a ruled record register beside a dark inspection display. The Daily places edition controls and a recessed count readout beside a continuous reading surface. Design System and standalone components use numbered ruled modules, tactile keys and recessed feedback windows. The neutral navigation stays outside the instrument. All textures and service symbols come from the supplied HTML; no new external assets are loaded.

The shared twelve-reading daily and weekly arrays, rounded Fahrenheit readout, reset and comparison action contracts are retained. The weekly view is explicitly an illustrative sample, rather than the supplied seven-day series. Exact readings derive from the same array as the chart. The nearest contrast is Olivetti: compare the same Pulse unit/period task to see Braun’s separated readouts and physical key plate.

## Layout and composition

**Collection finishing pass (8 December 2026):** a single matte chassis, dark numeric windows, deliberate keys. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `instrument` (entry `braun` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.braun .wrap{max-width:1020px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.braun` scope.
- Verify any component visually on the Design System page: `showroom/system-braun.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-instrument` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

A tool explains its own use. Distinguish a read-only instrument from a movable control.

## Visual grammar

A pale chassis separates large readouts from a compact bank of dark controls.

## Interaction

Distinguish a read-only instrument from a movable control. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Separate readouts from the keys that change their interpretation. | Decorate a display with a knob that cannot be operated. |
| Distinguish a read-only instrument from a movable control. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates an instrument readout from a measurement and status bank. Archive places query keys beside a recessed results well. The Daily separates selection controls from its reading display.

The Design System page (`showroom/system-braun.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A restrained finish still needs strong focus and selected states; tactile shading is insufficient.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-braun.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 40 |
| Information density | 65 |
| Physical materiality | 90 |
| Visual expressiveness | 45 |
| Geometric abstraction | 60 |
| Chromatic richness | 25 |

## Sources

- [Vitsœ — Dieter Rams: good design](https://www.vitsoe.com/us/about/good-design)
- [Wikipedia — Dieter Rams (reference context)](https://en.wikipedia.org/wiki/Dieter_Rams)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
