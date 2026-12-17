# Neo-Brutalism

**Classification:** Contemporary aesthetic · 2023 · Neubrutalism in web design
**Family:** Digital-native · **Collections:** Foundations
**Specimens:** `showroom/pulse-brutal.html` · `showroom/daily-brutal.html` · `showroom/archive-brutal.html` · `showroom/system-brutal.html` (all twelve component categories on one page) · `showroom/component-brutal.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.brutal`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

## Overview

Heavy outlines, high-contrast colour, bold typography and hard-edged shadows.

A contemporary web aesthetic that uses assertive borders, strong type, abrupt colour contrast and deliberately visible controls. Unlike deliberately raw web brutalism, this interpretation is designed to be playful and usable.

## Design tokens

Single source of truth: the custom-property block `.brutal` in `assets/specimen.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#c7b5ee` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f5de78` | Page background |
| `--edge` | `#151515` | Borders, rules, separators |
| `--fg` | `#151515` | Primary text and foreground |
| `--focus` | `#1b39c4` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo Black', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#151515` | Text/icon colour on accent fills |
| `--surface` | `#fffdf4` | Panel / raised surface |

**Palette:** `#f5de78`, `#151515`, `#c7b5ee`, `#fffdf4`

## Typography

- **Body:** `--font` = `'Space Grotesk', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Archivo Black', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** unequal graphic blocks, hard geometry, explicit action. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Style-specific grids: `.brutal .pulse-layout{display:grid;grid-template-columns:1fr 1fr;gap:1rem}`; `.brutal .article-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.brutal` scope.
- Verify any component visually on the Design System page: `showroom/system-brutal.html`.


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

The interface should have presence. Expose boundaries and affordances rather than hiding them behind subtle surfaces. Visual intensity must still be edited: a page in which everything shouts offers no hierarchy.

## Visual grammar

Use thick dark outlines, a limited high-contrast palette, bold grotesque typography, flat fills and hard offset shadows. Combine large graphic blocks with smaller factual labels. Use an irregular yet legible composition.

## Interaction

Buttons depress into their offset shadows when activated. Selection has a distinct fill and text indication. Focus needs its own outline; do not rely on bright colours alone. Keep motion quick and spatially consistent.

## Do and do not

| Do | Do not |
|---|---|
| Give the primary action unmistakable weight. | Equate brutalism with broken usability. |
| Reserve the loudest colour for a clear purpose. | Apply a heavy shadow to every line of text. |
| Keep borders, shadows and pressed states consistent. | Use low contrast pastel combinations without checking readability. |

## Application translations

Pulse frames the lead metric like a poster and puts system alerts in an explicit block. Archive favours chunky catalogue entries and a highly visible search field. The Daily gives the lead story a bold graphic enclosure.

The Design System page (`showroom/system-brutal.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-brutal.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 25 |
| Information density | 65 |
| Physical materiality | 10 |
| Visual expressiveness | 90 |
| Geometric abstraction | 80 |
| Chromatic richness | 65 |

## Sources

- [Nielsen Norman Group — Neobrutalism](https://www.nngroup.com/articles/neobrutalism/)
- [Nielsen Norman Group — Brutalism and Antidesign](https://www.nngroup.com/articles/brutalism-antidesign/)
- [Wikipedia — Brutalist architecture (architectural background; not the web aesthetic)](https://en.wikipedia.org/wiki/Brutalist_architecture)
