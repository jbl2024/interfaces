# Radical Minimalism

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-radical-minimalism.html` · `showroom/daily-radical-minimalism.html` · `showroom/archive-radical-minimalism.html` · `showroom/system-radical-minimalism.html` (all twelve component categories on one page) · `showroom/component-radical-minimalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.radical-minimalism`; canonical composition profile `mass` (`assets/study-profiles.js`).

## Overview

Essential information and controls with minimal decoration or interface chrome.

A contemporary software interpretation. Keep only the task and its evidence. A single narrow column uses plain links and decisive whitespace rather than containers.

Reduction is useful when it clarifies the task rather than reducing capability. This specimen keeps the primary reading alone before exposing secondary information. Search, state, selection and reset are still part of the interface.

## Design tokens

Single source of truth: the custom-property block `.radical-minimalism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#404638` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ffffff` | Page background |
| `--edge` | `#c4c7bd` | Borders, rules, separators |
| `--fg` | `#242721` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Inter', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Geist', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#ffffff`, `#242721`, `#404638`, `#ffffff`

## Typography

- **Body:** `--font` = `'Inter', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Geist', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** one column and hierarchy earned through space. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `mass` (entry `radical-minimalism` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.radical-minimalism .wrap{max-width:950px;padding-top:50px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.radical-minimalism` scope.
- Verify any component visually on the Design System page: `showroom/system-radical-minimalism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-quiet` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Keep only the task and its evidence. Keep search, status and reset visible; reduction cannot remove capabilities.

## Visual grammar

A single narrow column uses plain links and decisive whitespace rather than containers.

## Interaction

Keep search, status and reset visible; reduction cannot remove capabilities. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Remove competing signals while retaining the complete task contract. | Hide essential actions merely to achieve a sparse screenshot. |
| Keep search, status and reset visible; reduction cannot remove capabilities. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse shows its main reading before a native disclosure containing secondary readings. Archive places record inspection before the collection. The Daily uses a single measured reading column.

The Design System page (`showroom/system-radical-minimalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Discoverability can become the hidden cost of visual reduction.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-radical-minimalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 0 |
| Information density | 20 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 40 |
| Chromatic richness | 0 |

## Sources

- [Design Museum — Dieter Rams and the development of the Braun SK4](https://designmuseum.org/designers/dieter-rams)
- [Wikipedia — Minimalism (reference context)](https://en.wikipedia.org/wiki/Minimalism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
