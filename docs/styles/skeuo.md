# Skeuomorphism

**Classification:** Interface paradigm · Graphical interfaces · 2000s–2010s revival
**Family:** Physical & industrial · **Collections:** Foundations
**Specimens:** `showroom/pulse-skeuo.html` · `showroom/daily-skeuo.html` · `showroom/archive-skeuo.html` · `showroom/system-skeuo.html` (all twelve component categories on one page) · `showroom/component-skeuo.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.skeuo`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

## Overview

Digital controls modelled on familiar physical objects and materials.

A design approach that carries familiar characteristics of physical objects into digital interfaces. A notebook, instrument, shelf or switch can suggest both a use and an expected behaviour.

## Design tokens

Single source of truth: the custom-property block `.skeuo` in `assets/specimen.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#75412d` | Accent: selection, primary actions, emphasis |
| `--bg` | `#36352f` | Page background |
| `--edge` | `#8a785d` | Borders, rules, separators |
| `--fg` | `#302a22` | Primary text and foreground |
| `--focus` | `#9d321b` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans',Arial,Helvetica,sans-serif` | Body font stack |
| `--font-display` | `'Lora',Georgia,'Times New Roman',serif` | Display / heading font stack |
| `--on-accent` | `#fff8e9` | Text/icon colour on accent fills |
| `--surface` | `#f7efdc` | Panel / raised surface |

**Palette:** `#754a30`, `#302a22`, `#75412d`, `#f7efdc`

## Typography

- **Body:** `--font` = `'IBM Plex Sans',Arial,Helvetica,sans-serif`
- **Display/headings:** `--font-display` = `'Lora',Georgia,'Times New Roman',serif`
- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.skeuo .wrap{max-width:1236px;margin:0 auto;padding:32px 28px 22px;font-size:14px;line-height:1.45}`; `.skeuo .cabinet{max-width:1180px;margin:0 auto;padding:19px 24px 23px;border:1px solid #34231a;border-radius:12px;background:linear-gradient(180deg,#ffffff17,transparent 11%,transparent 84%,#0005),repeating-linear-gradient(91deg,#3a1f0d12 0 2px,transparent 2px 6px,#5d341d10 6px 8px,transparent 8px 15px),repeating-linear-gradient(89deg,transparent 0 34px,#2c160a0d 34px 37px,transparent 37px 73px),linear-gradient(100deg,#754a30,#a97549 24%,#855334 62%,#694129);box-shadow:0 25px 48px #10120e9c,0 4px 8px #0008,inset 0 1px 2px #c28b5470,inset 0 -3px 4px #271a13,inset 2px 0 3px #8f603d66,inset -2px 0 3px #24170e}`
- Style-specific grids: `.skeuo .masthead{display:grid;grid-template-columns:1fr auto;align-items:center;gap:20px;padding:2px 4px 20px;border-bottom:1px solid #8e856e;box-shadow:0 1px #fff8}`; `.skeuo .instrument-grid{display:grid;grid-template-columns:minmax(0,.87fr) minmax(0,1.13fr);padding-block:26px 23px;gap:0}`; `.skeuo .article-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}`
- Breakpoints: 520px and 850px media queries in the stylesheets; narrow layouts collapse grids to one column.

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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.skeuo` scope.
- Verify any component visually on the Design System page: `showroom/system-skeuo.html`.


## States and feedback

- Style-specific focus rule: `.skeuo :focus-visible{outline:3px solid var(--focus);outline-offset:4px;box-shadow:0 0 0 3px #fff5df}`
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- Style-specific transition/animation rules found: 1. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Material cues should communicate how an object behaves. A switch indicates a binary state; a recessed well suggests a region containing information. The metaphor is a bridge, not an obligation to reproduce every physical limitation.

## Visual grammar

Build recognisable objects rather than a uniform beige skin: wooden cabinets with CSS grain, screwed brushed-metal faceplates, glazed brass-rimmed meters, recessed LCDs with scanlines and seven-segment counters, annunciator lamps, metal key banks, cream index cards and ruled paper. Keep highlights above and to the left, shadows below, and texture away from reading surfaces.

## Interaction

Raised key caps depress when pressed; selected keys stay recessed with a lit indicator dot. A native checkbox becomes a sliding switch with an explicit text status. The temperature dial is a read-only Celsius instrument; labelled unit keys change its digital readout, not the sampled temperature. The energy LCD swaps its seven-segment total and segmented bar chart between the today and week reporting periods. All state changes re-render through the shared action contract, so they stay observable, resettable and synchronised in comparison panes.

## Do and do not

| Do | Do not |
|---|---|
| Make depth correspond to affordance. | Imitate leather stitching without a conceptual purpose. |
| Provide real text labels and native controls. | Require dragging as the only way to operate a dial. |
| Keep materials and lighting coherent. | Make digital reading obey arbitrary physical constraints. |

## Application translations

Pulse pairs a glazed Celsius meter with a recessed energy display in a wooden case. Archive places searchable index cards in a metal drawer beside a ruled record slip. The Daily uses a bound paper folio and bookmark-like save buttons, without page-turn effects.

The Design System page (`showroom/system-skeuo.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-skeuo.html`) render inside one wooden cabinet with a screwed metal faceplate and reset without errors.
- Pulse uses a fixed Celsius scale from −10 to 30 on a glazed analogue dial. Its needle indicates the fixture's 12°C; switching units changes the readout to 54°F without moving the needle. The meter is a display, not a draggable control. The recessed LCD shows the 12-interval daily sample (3.24 kWh total, peak 0.52 kWh at 18:00–20:00) or the 7-day week sample (21.80 kWh, peak 3.65 kWh on Friday); the reporting-period keys swap both the counter and the chart.
- Upper-left highlights and lower contact shadows distinguish wood, metal, paper and glazed displays. Selected keys remain depressed; hover and keyboard focus remain distinct.
- Archive's category, sort and search controls operate the same six fixtures. Record cards sit inside the index drawer; selection reveals a separate paper slip on the inspection desk. There are no decorative drawer handles presented as controls.
- The Daily's folio reflows to a single reading column on narrow screens. Bookmark keys retain explicit save labels and pressed state. No page-flip animation or simulated pagination.
- The Design System renders the twelve component categories as instrument modules inside the same cabinet; each keeps native inputs, labels, dialogs and progress semantics, and the sliding checkbox has an observable text status.
- Materials and illustrations are original CSS and SVG, with no external image, font or runtime dependencies. The cited examples inform the material approach; their screenshots are not redistributed.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 75 |
| Ornamentation | 70 |
| Information density | 60 |
| Physical materiality | 95 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 30 |

## Sources

- [Apple — iOS 7 announcement (2013)](https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/)
- [Apple — iOS 7 UI Transition Guide](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/TransitionGuide/)
- [LogRocket — Skeuomorphism in UX design: examples and practices](https://blog.logrocket.com/ux-design/skeuomorphism-ux-design-examples/)
- [Aesthetics Wiki — Skeuomorphism (community visual overview)](https://aesthetics.fandom.com/wiki/Skeuomorphism)
- [Wikipedia — Skeuomorph](https://en.wikipedia.org/wiki/Skeuomorph)
