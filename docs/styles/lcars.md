# LCARS-inspired Interfaces

**Classification:** Speculative interpretation · 1987 · The Next Generation display panels
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-lcars.html` · `showroom/daily-lcars.html` · `showroom/archive-lcars.html` · `showroom/system-lcars.html` (all twelve component categories on one page) · `showroom/component-lcars.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/lcars.css`, scoped to `body.lcars`; canonical composition profile `ribbon` (`assets/study-profiles.js`).

## Overview

Continuous coloured navigation structures, labelled functional zones and technical readouts.

A long coloured rail turns the corner of the screen and becomes a row of destinations. This study adapts the graphic logic of Star Trek control panels to ordinary browser navigation.

Continuous bands can connect navigation and content without a conventional menu bar. Here coloured elbows terminate in genuine labelled section links. The forms refer to a fictional interface tradition while the tasks remain ordinary browser operations.

## Design tokens

Current overrides live in `assets/lcars.css`, loaded after the legacy defaults in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#ffbf69` | Accent: selection, primary actions, emphasis |
| `--bg` | `#080808` | Page background |
| `--edge` | `#625477` | Borders, rules, separators |
| `--fg` | `#ffe4b2` | Primary text and foreground |
| `--focus` | `#ffffff` | Keyboard focus ring colour |
| `--font` | `var(--cond)` | Body font stack |
| `--font-display` | `var(--cond)` | Display / heading font stack |
| `--on-accent` | `#080808` | Text/icon colour on accent fills |
| `--surface` | `#080808` | Panel / raised surface |

**Palette:** `#080808`, `#ffe4b2`, `#ffbf69`, `#080808`

## Typography

- **Body:** `--font` = `var(--cond)`
- **Display/headings:** `--font-display` = `var(--cond)`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Supplied revision (9 December 2026):** all five entries load `assets/lcars.css` last. Dedicated renderers adapt `lcars-pulse.html`: a black console, coloured upper/lower elbows, segmented rail, large cream/amber readouts, lilac/blue bars and explicit functional zones. Antonio / Barlow Condensed and the supplied system fallbacks use the existing self-hosted fonts; the chart uses narrow sans-serif fallbacks. All shapes and the weather drawing are original CSS/inline SVG. No external assets or runtime dependency are added. The neutral specimen navigation remains outside the console.

Pulse keeps the canonical twelve-reading arrays; weekly data remains explicitly illustrative instead of adopting the supplied seven-day series. Chart bars, peak and exact register derive from the same array; reset closes the disclosure and selects the overview rail link. Genuine rail anchors reflect current selection after clicks and hash navigation. Archive separates query, register and inspection. The Daily uses selection/reading-list zones beside a bulletin. Design System and standalone components share native working modules and rail section links. The nearest contrast is Terminal UI: compare the same energy-period task to see LCARS’s continuous coloured navigation bands against a text-command hierarchy.


**Earlier collection finishing pass (superseded by the supplied revision):** broad task elbows carry real navigation. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `ribbon` (entry `lcars` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.lcars` scope.
- Verify any component visually on the Design System page: `showroom/system-lcars.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-ribbon` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Navigation is a continuous structure. Rail segments are real labelled anchors, not decorative numerical buttons.

## Visual grammar

Broad coloured elbows and a continuous side rail connect the available tasks.

## Interaction

Rail segments are real labelled anchors, not decorative numerical buttons. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make each navigation segment lead to a real section. | Fill the rail with decorative numbers that resemble buttons. |
| Rail segments are real labelled anchors, not decorative numerical buttons. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse connects atmosphere, energy, systems and transit advisory to a continuous labelled rail. Archive connects query, collection and inspection zones. The Daily pairs selection and reading-list controls with a bulletin register. Design System links its twelve working studies from the same rail.

The Design System page (`showroom/system-lcars.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Wide bands compete with content on small screens and must become shorter horizontal routes.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-lcars.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 55 |
| Information density | 80 |
| Physical materiality | 20 |
| Visual expressiveness | 80 |
| Geometric abstraction | 95 |
| Chromatic richness | 65 |

## Sources

- [Ars Technica — Chris Foresman interviews Michael Okuda and the Star Trek production team](https://arstechnica.com/gadgets/2016/09/how-star-trek-artists-imagined-the-ipad-23-years-ago/)
- [Wikipedia — LCARS (reference context)](https://en.wikipedia.org/wiki/LCARS)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
