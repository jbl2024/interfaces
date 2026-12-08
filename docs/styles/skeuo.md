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
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Lora', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--on-accent` | `#fff8e9` | Text/icon colour on accent fills |
| `--surface` | `#f7efdc` | Panel / raised surface |

**Palette:** `#754a30`, `#302a22`, `#75412d`, `#f7efdc`

## Typography

- **Body:** `--font` = `'IBM Plex Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Lora', Georgia, 'Times New Roman', serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** the reference bench extends to every component. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.retro .wrap,.skeuo .wrap{margin:5px auto;max-width:calc(100% - 10px)}`; `.skeuo .wrap{max-width:1100px;margin:24px auto;padding:clamp(18px,4vw,42px);border:8px solid #583824;border-radius:12px;background:repeating-linear-gradient(1deg,transparent 0 3px,#30170824 4px,transparent 6px 11px),linear-gradient(100deg,#754a30,#a97549 24%,#855334 62%,#694129);box-shadow:inset 0 2px 2px #e6b98390,inset 0 -3px 4px #27190e,0 12px 24px #0005;color:#fff4db}`
- Style-specific grids: `.skeuo .pulse-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:20px;align-items:stretch}`; `.skeuo .archive-layout{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:22px;align-items:start}`; `.skeuo .article-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.skeuo` scope.
- Verify any component visually on the Design System page: `showroom/system-skeuo.html`.


## States and feedback

- Style-specific focus rule: `.skeuo :focus-visible{outline:3px solid #a62f17;outline-offset:4px;box-shadow:0 0 0 3px #fff5df}`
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

Material cues should communicate how an object behaves. A switch indicates a binary state; a recessed well suggests a region containing information. The metaphor is a bridge, not an obligation to reproduce every physical limitation.

## Visual grammar

Build recognisable objects rather than a uniform beige skin: wood enclosures, glazed brass-rimmed meters, metal key banks and cream index cards. Keep highlights above and to the left, shadows below, and texture away from reading surfaces.

## Interaction

Raised keys depress when pressed; selected keys stay recessed. A native checkbox becomes a sliding switch with an explicit text status. The temperature dial is a read-only Celsius instrument; labelled unit buttons change its numerical readout, not the sampled temperature.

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

- Pulse uses a fixed Celsius scale from −10 to 30. Its needle indicates the fixture's 12°C; switching units changes the readout to 54°F without moving the needle. The meter is a display, not a draggable control.
- Upper-left highlights and lower contact shadows distinguish wood cases, metal trays, paper and glazed displays. Selected keys remain depressed; hover and keyboard focus remain distinct.
- Archive's category and sort controls operate the same six fixtures. Record cards sit inside a drawer; selection reveals a separate paper slip. There are no decorative drawer handles presented as controls.
- The Daily's folio reflows to a single reading column on narrow screens. Bookmark buttons retain explicit save labels and pressed state. No page-flip animation or simulated pagination.
- Component examples retain native inputs, labels, dialogs and progress semantics. The sliding checkbox has an observable text status and works with Space.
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
