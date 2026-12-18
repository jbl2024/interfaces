# Art Deco

**Classification:** Historical reference · 1925 · Paris exhibition
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-art-deco.html` · `showroom/daily-art-deco.html` · `showroom/archive-art-deco.html` · `showroom/system-art-deco.html` (all twelve component categories on one page) · `showroom/component-art-deco.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.art-deco`; canonical composition profile `ceremony` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py art-deco`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Stepped geometry, symmetry, ornamental rules and architectural lettering.

A skyscraper just over two metres tall could fit in a living room. Paul Frankl built his Skyscraper bookcase around 1927 out of maple and Bakelite. The shelves rise in steps, leaving a little roof terrace at the end of each run of books.

## Design tokens

Resolved custom properties on `body.art-deco`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `art-deco.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ded6c2` | Page background |
| `--fg` | `#203b3e` | Primary text and foreground |
| `--surface` | `#fff5df` | Panel / raised surface |
| `--edge` | `#ae9671` | Borders, rules, separators |
| `--accent` | `#2c5654` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff5df` | Text/icon colour on accent fills |
| `--focus` | `#197b92` | Keyboard focus ring colour |
| `--font` | `'Avenir Next','Century Gothic',Futura,'Trebuchet MS',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Avenir Next','Century Gothic',Futura,'Trebuchet MS',Arial,sans-serif` | Display / heading font stack |
| `--copper` | `#b67d50` | Style-specific token |
| `--deep` | `#173638` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.23'/%3E%3C/svg%3E")` | Style-specific token |
| `--ink` | `#203b3e` | Style-specific token |
| `--ivory` | `#fff5df` | Style-specific token |
| `--jade` | `#2c5654` | Style-specific token |
| `--muted` | `#665d4d` | Style-specific token |
| `--oxide` | `#a13e2c` | Style-specific token |
| `--paper` | `#f0e5cd` | Style-specific token |
| `--rule` | `#ae9671` | Style-specific token |
| `--shadow` | `#6e6656` | Style-specific token |

**Palette:** `#182b2b`, `#f4e3b2`, `#dcc586`, `#223b39`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Avenir Next stack, text `#203b3e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 38px | 500 | 41.8px | normal | #203b3e |
| `h2` | Avenir Next | 13px | 800 | 18.2px | 2.47px | #203b3e |
| `h3` | Avenir Next | 10px | 700 | 11px | 1.8px | #793022 |
| `p` | Avenir Next | 11px | 400 | 16.5px | normal | #793022 |
| `.brand` | Avenir Next | 23.25px | 400 | 33.7125px | normal | #203b3e |
| `button` | Avenir Next | 12px | 700 | 14.4px | normal | #fff5df |
| `table` | Avenir Next | 11px | 400 | 15.95px | normal | #203b3e |
| `th` | Avenir Next | 11px | 700 | 15.95px | normal | #203b3e |
| `td` | Avenir Next | 11px | 400 | 15.95px | normal | #203b3e |
| `summary` | Avenir Next | 11px | 700 | 15.95px | normal | #203b3e |
| `.footer` | Avenir Next | 10.8px | 400 | 15.66px | normal | #203b3e |
| `.notice` | Avenir Next | 12px | 400 | 17.4px | normal | #793022 |
| `.peak` | Avenir Next | 15px | 400 | 21.75px | normal | #203b3e |
| `.reset` | Avenir Next | 10px | 800 | 14.5px | 1.3px | #203b3e |
| `.notice-toggle` | Avenir Next | 11px | 400 | 15.95px | normal | #203b3e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h2` | 13px | 13px | 12px |
| `.reset` | 10px | 10px | 9px |

### The Daily

Body: `15px/21.75px` Avenir Next stack, text `#203b3e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 38px | 500 | 41.8px | normal | #203b3e |
| `h2` | Avenir Next | 13px | 800 | 18.2px | 2.47px | #203b3e |
| `p` | Avenir Next | 10px | 400 | 16px | 1.2px | #665d4d |
| `.brand` | Avenir Next | 23.25px | 400 | 33.7125px | normal | #203b3e |
| `button` | Avenir Next | 11px | 400 | 14.3px | 0.77px | #203b3e |
| `input` | Avenir Next | 13px | 400 | normal | normal | #203b3e |
| `select` | Avenir Next | 13px | 400 | normal | normal | #203b3e |
| `label` | Avenir Next | 12px | 400 | 17.4px | normal | #203b3e |
| `.footer` | Avenir Next | 10.8px | 400 | 15.66px | normal | #203b3e |
| `.reset` | Avenir Next | 11px | 800 | 14.3px | 0.77px | #203b3e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 38px | 38px | 31px |
| `h2` | 13px | 13px | 12px |

### Archive

Body: `15px/21.75px` Avenir Next stack, text `#203b3e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 38px | 500 | 41.8px | normal | #203b3e |
| `h2` | Avenir Next | 13px | 800 | 18.2px | 2.47px | #203b3e |
| `p` | Avenir Next | 10px | 400 | 16px | 1.2px | #665d4d |
| `.brand` | Avenir Next | 23.25px | 400 | 33.7125px | normal | #203b3e |
| `.kicker` | Avenir Next | 10px | 400 | 16px | 1.2px | #665d4d |
| `button` | Avenir Next | 11px | 400 | 14.3px | 0.77px | #203b3e |
| `input` | Avenir Next | 13px | 400 | normal | normal | #203b3e |
| `select` | Avenir Next | 13px | 400 | normal | normal | #203b3e |
| `label` | Avenir Next | 12px | 400 | 17.4px | normal | #203b3e |
| `.footer` | Avenir Next | 10.8px | 400 | 15.66px | normal | #203b3e |
| `.notice` | Avenir Next | 12px | 400 | 17.4px | normal | #203b3e |
| `.reset` | Avenir Next | 11px | 800 | 14.3px | 0.77px | #203b3e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 38px | 38px | 31px |
| `h2` | 13px | 13px | 12px |

