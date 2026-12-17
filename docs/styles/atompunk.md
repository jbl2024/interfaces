# Atompunk

**Classification:** Speculative interpretation · 1951 · Festival of Britain crystal patterns
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-atompunk.html` · `showroom/daily-atompunk.html` · `showroom/archive-atompunk.html` · `showroom/system-atompunk.html` (all twelve component categories on one page) · `showroom/component-atompunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.atompunk`; canonical composition profile `orbital` (`assets/study-profiles.js`).

## Overview

Atomic-age industrial forms, analogue instrumentation and mid-century futurism.

A contemporary software interpretation of a fictional 1957 appliance console: a chrome bezel around a teal enamel shell, an analogue thermometer dial, a drum counter, indicator lamps and bakelite keys.

## Design tokens

Single source of truth: the custom-property block `.atompunk` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#b84631` | Accent: selection, primary actions, emphasis |
| `--bg` | `#153a38` | Page background |
| `--edge` | `#52645b` | Borders, rules, separators |
| `--fg` | `#f1e5c7` | Primary text and foreground |
| `--focus` | `#f3be65` | Keyboard focus ring colour |
| `--font` | `'Arial Narrow','Helvetica Neue',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Arial Narrow','Helvetica Neue',Arial,sans-serif` | Display / heading font stack |
| `--font-mono` | `ui-monospace,Menlo,Consolas,monospace` | Monospace stack |
| `--on-accent` | `#f1e5c7` | Text/icon colour on accent fills |
| `--surface` | `#397f7d` | Panel / raised surface |

**Palette:** `#153a38`, `#f1e5c7`, `#397f7d`, `#b84631`, `#f3be65`, `#233d3a`

## Typography

- **Body:** `--font` = `'Arial Narrow','Helvetica Neue',Arial,sans-serif`
- **Display/headings:** `--font-display` = `'Arial Narrow','Helvetica Neue',Arial,sans-serif`
- **Monospace:** `ui-monospace,Menlo,Consolas,monospace`
- Base sizes: specimen body `15px/1.5`; study display text `1.1rem/1.7` (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

- Composition profile: `orbital` (entry `atompunk` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Companion applications load `assets/atompunk.css`, adapted from the standalone Pulse reference. Their `.wrap` has no padding; the chrome surround, enamel shell and cream face provide the enclosure.
- Daily uses a full-width lead story above two editorial columns. Archive pairs a collection browser with an inset record inspector. The Design System groups twelve working component modules; these grids collapse on narrow screens.
- Companion breakpoints: 800px and 620px; narrow layouts collapse collection, edition and component grids to one column.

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

- Per-component styling lives in `assets/atompunk.css`, loaded after the shared specimen and study rules. Cream mechanical keys depress into coral selected states; fields sit in inset cream surfaces, and status lamps accompany text.
- Verify any component visually on the Design System page: `showroom/system-atompunk.html`.


## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single appliance palette**: a dark teal surround, enamel shell and light cream work surfaces. Pulse retains its standalone tokens; companion pages use dark ink (`#233d3a`) and blue focus (`#183f83`) on their light work areas. No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Atomic optimism meets everyday controls. Use atomic motifs as framing, never fabricated scientific data.

## Visual grammar

A fictional 1957 appliance console: chrome bezel, teal enamel shell, analogue dial, drum counter, lamps and bakelite keys.

## Interaction

Use atomic motifs as framing, never fabricated scientific data. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use retro-scientific geometry around reliable labelled readings. | Invent radiation, reactor or scientific measurements for atmosphere. |
| Use atomic motifs as framing, never fabricated scientific data. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse supplies the material reference: chrome surround, teal enamel, cream face, atomic mark and tactile keys. The Daily translates it into an edition receiver with a selection bank and paper reading area. Archive uses separate collection and record inspection compartments. The Design System and single-component page use the same enclosure, fields, keys and textual status lamps. Shared fixtures, reset actions and laboratory messaging remain in `assets/apps.js`.

The Design System page (`showroom/system-atompunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Familiar fictional imagery can imply capabilities the application does not have.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-atompunk.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 55 |
| Information density | 45 |
| Physical materiality | 95 |
| Visual expressiveness | 75 |
| Geometric abstraction | 85 |
| Chromatic richness | 50 |

## Sources

- [Cooper Hewitt, Smithsonian Design Museum — New Designs for the Atomic Age](https://www.cooperhewitt.org/2019/03/05/new-designs-for-the-atomic-age/)
- [The Henry Ford — Pretzel wall clock, attributed to George Nelson](https://www.thehenryford.org/collections/explore/artifact/257021)
- [Wikipedia — Retrofuturism (reference context)](https://en.wikipedia.org/wiki/Retrofuturism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
