# Cassette Futurism

**Classification:** Speculative interpretation · 1970s–1980s · cassette-era hardware references
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-cassette.html` · `showroom/daily-cassette.html` · `showroom/archive-cassette.html` · `showroom/system-cassette.html` (all twelve component categories on one page) · `showroom/component-cassette.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.cassette`; canonical composition profile `workbench` (`assets/study-profiles.js`).

## Overview

Modular hardware, recessed displays and controls inspired by late analogue electronics.

A contemporary software interpretation. A future built from replaceable modules. A charcoal equipment case surrounds pale-green text displays and labelled amber keys.

Bulky modular hardware suggests replaceable displays, control banks and clearly bounded equipment. This interpretation separates status and energy from the weather controls. The future it proposes is deliberately compartmentalised, without simulated scanlines or hardware failure.

## Design tokens

Single source of truth: the custom-property block `.cassette` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ecb363` | Accent: selection, primary actions, emphasis |
| `--bg` | `#30342f` | Page background |
| `--edge` | `#788467` | Borders, rules, separators |
| `--fg` | `#d4e4b7` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'Rajdhani', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--surface` | `#151f19` | Panel / raised surface |

**Palette:** `#30342f`, `#d4e4b7`, `#ecb363`, `#151f19`

## Typography

- **Body:** `--font` = `'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace`
- **Display/headings:** `--font-display` = `'Rajdhani', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** replaceable screen modules in a charcoal equipment case. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `workbench` (entry `cassette` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `/* Futures, each an interpretation rather than a simulated fictional product. */
.cassette .wrap{border:12px solid #5b6156;box-shadow:inset 0 0 0 3px #111c14;margin:12px auto;max-width:calc(100% - 24px)}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.cassette` scope.
- Verify any component visually on the Design System page: `showroom/system-cassette.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-console` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

A future built from replaceable modules. Do not add scanlines, blinking text or simulated telemetry.

## Visual grammar

A charcoal equipment case surrounds pale-green text displays and labelled amber keys.

## Interaction

Do not add scanlines, blinking text or simulated telemetry. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Separate the screen compartment from the control bank. | Add flicker, boot sequences or fabricated telemetry. |
| Do not add scanlines, blinking text or simulated telemetry. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates a status-and-energy screen from the weather control bank. Archive uses separate query, result and record compartments. The Daily keeps selectors outside the reading screen.

The Design System page (`showroom/system-cassette.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A heavy enclosure uses space quickly; its borders should shrink before its text does.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-cassette.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 55 |
| Information density | 70 |
| Physical materiality | 80 |
| Visual expressiveness | 55 |
| Geometric abstraction | 70 |
| Chromatic richness | 35 |

## Sources

- [CARI — Cassette Futurism](https://cari.institute/aesthetics/cassette-futurism)
- [Wikipedia — Retrofuturism (broader context)](https://en.wikipedia.org/wiki/Retrofuturism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
