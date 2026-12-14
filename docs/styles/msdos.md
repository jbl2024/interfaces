# MS-DOS TUI

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-msdos.html` · `showroom/daily-msdos.html` · `showroom/archive-msdos.html` · `showroom/system-msdos.html` (all twelve component categories on one page) · `showroom/component-msdos.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.msdos`; canonical composition profile `console` (`assets/study-profiles.js`).

## Overview

Character-cell layouts, explicit commands and keyboard-oriented interaction.

A contemporary software interpretation. A screen of explicit commands. Blue text panels, double rules and yellow prompts organise full-screen operations.

A full-screen text application differs from a scrolling terminal report. This interpretation uses blue compartments, double rules and yellow prompts to keep operations on one coherent screen. Native controls expose the same actions without requiring command memorisation.

## Design tokens

Single source of truth: the custom-property block `.msdos` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ffff77` | Accent: selection, primary actions, emphasis |
| `--bg` | `#000077` | Page background |
| `--edge` | `#aaaadd` | Borders, rules, separators |
| `--fg` | `#ffffdd` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'VT323', ui-monospace, Menlo, Consolas, monospace` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--surface` | `#000099` | Panel / raised surface |

**Palette:** `#000077`, `#ffffdd`, `#ffff77`, `#000099`

## Typography

- **Body:** `--font` = `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- **Display/headings:** `--font-display` = `'VT323', ui-monospace, Menlo, Consolas, monospace`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** character-led panels, double rules and yellow prompts. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `console` (entry `msdos` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.msdos` scope.
- Verify any component visually on the Design System page: `showroom/system-msdos.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-console` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

A screen of explicit commands. Keep visible native controls; no commands need to be memorised.

## Visual grammar

Blue text panels, double rules and yellow prompts organise full-screen operations.

## Interaction

Keep visible native controls; no commands need to be memorised. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep commands and their results in labelled text regions. | Require undocumented function keys or typed commands. |
| Keep visible native controls; no commands need to be memorised. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates a status-and-energy screen from the weather control bank. Archive uses separate query, result and record compartments. The Daily keeps selectors outside the reading screen.

The Design System page (`showroom/system-msdos.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Text density must reflow instead of preserving an obsolete fixed character width.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-msdos.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 40 |
| Information density | 85 |
| Physical materiality | 90 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 25 |

## Sources

- [Microsoft — MS-DOS source archive, versions 1.25, 2.0 and 4.0](https://github.com/microsoft/MS-DOS/blob/main/README.md)
- [The MS-DOS Encyclopedia — User Commands, archived by PCjs](https://msarchive.pcjs.org/mspl13/msdos/encyclopedia/section3/)
- [Wikipedia — MS-DOS (reference context)](https://en.wikipedia.org/wiki/MS-DOS)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