### Design System

Body: `15px/21.75px` Avenir Next stack, text `#203b3e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 38px | 500 | 41.8px | normal | #203b3e |
| `h2` | Avenir Next | 13px | 800 | 18.2px | 1.56px | #203b3e |
| `p` | Avenir Next | 10px | 400 | 16px | 1.2px | #665d4d |
| `.brand` | Avenir Next | 23.25px | 400 | 33.7125px | normal | #203b3e |
| `button` | Avenir Next | 11px | 400 | 14.3px | 0.77px | #203b3e |
| `input` | Avenir Next | 13px | 400 | normal | normal | #203b3e |
| `select` | Avenir Next | 13px | 400 | normal | normal | #203b3e |
| `table` | Avenir Next | 13px | 400 | 18.85px | normal | #203b3e |
| `th` | Avenir Next | 13px | 700 | 18.85px | normal | #203b3e |
| `td` | Avenir Next | 13px | 400 | 18.85px | normal | #203b3e |
| `.badge` | Avenir Next | 12px | 400 | 17.4px | normal | #203b3e |
| `.state` | Avenir Next | 11.7px | 400 | 16.965px | normal | #203b3e |
| `summary` | Avenir Next | 15px | 400 | 21.75px | normal | #203b3e |
| `label` | Avenir Next | 15px | 400 | 22.5px | normal | #203b3e |
| `.footer` | Avenir Next | 10.8px | 400 | 15.66px | normal | #203b3e |
| `.reset` | Avenir Next | 11px | 800 | 14.3px | 0.77px | #203b3e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 38px | 38px | 31px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `ceremony` (entry `art-deco` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 2 × 160px · gap 14px · padding 3px 0px 13px · bottom 4px double #ae9671 |
| `.bar` | max 44px · top 1px solid #264d46 | max 44px · top 1px solid #264d46 | max 44px · top 1px solid #264d46 |
| `.weather` | flex · padding 16px 10px 15px · top 1px solid #254a47 · bottom 1px solid #254a47 | flex · padding 16px 10px 15px · top 1px solid #254a47 · bottom 1px solid #254a47 | grid · 2 × 150px · gap 4px · padding 14px · top 1px solid #254a47 · bottom 1px solid #254a47 |
| `.energy` | padding 0px 19px 18px | padding 0px 13px 18px | padding 15px 0px 17px · top 4px double #ae9671 |
| `.panel` | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 5px · top 1px solid #153637 · bottom 1px solid #153637 |
| `.footer` | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 2 × 160px · gap 14px · padding 3px 0px 13px · bottom 4px double #ae9671 |
| `.panel` | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 5px · top 1px solid #153637 · bottom 1px solid #153637 |
| `.footer` | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 2 × 160px · gap 14px · padding 3px 0px 13px · bottom 4px double #ae9671 |
| `.panel` | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 5px · top 1px solid #153637 · bottom 1px solid #153637 |
| `.data-row` | flex · padding 20px 0px · bottom 1px solid #ae9671 | flex · padding 20px 0px · bottom 1px solid #ae9671 | flex · padding 20px 0px · bottom 1px solid #ae9671 |
| `.footer` | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 3 tracks · gap 12px · padding 3px 4px 19px · bottom 4px double #ae9671 | grid · 2 × 160px · gap 14px · padding 3px 0px 13px · bottom 4px double #ae9671 |
| `.panel` | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 9px · top 1px solid #153637 · bottom 1px solid #153637 | padding 5px · top 1px solid #153637 · bottom 1px solid #153637 |
| `.footer` | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px | flex · padding 13px 0px 0px |
| `.component-demo` | padding 25px 0px · bottom 4px double #ae9671 | padding 25px 0px · bottom 4px double #ae9671 | padding 25px 0px · bottom 4px double #ae9671 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-art-deco.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Avenir Next 11px · #203b3e · image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)) · border 1px solid #876d4e · padding 8px 13px |
| Actions | `Disabled button` | Avenir Next 11px · #203b3e · image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)) · border 1px solid #876d4e · padding 8px 13px · opacity 0.55 |
| Form validation | `Text input` | Avenir Next 13px · #203b3e on #fff5df · border 1px solid #83684d · padding 9px 10px |
| Selection | `Select` | Avenir Next 13px · #203b3e on #fff5df · border 1px solid #83684d · padding 9px 10px |
| Binary state | `Checkbox` | Avenir Next 15px · #203b3e on #fff5df · accent-color #2c5654 |
| Navigation | `Nav button` | Avenir Next 11px · #fff5df · image linear-gradient(rgb(56, 96, 90), rgb(30, 65, 65)) · border 1px solid #254745 · padding 8px 13px |
| Navigation | `Pressed nav button` | Avenir Next 11px · #fff5df · image linear-gradient(rgb(56, 96, 90), rgb(30, 65, 65)) · border 1px solid #254745 · padding 8px 13px |
| Data table | `Table` | Avenir Next 13px · #203b3e |
| Data table | `Header cell` | Avenir Next 13px/700 · #203b3e · border bottom 1px solid #bcae91 · padding 5px |
| Data table | `Body cell` | Avenir Next 13px · #203b3e · border bottom 1px solid #bcae91 · padding 5px |
| Notification | `Alert panel` | Avenir Next 15px · #203b3e on #fff5df · border 1px solid #ae9671 · padding 14px |
| Modal dialog | `Dialog (opened)` | Avenir Next 15px · #203b3e on #f0e5cd · border 4px double #ae9671 · padding 25px |
| Progress | `Progress bar` | Avenir Next 15px · #203b3e · accent-color #2c5654 |
| Progress | `Range input` | Avenir Next 15px · #203b3e on #fff5df · border 1px solid #ae9671 · accent-color #2c5654 |
| Status indicators | `Badge` | Avenir Next 12px · #203b3e · border 1px solid #ae9671 · padding 5px 8px |
| Status indicators | `Status indicator` | Avenir Next 11.7px · #203b3e |
| Disclosure | `Disclosure` | Avenir Next 15px · #203b3e · border bottom 1px solid #ae9671 · padding 12px 0px |
| Disclosure | `Summary` | Avenir Next 15px · #203b3e |
| Search | `Search input` | Avenir Next 13px · #203b3e on #fff5df · border 1px solid #83684d · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#197b92` solid 3px, offset 5px |
| Pulse | `button` “°F” | `#197b92` solid 3px, offset 4px |
| The Daily | `input` “” | `#197b92` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#197b92` solid 3px, offset 4px |
| Archive | `input` “” | `#197b92` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#197b92` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#197b92` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#197b92` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#fff5df`, shadow rgba(14, 39, 39, 0.267) 0px 1px 2px 0px inset, image data:image/svg+xml texture (inline) | bg `transparent`, text `#fff5df`, shadow rgba(14, 39, 39, 0.267) 0px 1px 2px 0px inset, image data:image/svg+xml texture (inline), filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#203b3e`, image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)) | bg `transparent`, text `#203b3e`, image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)), filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#203b3e`, image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)) | bg `transparent`, text `#203b3e`, image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)), filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#203b3e`, image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)) | bg `transparent`, text `#203b3e`, image linear-gradient(rgb(251, 237, 208), rgb(225, 205, 168)), filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#fff5df`, shadow rgba(14, 39, 39, 0.267) 0px 1px 2px 0px inset, image data:image/svg+xml texture (inline), marker none |
| Pulse | `button` “Today” | bg `transparent`, text `#fff5df`, shadow rgba(14, 39, 39, 0.267) 0px 1px 2px 0px inset, image data:image/svg+xml texture (inline), marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#fff5df`, image linear-gradient(rgb(56, 96, 90), rgb(30, 65, 65)), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#203b3e` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 192 elements transition, 0 animate.
- **The Daily:** 0 of 61 elements transition, 0 animate.
- **Archive:** 0 of 87 elements transition, 0 animate.
- **Design System:** 0 of 164 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A measured sequence of entrances. Ornament marks thresholds; controls remain plainly labelled.

## Visual grammar

A stepped jade surround frames ivory reading bays, copper rules and architectural lettering.

## Interaction

Ornament marks thresholds; controls remain plainly labelled. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use stepped rules to mark a change in hierarchy. | Use gold decoration as a substitute for readable contrast. |
| Ornament marks thresholds; controls remain plainly labelled. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse balances weather, electricity and services in three ruled bays. Archive pairs a record register with an inspection slip. The Daily places a centred lead above a three-column digest. Design System presents twelve numbered studies with a working section index.

The Design System page (`showroom/system-art-deco.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Wide tracking and formal spacing are expensive on narrow screens; allow headings to wrap.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-art-deco.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 65 |
| Information density | 35 |
| Physical materiality | 45 |
| Visual expressiveness | 65 |
| Geometric abstraction | 90 |
| Chromatic richness | 25 |

## Sources

- [V&A — Art Deco in the home](https://www.vam.ac.uk/articles/art-deco-in-the-home)
- [Metropolitan Museum of Art — Art Deco Paris](https://www.metmuseum.org/exhibitions/listings/2004/art-deco-paris)
- [Wikipedia — Art Deco (reference context)](https://en.wikipedia.org/wiki/Art_Deco)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
