# Solarpunk

**Classification:** Speculative interpretation · Fictional and speculative reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-solarpunk.html` · `showroom/daily-solarpunk.html` · `showroom/archive-solarpunk.html` · `showroom/system-solarpunk.html` (all twelve component categories on one page) · `showroom/component-solarpunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.solarpunk`; canonical composition profile `environment` (`assets/study-profiles.js`).

## Overview

Organic forms, ecological themes, natural colours and environmental information.

A contemporary software interpretation. A local ecology of information. Warm reading surfaces and branching green section rules connect a calm common workspace.

An ecological metaphor can organise information as a connected local system. Warm reading fields and branching section rules link weather, energy and shared status. The sample values remain fictional and carry no claim of measured sustainability.

## Design tokens

Single source of truth: the custom-property block `.solarpunk` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#326748` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e9e9cf` | Page background |
| `--edge` | `#9aa789` | Borders, rules, separators |
| `--fg` | `#234538` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Manrope', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Fraunces', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f8f5e1` | Panel / raised surface |

**Palette:** `#e9e9cf`, `#234538`, `#326748`, `#f8f5e1`

## Typography

- **Body:** `--font` = `'Manrope', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Fraunces', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** branching section rules and warm collective reading surfaces. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `environment` (entry `solarpunk` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.solarpunk` scope.
- Verify any component visually on the Design System page: `showroom/system-solarpunk.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-environment` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

A local ecology of information. Do not present the fictional energy sample as measured environmental impact.

## Visual grammar

Warm reading surfaces and branching green section rules connect a calm common workspace.

## Interaction

Do not present the fictional energy sample as measured environmental impact. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make relationships visible without hiding exact units. | Present the energy fixture as evidence of environmental impact. |
| Do not present the fictional energy sample as measured environmental impact. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse gives weather the largest environmental field and groups secondary observations beside it. Archive exposes records and inspection together. The Daily retains a clear reading field within the environmental frame.

The Design System page (`showroom/system-solarpunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Organic framing needs a stable text measure and ordinary controls underneath it.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-solarpunk.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 45 |
| Ornamentation | 65 |
| Information density | 45 |
| Physical materiality | 50 |
| Visual expressiveness | 70 |
| Geometric abstraction | 40 |
| Chromatic richness | 65 |

## Sources

- [Wikipedia — Solarpunk (reference context)](https://en.wikipedia.org/wiki/Solarpunk)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
