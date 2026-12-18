# Ulm School / Systematic Design

**Classification:** Historical reference · 1953–1968 · Ulm School of Design
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-ulm.html` · `showroom/daily-ulm.html` · `showroom/archive-ulm.html` · `showroom/system-ulm.html` (all twelve component categories on one page) · `showroom/component-ulm.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.ulm`; canonical composition profile `wayfinding` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py ulm`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Modular systems, pictograms, functional colour coding and rational layouts.

An airline timetable and the tail of an aircraft have little in common as surfaces for printing. How can a passenger recognise that they belong together? That question brings us close to the work of the Hochschule für Gestaltung in Ulm.

## Design tokens

Resolved custom properties on `body.ulm`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f5f5ef` | Page background |
| `--fg` | `#20282b` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#c8ccc4` | Borders, rules, separators |
| `--accent` | `#146a91` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#d66a28` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Barlow', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--sign2` | `#d66a28` | Style-specific token |

**Palette:** `#f5f5ef`, `#20282b`, `#146a91`, `#d66a28`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#20282b` on `#f5f5ef`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 400 | 74.88px | -2.88px | #20282b |
| `h2` | IBM Plex Sans | 10.8px | 600 | 16.2px | 0.432px | #ffffff |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `.brand` | Barlow | 23.25px | 400 | 36.0375px | normal | #20282b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `.metric` | Barlow | 120px | 400 | 108px | -9.6px | #20282b |
| `button` | IBM Plex Sans | 16px | 600 | 24.8px | normal | #20282b |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #20282b |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #20282b |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #20282b |
| `.summary strong` | Barlow | 22.5px | 700 | 34.875px | normal | #20282b |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #20282b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 42px | 37.5px |
| `.metric` | 120px | 75px | 78px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#20282b` on `#f5f5ef`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 400 | 74.88px | -2.88px | #20282b |
| `h2` | Barlow | 36px | 700 | 41.4px | normal | #20282b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `.brand` | Barlow | 23.25px | 400 | 36.0375px | normal | #20282b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `button` | IBM Plex Sans | 16px | 600 | 24.8px | normal | #20282b |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #20282b |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #20282b |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #20282b |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #20282b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 42px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#20282b` on `#f5f5ef`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 400 | 74.88px | -2.88px | #20282b |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #20282b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `.brand` | Barlow | 23.25px | 400 | 36.0375px | normal | #20282b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `button` | IBM Plex Sans | 16px | 600 | 24.8px | normal | #20282b |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #20282b |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #20282b |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #20282b |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #20282b |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #20282b |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#20282b` on `#f5f5ef`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow | 72px | 400 | 73.44px | -2.88px | #20282b |
| `h2` | Barlow | 15.75px | 600 | 20.475px | 1.26px | #20282b |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #20282b |
| `button` | IBM Plex Sans | 16px | 600 | 24.8px | normal | #20282b |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #20282b |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #20282b |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #20282b |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #20282b |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #20282b |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #20282b |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #20282b |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #20282b |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #20282b |
| `.component-number` | monospace | 18px | 400 | normal | 1.26px | #146a91 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `wayfinding` (entry `ulm` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px · padding 40px | max 1180px · padding 23.04px | max 100% · padding 20px 16px |
| `.bar` | flex · padding 18px 0px 16px · top 10px solid #146a91 | flex · padding 18px 0px 16px · top 10px solid #146a91 | flex · padding 18px 0px 16px · top 10px solid #146a91 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px · padding 40px | max 1180px · padding 23.04px | max 100% · padding 20px 16px |
| `.bar` | flex · padding 18px 0px 16px · top 10px solid #146a91 | flex · padding 18px 0px 16px · top 10px solid #146a91 | flex · padding 18px 0px 16px · top 10px solid #146a91 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px · padding 40px | max 1180px · padding 23.04px | max 100% · padding 20px 16px |
| `.bar` | flex · padding 18px 0px 16px · top 10px solid #146a91 | flex · padding 18px 0px 16px · top 10px solid #146a91 | flex · padding 18px 0px 16px · top 10px solid #146a91 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 22px 0px · bottom 1px solid #929c98 | grid · 2 tracks · gap 16px · padding 22px 0px · bottom 1px solid #929c98 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #929c98 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 | flex · padding 9px 0px 0px · top 1px solid #c8ccc4 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px · padding 40px | max 1180px · padding 23.04px | max 100% · padding 20px 16px |
| `.panel` | padding 15px · top 1px solid #c8ccc4 · bottom 1px solid #c8ccc4 | padding 15px · top 1px solid #c8ccc4 · bottom 1px solid #c8ccc4 | padding 15px · top 1px solid #c8ccc4 · bottom 1px solid #c8ccc4 |
| `.system-grid` | grid · 3 tracks · gap 28px · padding 0px 0px 0px 24px | grid · 2 × 332.969px · gap 24px · padding 0px 0px 0px 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px 0px · top 5px solid #20282b | padding 24px 22px · top 5px solid #20282b | padding 22px 0px · top 5px solid #20282b |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #c8ccc4 | flex · padding 14px 0px · bottom 1px solid #c8ccc4 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #c8ccc4 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-ulm.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px/600 · #20282b on #ffffff · border 1px solid #20282b · radius 2px · padding 7.5px 15px |
| Actions | `Disabled button` | IBM Plex Sans 16px/600 · #20282b on #ffffff · border 1px solid #20282b · radius 2px · padding 7.5px 15px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #20282b on #ffffff · border 1px solid #c8ccc4 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #20282b on #ffffff · border 1px solid #c8ccc4 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #20282b on #ffffff · accent-color #146a91 |
| Navigation | `Nav button` | IBM Plex Sans 16px/600 · #ffffff on #146a91 · border 1px solid #146a91 · radius 2px · padding 7.5px 15px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px/600 · #ffffff on #146a91 · border 1px solid #146a91 · radius 2px · padding 7.5px 15px |
| Data table | `Table` | IBM Plex Sans 13.5px · #20282b |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #20282b · border bottom 1px solid #c8ccc4 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #20282b · border bottom 1px solid #c8ccc4 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #20282b on #ffffff · border 1px solid #c8ccc4 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #20282b on #ffffff · border 2px solid #c8ccc4 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #20282b · accent-color #146a91 |
| Progress | `Range input` | IBM Plex Sans 16px · #20282b on #ffffff · border 1px solid #c8ccc4 · accent-color #146a91 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #20282b · border 1px solid #c8ccc4 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #20282b |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #20282b · border bottom 1px solid #c8ccc4 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #20282b |
| Search | `Search input` | IBM Plex Sans 16px · #20282b on #ffffff · border 1px solid #c8ccc4 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#d66a28` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#d66a28` solid 3px, offset 4px |
| The Daily | `input` “” | `#d66a28` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#d66a28` solid 3px, offset 4px |
| Archive | `a` “01 Query” | `#d66a28` solid 3px, offset 4px |
| Archive | `a` “02 Collection” | `#d66a28` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#d66a28` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#d66a28` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#ffffff`, text `#20282b` | bg `#eef3f5`, text `#20282b` |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#20282b` | bg `#eef3f5`, text `#20282b` |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#20282b` | bg `#eef3f5`, text `#20282b` |
| Design System | `button` “Continue” | bg `#ffffff`, text `#20282b` | bg `#eef3f5`, text `#20282b` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “°C” | `#146a91` | `#ffffff` | none |
| Design System | `button` “Overview” | `#146a91` | `#ffffff` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#20282b` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `#f5f5ef` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
- **Archive:** 0 of 86 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Consider how far away the reader stands. A mark that has to register across an airfield can occupy most of a tail fin. On a timetable, destinations and departure times need the space. The designer has to decide which relationships will survive that change of scale. This is the aspect of systematic design we chose to explore in software.

