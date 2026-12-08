# Clinical Futurism

**Classification:** Speculative interpretation · Fictional and speculative reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-clinical-futurism.html` · `showroom/daily-clinical-futurism.html` · `showroom/archive-clinical-futurism.html` · `showroom/system-clinical-futurism.html` (all twelve component categories on one page) · `showroom/component-clinical-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.clinical-futurism`; canonical composition profile `laboratory` (`assets/study-profiles.js`).

## Overview

Sparse scientific displays, precise alignment and restrained status indicators.

A contemporary software interpretation. Precision is the visual atmosphere. Sparse cyan measurements, fine coordinate rules and translucent framing support isolated data.

An isolated reading field and precise annotation can suggest a future laboratory without decorative complexity. Here energy is treated as a labelled figure, with observations alongside it. Transparency belongs to the frame while content stays legible.

## Design tokens

Single source of truth: the custom-property block `.clinical-futurism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#176b7e` | Accent: selection, primary actions, emphasis |
| `--bg` | `#eaf3f3` | Page background |
| `--edge` | `#87aeb6` | Borders, rules, separators |
| `--fg` | `#193d47` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f9ffff` | Panel / raised surface |

**Palette:** `#eaf3f3`, `#193d47`, `#176b7e`, `#f9ffff`

## Typography

- **Body:** `--font` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** isolated observations and fine cyan coordinate rules. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `laboratory` (entry `clinical-futurism` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.clinical-futurism` scope.
- Verify any component visually on the Design System page: `showroom/system-clinical-futurism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-laboratory` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Precision is the visual atmosphere. State the sample's units and avoid invented diagnostic conclusions.

## Visual grammar

Sparse cyan measurements, fine coordinate rules and translucent framing support isolated data.

## Interaction

State the sample's units and avoid invented diagnostic conclusions. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Show units and fixture limits beside each reading. | Imply that the display provides medical or diagnostic information. |
| State the sample's units and avoid invented diagnostic conclusions. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse treats energy as a labelled figure with observations beside it. Archive uses a collection register and inspection column. The Daily separates edition context from the reading column.

The Design System page (`showroom/system-clinical-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Sparse data still requires context; empty space is not evidence of accuracy.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-clinical-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 5 |
| Information density | 85 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [Wikipedia — Scientific visualization (reference context)](https://en.wikipedia.org/wiki/Scientific_visualization)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
