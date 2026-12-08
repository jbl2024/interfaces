# Windows 95

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-windows95.html` · `showroom/daily-windows95.html` · `showroom/archive-windows95.html` · `showroom/system-windows95.html` (all twelve component categories on one page) · `showroom/component-windows95.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.windows95`; canonical composition profile `program-manager` (`assets/study-profiles.js`).

## Overview

Grey bevelled controls, framed windows and classic desktop conventions.

A contemporary software interpretation. Tasks live in explicit windows. Grey relief borders, navy title bars and compact utility controls divide the workspace.

Explicit work windows separate tasks without demanding that every application become a full desktop simulation. This interpretation uses a navy heading, grey relief controls and named reading areas. Only controls required by the shared contract are drawn.

## Design tokens

Single source of truth: the custom-property block `.windows95` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#000080` | Accent: selection, primary actions, emphasis |
| `--bg` | `#008080` | Page background |
| `--edge` | `#111111` | Borders, rules, separators |
| `--fg` | `#111111` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Arimo', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#c0c0c0` | Panel / raised surface |

**Palette:** `#008080`, `#111111`, `#000080`, `#c0c0c0`

## Typography

- **Body:** `--font` = `'Arimo', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `None`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** real grey window interiors, never text floating on a teal desktop. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `program-manager` (entry `windows95` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.windows95` scope.
- Verify any component visually on the Design System page: `showroom/system-windows95.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-desktop` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Tasks live in explicit windows. Window titles are headings; do not draw nonfunctional close buttons.

## Visual grammar

Grey relief borders, navy title bars and compact utility controls divide the workspace.

## Interaction

Window titles are headings; do not draw nonfunctional close buttons. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use title bars to name real work areas. | Create a pretend Start menu or inactive window decorations. |
| Window titles are headings; do not draw nonfunctional close buttons. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse distributes information across three named work windows. Archive separates document objects from inspection. The Daily places selection in a command area beside a reading window.

The Design System page (`showroom/system-windows95.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Period styling must not inherit the small target sizes of older screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-windows95.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 35 |
| Information density | 75 |
| Physical materiality | 55 |
| Visual expressiveness | 50 |
| Geometric abstraction | 75 |
| Chromatic richness | 15 |

## Sources

- [Wikipedia — Windows 95 (reference context)](https://en.wikipedia.org/wiki/Windows_95)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
