# Instrumentation Design

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-instrumentation.html` · `showroom/daily-instrumentation.html` · `showroom/archive-instrumentation.html` · `showroom/system-instrumentation.html` (all twelve component categories on one page) · `showroom/component-instrumentation.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.instrumentation`; canonical composition profile `instrument` (`assets/study-profiles.js`).

## Overview

Calibrated readouts, operational indicators and controls grouped by function.

A contemporary software interpretation. Group controls by operation. Engraved-style labels, framed meters and separate annunciator rows organise readings.

Operational panels separate readings, settings and annunciation. This specimen uses engraved-style headings and distinct measurement wells to make that separation visible. The same task grouping carries into document search and reading.

## Design tokens

Single source of truth: the custom-property block `.instrumentation` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#efb657` | Accent: selection, primary actions, emphasis |
| `--bg` | `#393c39` | Page background |
| `--edge` | `#939984` | Borders, rules, separators |
| `--fg` | `#f2e5c4` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--surface` | `#454b43` | Panel / raised surface |

**Palette:** `#393c39`, `#f2e5c4`, `#efb657`, `#454b43`

## Typography

- **Body:** `--font` = `'Barlow Condensed', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** a meter rack, engraved legends and annunciator windows. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `instrument` (entry `instrumentation` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.instrumentation .wrap{border:10px ridge #858d7e;margin:12px auto;max-width:calc(100% - 24px)}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.instrumentation` scope.
- Verify any component visually on the Design System page: `showroom/system-instrumentation.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-instrument` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Group controls by operation. Every warning includes text and every state can be reset.

## Visual grammar

Engraved-style labels, framed meters and separate annunciator rows organise readings.

## Interaction

Every warning includes text and every state can be reset. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Group controls according to the operation they affect. | Create a warning lamp with no corresponding textual state. |
| Every warning includes text and every state can be reset. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse uses an original SVG thermometer with a fixed Celsius scale and a selected-unit numerical window. The pointer describes the same fixed 12°C sample in both unit states; a visible note identifies the scale. Cream meter paper, a metal rim and a separate annunciator bank distinguish it from Braun’s purely numeric appliance.

Pulse separates an instrument readout from a measurement and status bank. Archive places query keys beside a recessed results well. The Daily separates selection controls from its reading display.

The Design System page (`showroom/system-instrumentation.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Instrument density is useful only while labels remain large enough to scan.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-instrumentation.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 35 |
| Information density | 65 |
| Physical materiality | 85 |
| Visual expressiveness | 40 |
| Geometric abstraction | 55 |
| Chromatic richness | 20 |

## Sources

- [NASA — Computers in Spaceflight, the Apollo display and keyboard](https://www.nasa.gov/wp-content/uploads/static/history/computers/Ch2-7.html)
- [Wikipedia — Control panel (engineering) (reference context)](https://en.wikipedia.org/wiki/Control_panel_(engineering))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
