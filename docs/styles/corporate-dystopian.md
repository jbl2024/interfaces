# Corporate Dystopian

**Classification:** Speculative interpretation · Contemporary fictional office reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-corporate-dystopian.html` · `showroom/daily-corporate-dystopian.html` · `showroom/archive-corporate-dystopian.html` · `showroom/system-corporate-dystopian.html` (all twelve component categories on one page) · `showroom/component-corporate-dystopian.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.corporate-dystopian`; canonical composition profile `bureau` (`assets/study-profiles.js`).

## Overview

Institutional signage, rigid layouts, sparse controls and restrained colour.

A contemporary software interpretation. Institutional order becomes atmosphere. Deep green rails and excessive blank space enclose a restrained administrative sheet.

Uncanny institutional design can be expressed through absence as well as density. Deep green rails, reserved typography and an unusually empty administrative sheet borrow the atmosphere of fictional office environments. They do not remove user agency or simulate institutional permissions.

## Design tokens

Single source of truth: the custom-property block `.corporate-dystopian` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#295e4d` | Accent: selection, primary actions, emphasis |
| `--bg` | `#e7ede5` | Page background |
| `--edge` | `#78968b` | Borders, rules, separators |
| `--fg` | `#173b32` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f6f8ef` | Panel / raised surface |

**Palette:** `#e7ede5`, `#173b32`, `#295e4d`, `#f6f8ef`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Barlow Condensed', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** administrative blank space and exact form rules. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `bureau` (entry `corporate-dystopian` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.corporate-dystopian .bureau-sheet>.study-section{max-width:68ch;margin:0 auto}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.corporate-dystopian` scope.
- Verify any component visually on the Design System page: `showroom/system-corporate-dystopian.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-bureau` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Institutional order becomes atmosphere. Preserve user agency; no fake approvals, surveillance or deliberately blocked actions.

## Visual grammar

Deep green rails and excessive blank space enclose a restrained administrative sheet.

## Interaction

Preserve user agency; no fake approvals, surveillance or deliberately blocked actions. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use blank space and order to establish atmosphere. | Create fake approvals, surveillance or deliberately blocked tasks. |
| Preserve user agency; no fake approvals, surveillance or deliberately blocked actions. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is an administrative reading sheet with a separate status annex. Archive puts the inspection slip before its register. The Daily gives a formal heading to an otherwise readable edition.

The Design System page (`showroom/system-corporate-dystopian.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

An oppressive visual setting must never become an oppressive interaction contract.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-corporate-dystopian.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 98 |
| Ornamentation | 5 |
| Information density | 45 |
| Physical materiality | 20 |
| Visual expressiveness | 20 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [The Credits — Severance production design](https://www.motionpictures.org/2022/06/severance-production-designer-jeremy-hindle/)
- [Wikipedia — Retrofuturism (broader context)](https://en.wikipedia.org/wiki/Retrofuturism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
