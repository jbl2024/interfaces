# Olivetti Modernism

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-olivetti.html` · `showroom/daily-olivetti.html` · `showroom/archive-olivetti.html` · `showroom/system-olivetti.html` (all twelve component categories on one page) · `showroom/component-olivetti.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/olivetti.css`, scoped to `body.olivetti`; canonical composition profile `writing` (`assets/study-profiles.js`).

## Overview

Italian office-machine design, humanist typography and restrained industrial detailing.

A contemporary software interpretation. The office machine has a human scale. An amber moulded housing separates tactile operator keys from a cream paper report.

This contemporary interpretation separates operator controls from printed output. Amber moulded surfaces hold green selection keys; cream paper carries readings, records and stories. The machine metaphor groups real tasks without simulating a printer.

## Design tokens

Current instrument overrides live in `assets/olivetti.css`, loaded last; legacy defaults below remain in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ae2e24` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ece5d9` | Page background |
| `--edge` | `#a8a393` | Borders, rules, separators |
| `--fg` | `#283933` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Figtree', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#faf4e9` | Panel / raised surface |

**Palette:** `#ece5d9`, `#283933`, `#ae2e24`, `#faf4e9`

## Typography

- **Body:** `--font` = `'Figtree', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Supplied instrument revision (8 December 2026):** `assets/olivetti.css` and dedicated renderers in `apps.js` adapt `olivetti-pulse.html` across all five entries. The amber shell, moulded operator panel, paper slot, serrated paper edge, original service symbols and textures follow the supplied implementation. System Avenir Next / Century Gothic / Helvetica Neue / Arial and Courier New replace the former font mapping; no new assets or runtime dependency are loaded. Native control actions and the twelve canonical readings remain shared. Weekly data stays explicitly illustrative rather than adopting the supplied seven-day series. Exact values derive from the same chart array. Reset closes disclosures.

Archive places query and inspection on the operator panel, with records on paper. The Daily reserves paper for headlines and full stories. Design System and standalone components share numbered paper modules, a working index and reset. The nearest contrast is Braun: compare the same Pulse period task to see Olivetti’s paper report and green keys against Braun’s recessed display.


**Earlier collection finishing pass (superseded by the supplied revision):** a red service rail against warm, humanist paper. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `writing` (entry `olivetti` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.olivetti` scope.
- Verify any component visually on the Design System page: `showroom/system-olivetti.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-writing` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

The office machine has a human scale. Give document content more space than the machinery around it.

## Visual grammar

An amber moulded housing separates tactile operator keys from a cream paper report.

## Interaction

Give document content more space than the machinery around it. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give the document more room than its utility controls. | Imitate a typewriter keyboard that serves no application task. |
| Give document content more space than the machinery around it. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs weather and operator keys with a paper energy report. Archive puts query and inspection controls beside a printed record register. The Daily presents its edition on a paper reading surface. Design System pairs a numbered index with twelve working control studies.

The Design System page (`showroom/system-olivetti.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A machine metaphor can become cumbersome when search and selection need many controls.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-olivetti.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 20 |
| Information density | 60 |
| Physical materiality | 55 |
| Visual expressiveness | 50 |
| Geometric abstraction | 50 |
| Chromatic richness | 25 |

## Sources

- [MoMA — Ettore Sottsass and Perry King, Valentine Portable Typewriter](https://www.moma.org/collection/works/4576)
- [Design Museum — Ettore Sottsass and Olivetti](https://designmuseum.org/designers/ettore-sottsass)
- [Wikipedia — Olivetti (reference context)](https://en.wikipedia.org/wiki/Olivetti)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
