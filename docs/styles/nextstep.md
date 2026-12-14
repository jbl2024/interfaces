# NeXTSTEP

**Classification:** Interface paradigm · 1988–89 · NeXT computer and NeXTSTEP 1.0
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-nextstep.html` · `showroom/daily-nextstep.html` · `showroom/archive-nextstep.html` · `showroom/system-nextstep.html` (all twelve component categories on one page) · `showroom/component-nextstep.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.nextstep`; canonical composition profile `inspector` (`assets/study-profiles.js`).

## Overview

Grayscale workspaces, bevelled controls, document windows and inspectors.

A contemporary software interpretation. Selection and inspection coexist. A dark command rail, grey bevels and a separate inspector give records stable locations.

Inspection is a spatial relationship: a selection remains visible while its properties occupy a stable neighbouring pane. Grey relief controls and a dark command rail support that relationship here. The inspector is part of the task, not ornamental chrome.

## Design tokens

Single source of truth: the custom-property block `.nextstep` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#384b60` | Accent: selection, primary actions, emphasis |
| `--bg` | `#626266` | Page background |
| `--edge` | `#252525` | Borders, rules, separators |
| `--fg` | `#111111` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#c5c5c5` | Panel / raised surface |

**Palette:** `#626266`, `#111111`, `#384b60`, `#c5c5c5`

## Typography

- **Body:** `--font` = `'Arimo', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** dock-like command rail, bevelled browser, persistent inspector. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `inspector` (entry `nextstep` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.nextstep` scope.
- Verify any component visually on the Design System page: `showroom/system-nextstep.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-inspector` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Selection and inspection coexist. Keep an inspector visible beside results when width permits.

## Visual grammar

A dark command rail, grey bevels and a separate inspector give records stable locations.

## Interaction

Keep an inspector visible beside results when width permits. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep selected records and their inspector visible together. | Hide metadata behind a window that only looks interactive. |
| Keep an inspector visible beside results when width permits. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates the main readings from a persistent status inspector. Archive gives results and the selected record adjacent panes. The Daily places commands beside a dedicated reading window.

The Design System page (`showroom/system-nextstep.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Adjacent panes need to stack in a clear reading order when space is limited.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-nextstep.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 20 |
| Information density | 90 |
| Physical materiality | 55 |
| Visual expressiveness | 35 |
| Geometric abstraction | 70 |
| Chromatic richness | 10 |

## Sources

- [Computer History Museum — The deep history of your apps](https://computerhistory.org/blog/the-deep-history-of-your-apps-steve-jobs-nextstep-and-early-object-oriented-programming/)
- [Computer History Museum — NeXT computer introduction](https://www.computerhistory.org/tdih/October/12/)
- [GUIdebook — NeXTSTEP version timeline](https://guidebookgallery.org/timelines/nextstep/)
- [Wikipedia — NeXTSTEP (reference context)](https://en.wikipedia.org/wiki/NeXTSTEP)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
