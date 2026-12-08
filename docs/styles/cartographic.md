# Cartographic Design

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-cartographic.html` · `showroom/daily-cartographic.html` · `showroom/archive-cartographic.html` · `showroom/system-cartographic.html` (all twelve component categories on one page) · `showroom/component-cartographic.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.cartographic`; canonical composition profile `map` (`assets/study-profiles.js`).

## Overview

Legends, layered information, spatial hierarchy and map-inspired visual conventions.

A contemporary software interpretation. The legend explains the territory. A gridded field and explicit textual legend make relationships spatial.

A spatial display becomes useful when its legend explains what position and symbols mean. Here the legend assigns task areas and record regions, not geographic locations. The grid supports orientation without inventing coordinates.

## Design tokens

Single source of truth: the custom-property block `.cartographic` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#2f7191` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f0ead8` | Page background |
| `--edge` | `#b9b29a` | Borders, rules, separators |
| `--fg` | `#303e42` | Primary text and foreground |
| `--focus` | `#b86b3d` | Keyboard focus ring colour |
| `--font` | `'Public Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--land` | `#b86b3d` | Style-specific token |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f8f4dc` | Panel / raised surface |

**Palette:** `#f0ead8`, `#303e42`, `#2f7191`, `#b86b3d`

## Typography

- **Body:** `--font` = `'Public Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'IBM Plex Sans Condensed', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** a labelled field extends from Pulse to documents and controls. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `map` (entry `cartographic` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.cartographic` scope.
- Verify any component visually on the Design System page: `showroom/system-cartographic.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-map` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

The legend explains the territory. Do not imply that abstract document placement is geographic measurement.

## Visual grammar

A gridded field and explicit textual legend make relationships spatial.

## Interaction

Do not imply that abstract document placement is geographic measurement. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Explain what position and every visual symbol represent. | Imply measured geography when arranging abstract records. |
| Do not imply that abstract document placement is geographic measurement. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse assigns readings to distinct work areas with a textual legend. Archive arranges record objects beside inspection. The Daily distributes stories spatially; no geographic dataset is implied.

The Design System page (`showroom/system-cartographic.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Spatial placement becomes arbitrary unless a textual route offers the same information.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-cartographic.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 40 |
| Information density | 80 |
| Physical materiality | 25 |
| Visual expressiveness | 70 |
| Geometric abstraction | 90 |
| Chromatic richness | 45 |

## Sources

- [Wikipedia — Cartography (reference context)](https://en.wikipedia.org/wiki/Cartography)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
