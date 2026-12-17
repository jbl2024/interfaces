# Apple Aqua

**Classification:** Interface paradigm · 2001 · Mac OS X release with Aqua
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-aqua.html` · `showroom/daily-aqua.html` · `showroom/archive-aqua.html` · `showroom/system-aqua.html` (all twelve component categories on one page) · `showroom/component-aqua.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.aqua`; canonical composition profile `inspector` (`assets/study-profiles.js`).

## Overview

Glossy controls, layered translucent surfaces and early Mac OS X styling.

A contemporary software interpretation. Controls sit above the document. Pinstriped framing and glossy blue buttons surround a clean white content well.

Aqua provides a reference for the contrast between glossy controls and clean document surfaces. Here pinstriped framing and blue buttons surround a white reading well. Material effects stop at the edge of long text.

## Design tokens

Single source of truth: the custom-property block `.aqua` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#175fac` | Accent: selection, primary actions, emphasis |
| `--bg` | `#dfe5ec` | Page background |
| `--edge` | `#6b849c` | Borders, rules, separators |
| `--fg` | `#203043` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Nunito Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#f4f7fb` | Panel / raised surface |

**Window palette:** `#3569ae`, `#202020`, `#146ad3`, `#f7f7f7`

## Typography

- **Body:** `--font` = `'Arimo', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Nunito Sans', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Window revision (14 December 2026)** All Aqua routes load `assets/aqua.css` last. `aquaPulse()` adapts the supplied `aqua-pulse.html`: original SVG ribbon wallpaper, pinstriped window, gel tabs, native radio units and notice checkbox, glossy service icons and table. System Lucida Grande / Lucida Sans Unicode / Lucida Sans / Verdana / Arial follow the reference; no Apple assets or font files are added. The aquaDesktop wrapper contains a two-pane Archive inspector, a Daily reading sheet with a filter palette and a grid of component wells. Scope chart bars to .plot so the application bar can span the window.

Close, Done and minimise hide the window and focus Open Pulse; restore returns focus to Zoom. Zoom changes the available window width. These window states are local presentation state; reset restores the default size and all canonical fixture controls. Units, periods, notice and reset keep shared semantic action messaging. Weekly readings use the canonical twelve illustrative intervals instead of the supplied seven-day series. Exact values derive from the same data as bar heights. Check the title bar and document edges at both window sizes. The nearest contrast is Classic Macintosh: compare the same period task to see Aqua’s gel tab and colour readout against the earlier monochrome desktop study.


**Collection finishing pass (8 December 2026):** pinstriped framing around white content wells, gel only on controls. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `inspector` (entry `aqua` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.aqua` scope.
- Verify any component visually on the Design System page: `showroom/system-aqua.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-desktop` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Controls sit above the document. Apply the glossy treatment to controls, not long text.

## Visual grammar

Pinstriped framing and glossy blue buttons surround a clean white content well.

## Interaction

Apply the glossy treatment to controls, not long text. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use gloss to distinguish a manipulable control from a document. | Apply shiny material treatment to every paragraph container. |
| Apply the glossy treatment to controls, not long text. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse uses a pinstriped household window with a weather group, tabbed energy pane and service register on a blue desktop. Archive separates document objects from inspection. The Daily places selection in a command area beside a reading window.

The Design System page (`showroom/system-aqua.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Gradients do not replace explicit focus and pressed states.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-aqua.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 50 |
| Information density | 70 |
| Physical materiality | 60 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 30 |

## Sources

- [Wikipedia — Aqua (user interface) (reference context)](https://en.wikipedia.org/wiki/Aqua_(user_interface))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
