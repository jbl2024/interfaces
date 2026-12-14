# Spatial Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-spatial-computing.html` · `showroom/daily-spatial-computing.html` · `showroom/archive-spatial-computing.html` · `showroom/system-spatial-computing.html` (all twelve component categories on one page) · `showroom/component-spatial-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.spatial-computing`; canonical composition profile `map` (`assets/study-profiles.js`).

## Overview

Original study arranging information through position and spatial relationships.

An original Interfaces study. Information is organised through position. Distinct work areas and a persistent textual legend assign location to tasks and records.

This original two-dimensional study combines desktop metaphors, architectural work areas and information landscapes. Position assigns a place to each task, while a textual legend supplies an equivalent route. It does not implement immersive computing, AR, VR or spatial tracking.

## Design tokens

Single source of truth: the custom-property block `.spatial-computing` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#416d55` | Accent: selection, primary actions, emphasis |
| `--bg` | `#dce4dd` | Page background |
| `--edge` | `#97ada1` | Borders, rules, separators |
| `--fg` | `#29423b` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f7f6e5` | Panel / raised surface |

**Palette:** `#dce4dd`, `#29423b`, `#416d55`, `#f7f6e5`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** anchored work areas and an explicit, honest task legend. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `map` (entry `spatial-computing` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.spatial-computing` scope.
- Verify any component visually on the Design System page: `showroom/system-spatial-computing.html`.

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

Information is organised through position. This is a two-dimensional original study, not an AR, VR or immersive-computing implementation.

## Visual grammar

Distinct work areas and a persistent textual legend assign location to tasks and records.

## Interaction

This is a two-dimensional original study, not an AR, VR or immersive-computing implementation. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Pair spatial arrangement with an explicit textual route. | Present abstract layout coordinates as geographic or immersive data. |
| This is a two-dimensional original study, not an AR, VR or immersive-computing implementation. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse assigns readings to distinct work areas with a textual legend. Archive places a two-link legend above the work area. Collection jumps to the titles and Record inspector jumps to the selected record. Both destinations remain available when the columns stack. The Daily distributes stories spatially; no geographic dataset is implied.

The Design System page (`showroom/system-spatial-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Position alone is unreliable when the collection changes or the screen becomes narrow.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-spatial-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 30 |
| Information density | 75 |
| Physical materiality | 20 |
| Visual expressiveness | 65 |
| Geometric abstraction | 80 |
| Chromatic richness | 35 |

## Sources

- [Apple — Principles of spatial design, WWDC 2023](https://developer.apple.com/videos/play/wwdc2023/10072/)
- [Wikipedia — Spatial computing (reference context)](https://en.wikipedia.org/wiki/Spatial_computing)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
