# Ulm School / Systematic Design

**Classification:** Historical reference · 1953–1968 school reference
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-ulm.html` · `showroom/daily-ulm.html` · `showroom/archive-ulm.html` · `showroom/system-ulm.html` (all twelve component categories on one page) · `showroom/component-ulm.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.ulm`; canonical composition profile `wayfinding` (`assets/study-profiles.js`).

## Overview

Modular systems, pictograms, functional colour coding and rational layouts.

A contemporary software interpretation. Find the route through the system. Numbered routes, aligned values and consistent blue information bands organise tasks.

A systematic interface depends on repeatable relationships rather than repeated boxes. Numbered routes and consistent bands connect categories to their contents. This translation uses the logic of wayfinding without copying historical pictograms.

## Design tokens

Single source of truth: the custom-property block `.ulm` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#146a91` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f5f5ef` | Page background |
| `--edge` | `#c8ccc4` | Borders, rules, separators |
| `--fg` | `#20282b` | Primary text and foreground |
| `--focus` | `#d66a28` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--sign2` | `#d66a28` | Style-specific token |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#f5f5ef`, `#20282b`, `#146a91`, `#d66a28`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Barlow', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** visible information routes, no decorative controls. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `wayfinding` (entry `ulm` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.ulm` scope.
- Verify any component visually on the Design System page: `showroom/system-ulm.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-wayfinding` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Find the route through the system. Use numbers and words alongside semantic colour coding.

## Visual grammar

Numbered routes, aligned values and consistent blue information bands organise tasks.

## Interaction

Use numbers and words alongside semantic colour coding. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep route numbers, headings and destinations consistent. | Ask colour alone to distinguish a route or operational state. |
| Use numbers and words alongside semantic colour coding. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse reads as a route through labelled status, weather and energy stops. Archive keeps query, collection and record on a visible route. The Daily gives selection a separate rail beside a numbered reading sequence.

The Design System page (`showroom/system-ulm.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A highly ordered system can imply completeness; the fixture limits must remain explicit.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-ulm.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 25 |
| Information density | 75 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 85 |
| Chromatic richness | 50 |

## Sources

- [Wikipedia — Ulm School of Design (reference context)](https://en.wikipedia.org/wiki/Ulm_School_of_Design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
