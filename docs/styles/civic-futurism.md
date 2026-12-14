# Civic Futurism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-civic-futurism.html` · `showroom/daily-civic-futurism.html` · `showroom/archive-civic-futurism.html` · `showroom/system-civic-futurism.html` (all twelve component categories on one page) · `showroom/component-civic-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.civic-futurism`; canonical composition profile `services` (`assets/study-profiles.js`).

## Overview

Original study applying public-information design to speculative civic technology.

An original Interfaces study. Public information can be clear and optimistic. Route numbers and blue information rails organise a spacious shared display.

Civic Futurism imagines public information as clear, shared and optimistic. Route-like numbering and a stable reading rail connect the available tasks. The study does not invent a city transport network or imply an operational public service.

## Design tokens

Single source of truth: the custom-property block `.civic-futurism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#00637d` | Accent: selection, primary actions, emphasis |
| `--bg` | `#eaf3ed` | Page background |
| `--edge` | `#8baab6` | Borders, rules, separators |
| `--fg` | `#16394b` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Public Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fafff4` | Panel / raised surface |

**Palette:** `#eaf3ed`, `#16394b`, `#00637d`, `#fafff4`

## Typography

- **Body:** `--font` = `'Public Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Barlow', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** public-service branches and visible route numbers. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `services` (entry `civic-futurism` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.civic-futurism` scope.
- Verify any component visually on the Design System page: `showroom/system-civic-futurism.html`.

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

Public information can be clear and optimistic. Do not invent transit routes or imply real civic-service data.

## Visual grammar

Route numbers and blue information rails organise a spacious shared display.

## Interaction

Do not invent transit routes or imply real civic-service data. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Offer a direct textual route to every information group. | Invent routes or service data to decorate the public-information metaphor. |
| Do not invent transit routes or imply real civic-service data. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse reads as a route through labelled status, weather and energy stops. Archive keeps query, collection and record on a visible route. The Daily gives selection a separate rail beside a numbered reading sequence.

The Design System page (`showroom/system-civic-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Wayfinding cues become misleading if their destinations are not stable.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-civic-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 30 |
| Information density | 70 |
| Physical materiality | 15 |
| Visual expressiveness | 65 |
| Geometric abstraction | 75 |
| Chromatic richness | 55 |

## Sources

- [Design Museum — Jock Kinneir and Margaret Calvert](https://designmuseum.org/designers/jock-kinneir-and-margaret-calvert)
- [Wikipedia — Wayfinding (reference context)](https://en.wikipedia.org/wiki/Wayfinding)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
