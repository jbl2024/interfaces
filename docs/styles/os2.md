# OS/2 Warp

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-os2.html` · `showroom/daily-os2.html` · `showroom/archive-os2.html` · `showroom/system-os2.html` (all twelve component categories on one page) · `showroom/component-os2.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.os2`; canonical composition profile `documents` (`assets/study-profiles.js`).

## Overview

Object-oriented desktop conventions, folders and structured workplace views.

A contemporary software interpretation. Treat the workspace as a collection. A cool grey object field, teal borders and warm selection distinguish records.

Object-oriented desktop organisation suggests that the collection, not a menu hierarchy, should occupy the main field. This interpretation gives document objects persistent places beside inspection. Search remains an ordinary labelled operation rather than a desktop trick.

## Design tokens

Single source of truth: the custom-property block `.os2` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#174d69` | Accent: selection, primary actions, emphasis |
| `--bg` | `#627d85` | Page background |
| `--edge` | `#47606a` | Borders, rules, separators |
| `--fg` | `#172a36` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#d3d9d4` | Panel / raised surface |

**Palette:** `#627d85`, `#172a36`, `#174d69`, `#d3d9d4`

## Typography

- **Body:** `--font` = `'Arimo', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** object field, teal frames and a warm selection plane. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `documents` (entry `os2` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.os2` scope.
- Verify any component visually on the Design System page: `showroom/system-os2.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-documents` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Treat the workspace as a collection. Object metaphors support opening and saving without requiring dragging.

## Visual grammar

A cool grey object field, teal borders and warm selection distinguish records.

## Interaction

Object metaphors support opening and saving without requiring dragging. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep objects and their available commands visibly related. | Require a drag gesture to perform an ordinary record action. |
| Object metaphors support opening and saving without requiring dragging. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse becomes a set of labelled sheets with shared contents. Archive separates selectable documents from a reading pane. The Daily treats the edition as a collection of document objects.

The Design System page (`showroom/system-os2.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Spatial organisation cannot be the only way to find an item in a changing collection.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-os2.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 20 |
| Information density | 60 |
| Physical materiality | 60 |
| Visual expressiveness | 35 |
| Geometric abstraction | 75 |
| Chromatic richness | 5 |

## Sources

- [Wikipedia — OS/2 (reference context)](https://en.wikipedia.org/wiki/OS/2)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
