# Material Design

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-material.html` · `showroom/daily-material.html` · `showroom/archive-material.html` · `showroom/system-material.html` (all twelve component categories on one page) · `showroom/component-material.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.material`; canonical composition profile `sheets` (`assets/study-profiles.js`).

## Overview

Layered surfaces, consistent component roles and explicit interaction states.

A contemporary software interpretation. Surfaces express task ownership. A navigation rail and raised content sheets distinguish controls, results and inspection.

Surfaces can express ownership: navigation, results and inspection belong to different task areas. This interpretation explores that layered organisation using restrained elevation. It does not claim to implement the entire Material Design system.

## Design tokens

Single source of truth: the custom-property block `.material` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#4c5daa` | Accent: selection, primary actions, emphasis |
| `--bg` | `#faf8ff` | Page background |
| `--edge` | `#e1e3f8` | Borders, rules, separators |
| `--fg` | `#1c1b22` | Primary text and foreground |
| `--focus` | `#4c5daa` | Keyboard focus ring colour |
| `--font` | `'Roboto', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Roboto', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--tonal` | `#e1e3f8` | Style-specific token |

**Palette:** `#faf8ff`, `#1c1b22`, `#4c5daa`, `#e1e3f8`

## Typography

- **Body:** `--font` = `'Roboto', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Roboto', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** tonal navigation and discrete content sheets, flat text actions. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `sheets` (entry `material` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.material` scope.
- Verify any component visually on the Design System page: `showroom/system-material.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-sheets` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Surfaces express task ownership. This is an interpretation, not a complete implementation of Google's system.

## Visual grammar

A navigation rail and raised content sheets distinguish controls, results and inspection.

## Interaction

This is an interpretation, not a complete implementation of Google's system. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use elevation only where it explains ownership or separation. | Apply a floating card and shadow to every piece of text. |
| This is an interpretation, not a complete implementation of Google's system. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily puts controls beside its reading sheet.

The Design System page (`showroom/system-material.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Too many raised surfaces flatten the intended hierarchy into a uniform grid.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-material.html`) render and reset without errors.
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
| Physical materiality | 45 |
| Visual expressiveness | 55 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [Google — Material Design 1, Buttons](https://m1.material.io/components/buttons.html)
- [Wikipedia — Material Design (reference context)](https://en.wikipedia.org/wiki/Material_Design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
