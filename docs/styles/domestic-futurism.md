# Domestic Futurism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-domestic-futurism.html` · `showroom/daily-domestic-futurism.html` · `showroom/archive-domestic-futurism.html` · `showroom/system-domestic-futurism.html` (all twelve component categories on one page) · `showroom/component-domestic-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.domestic-futurism`; canonical composition profile `handheld` (`assets/study-profiles.js`).

## Overview

Original study informed by household electronics and retro-futuristic domestic design.

An original Interfaces study. A future designed for everyday rooms. Warm domestic housings meet precise dark readouts and a small set of physical-feeling keys.

Domestic Futurism imagines precise information tools belonging to an everyday room. A warm enclosure surrounds a limited number of dark readings and familiar controls. Machinery supports ordinary attention rather than demanding constant supervision.

## Design tokens

Single source of truth: the custom-property block `.domestic-futurism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#8a481f` | Accent: selection, primary actions, emphasis |
| `--bg` | `#d9cdb2` | Page background |
| `--edge` | `#a89a7e` | Borders, rules, separators |
| `--fg` | `#302f28` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Jost', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#eee3c8` | Panel / raised surface |

**Palette:** `#d9cdb2`, `#302f28`, `#8a481f`, `#eee3c8`

## Typography

- **Body:** `--font` = `'Barlow', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Jost', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** a small domestic appliance, precise readouts and physical keys. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `handheld` (entry `domestic-futurism` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.domestic-futurism` scope.
- Verify any component visually on the Design System page: `showroom/system-domestic-futurism.html`.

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

A future designed for everyday rooms. Keep the machinery secondary to familiar reading and search tasks.

## Visual grammar

Warm domestic housings meet precise dark readouts and a small set of physical-feeling keys.

## Interaction

Keep the machinery secondary to familiar reading and search tasks. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Let the enclosure support familiar household reading tasks. | Fill the home console with unnecessary industrial complexity. |
| Keep the machinery secondary to familiar reading and search tasks. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates an instrument readout from a measurement and status bank. Archive places query keys beside a recessed results well. The Daily separates selection controls from its reading display.

The Design System page (`showroom/system-domestic-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Warm materials can become decorative nostalgia unless task grouping does useful work.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-domestic-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 45 |
| Information density | 60 |
| Physical materiality | 80 |
| Visual expressiveness | 55 |
| Geometric abstraction | 50 |
| Chromatic richness | 30 |

## Sources

- [Design Museum — Dieter Rams and the development of the Braun SK4](https://designmuseum.org/designers/dieter-rams)
- [Wikipedia — Dieter Rams (reference context)](https://en.wikipedia.org/wiki/Dieter_Rams)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
