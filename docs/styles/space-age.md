# Space Age Modernism

**Classification:** Speculative interpretation · Fictional and speculative reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-space-age.html` · `showroom/daily-space-age.html` · `showroom/archive-space-age.html` · `showroom/system-space-age.html` (all twelve component categories on one page) · `showroom/component-space-age.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.space-age`; canonical composition profile `orbital` (`assets/study-profiles.js`).

## Overview

Rounded geometric enclosures, light surfaces and space-age instrumentation.

A contemporary software interpretation. Each reading has an orbit. White instrument pods, circular geometry and a precise central axis order the console.

Smooth instrument pods and axial composition can suggest a carefully controlled domestic future. Weather occupies the primary pod, with supporting observations beside it. The geometry belongs to the housing, not to the text's reading direction.

## Design tokens

Single source of truth: the custom-property block `.space-age` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#b82e20` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f1f0e8` | Page background |
| `--edge` | `#99adb3` | Borders, rules, separators |
| `--fg` | `#1c3542` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Jost', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Michroma', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#f1f0e8`, `#1c3542`, `#b82e20`, `#ffffff`

## Typography

- **Body:** `--font` = `'Jost', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Michroma', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** white pods, red selectors and generous circular volumes. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `orbital` (entry `space-age` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.space-age` scope.
- Verify any component visually on the Design System page: `showroom/system-space-age.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-orbital` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Each reading has an orbit. Circular framing cannot crop essential text at narrow widths.

## Visual grammar

White instrument pods, circular geometry and a precise central axis order the console.

## Interaction

Circular framing cannot crop essential text at narrow widths. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Let circular framing organise a rectangular readable interior. | Force paragraphs to follow a curve or crop around a circle. |
| Circular framing cannot crop essential text at narrow widths. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse centres the weather reading and places secondary readings beside it. Archive gives the record a distinct work area. The Daily uses geometric framing without circular text or clipped content.

The Design System page (`showroom/system-space-age.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A pod-shaped enclosure needs a plain stacked fallback on narrow screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-space-age.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 45 |
| Information density | 45 |
| Physical materiality | 70 |
| Visual expressiveness | 70 |
| Geometric abstraction | 95 |
| Chromatic richness | 35 |

## Sources

- [Eero Aarnio Originals — Ball Chair, design and exhibition history](https://www.aarniooriginals.com/products/ball-chair)
- [Wikipedia — Space Age (reference context)](https://en.wikipedia.org/wiki/Space_Age)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