## Visual grammar

Our Pulse uses a blue vertical line to connect dark heading strips. A disc, a lightning bolt and a stack of stripes distinguish three destinations. Each sign changes colour as it moves from a pale link to a dark strip. Its outline still identifies the destination. These simple shapes were drawn for the application.

Barlow headings and IBM Plex Sans labels give the route a different rhythm from the readings. The large, lightly weighted temperature is easy to pick out between the heavier bands.

## Interaction

Choose **02 Energy** beside the orange bolt in the contents. The same bolt appears in white beside the section heading, confirming where you landed. A filled button shows which period the chart covers.

## Do and do not

| Do | Do not |
|---|---|
| Repeat the outline of each destination sign at its heading. | Ask colour alone to distinguish a route or state. |
| Keep destination numbers stable when moving a stop. | Renumber a heading without changing its index link. |
| Reserve the large light numerals for readings. | Give sign labels the same scale as temperatures. |

## Application translations

Pulse puts systems first in the main column even though its index starts with weather. The numbers identify destinations, so a visitor can jump directly to a reading. In Archive the route follows the work more closely. Query, collection and record take the reader from a filter to a particular document.

The Daily keeps filters and a story count beside a blue line. Open a story and the article occupies the same side of the line as the numbered list it replaces. The Design System pairs a numbered index with twelve demonstrations, each beginning at a heavy horizontal rule.

The Design System page (`showroom/system-ulm.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A repeat visitor can find Energy by its bolt before reading a word. Stripes are a less obvious sign for systems. Without the adjacent label they could just as easily suggest a menu. The difference is a useful test of how much work a pictogram can actually do.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-ulm.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 25 |
| Information density | 75 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 85 |
| Chromatic richness | 50 |

## Sources

- [HfG-Archiv Ulm, Museum Ulm — History of the school and the Ulm Model](https://hfg-archiv.museumulm.de/en/the-hfg-archive/history/)
- [HfG-Archiv Ulm — Erscheinungsbild der Lufthansa, 1962, publication index §4.1.4, p. 80 (PDF, German)](https://hfg-archiv.museumulm.de/wp-content/uploads/2022/07/li_03_ulm-und-output-neu-2022.pdf#page=80)
