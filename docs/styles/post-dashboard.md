# Post-Dashboard

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-post-dashboard.html` · `showroom/daily-post-dashboard.html` · `showroom/archive-post-dashboard.html` · `showroom/system-post-dashboard.html` (all twelve component categories on one page) · `showroom/component-post-dashboard.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.post-dashboard`; canonical composition profile `priority` (`assets/study-profiles.js`).

## Overview

Original study that promotes active notices ahead of routine dashboard readings.

An original Interfaces study. Relevance can change the entire composition. An active travel notice moves the status region ahead of weather and energy; hiding it restores the ordinary reading hierarchy.

Post-Dashboard tests a hierarchy that responds to visible information. Showing the travel notice moves systems ahead of weather and energy; hiding it restores the ordinary reading order. Nothing is received from a live service, and the same controls remain available.

## Design tokens

Single source of truth: the custom-property block `.post-dashboard` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#a24327` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f3f1e4` | Page background |
| `--edge` | `#a6b6ac` | Borders, rules, separators |
| `--fg` | `#253a3a` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Source Sans 3', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Newsreader', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fffef2` | Panel / raised surface |

**Palette:** `#f3f1e4`, `#253a3a`, `#a24327`, `#fffef2`

## Typography

- **Body:** `--font` = `'Source Sans 3', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Newsreader', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** priority is a behaviour, not a decorative headline. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `priority` (entry `post-dashboard` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.post-dashboard` scope.
- Verify any component visually on the Design System page: `showroom/system-post-dashboard.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-priority` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Relevance can change the entire composition. Reordering follows explicit user state and keeps all tasks available.

## Visual grammar

An active travel notice moves the status region ahead of weather and energy; hiding it restores the ordinary reading hierarchy.

## Interaction

Reordering follows explicit user state and keeps all tasks available. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Explain the state that changes the document order. | Reorder content unpredictably without an observable cause. |
| Reordering follows explicit user state and keeps all tasks available. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse changes its document order when the travel notice is shown or hidden. Archive places query, collection and inspection in a shared field. The Daily retains the complete edition and reading view.

The Design System page (`showroom/system-post-dashboard.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A changing hierarchy needs reliable focus and must not remove secondary tasks.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-post-dashboard.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 10 |
| Information density | 70 |
| Physical materiality | 5 |
| Visual expressiveness | 60 |
| Geometric abstraction | 45 |
| Chromatic richness | 25 |

## Sources

- [GOV.UK Design System — Notification banner, use and limitations](https://design-system.service.gov.uk/components/notification-banner/)
- [Wikipedia — Information design (reference context)](https://en.wikipedia.org/wiki/Information_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
