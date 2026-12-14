# Institutional Modernism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-institutional-modernism.html` · `showroom/daily-institutional-modernism.html` · `showroom/archive-institutional-modernism.html` · `showroom/system-institutional-modernism.html` (all twelve component categories on one page) · `showroom/component-institutional-modernism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.institutional-modernism`; canonical composition profile `wayfinding` (`assets/study-profiles.js`).

## Overview

Original study combining public signage, systematic typography and functional information design.

An original Interfaces study. Software as public infrastructure. A numbered public-information rail and broad dark-blue headings create predictable routes.

Public information systems offer a model in which consistency is a service to the reader. This original study combines numbered routes and stable blue information bands. The interface behaves as a shared reference rather than a personalised dashboard.

## Design tokens

Single source of truth: the custom-property block `.institutional-modernism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#005d87` | Accent: selection, primary actions, emphasis |
| `--bg` | `#eceee3` | Page background |
| `--edge` | `#a0b6bc` | Borders, rules, separators |
| `--fg` | `#153644` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Source Sans 3', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Public Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fafbf0` | Panel / raised surface |

**Palette:** `#eceee3`, `#153644`, `#005d87`, `#fafbf0`

## Typography

- **Body:** `--font` = `'Source Sans 3', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Public Sans', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** numbered public routes and broad blue information bands. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `wayfinding` (entry `institutional-modernism` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.institutional-modernism .study-heading h1{font-weight:400;max-width:11ch}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.institutional-modernism` scope.
- Verify any component visually on the Design System page: `showroom/system-institutional-modernism.html`.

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

Software as public infrastructure. Treat the name as an original study, not a documented movement.

## Visual grammar

A numbered public-information rail and broad dark-blue headings create predictable routes.

## Interaction

Treat the name as an original study, not a documented movement. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep labels, routes and destinations consistent across applications. | Use official-looking authority to conceal fictional data. |
| Treat the name as an original study, not a documented movement. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse reads as a route through labelled status, weather and energy stops. Archive keeps query, collection and record on a visible route. The Daily gives selection a separate rail beside a numbered reading sequence.

The Design System page (`showroom/system-institutional-modernism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Institutional order can feel complete even when the dataset is deliberately small.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-institutional-modernism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 10 |
| Information density | 75 |
| Physical materiality | 10 |
| Visual expressiveness | 45 |
| Geometric abstraction | 80 |
| Chromatic richness | 40 |

## Sources

- [Standards Manual — Publication history, New York City Transit Authority Graphics Standards Manual](https://standardsmanual.com/pages/about)
- [Wikipedia — Wayfinding (reference context)](https://en.wikipedia.org/wiki/Wayfinding)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
