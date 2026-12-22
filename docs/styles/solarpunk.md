# Solarpunk

**Classification:** Speculative interpretation · 2018 · English edition of the Solarpunk anthology
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-solarpunk.html` · `showroom/daily-solarpunk.html` · `showroom/archive-solarpunk.html` · `showroom/system-solarpunk.html` (all twelve component categories on one page) · `showroom/component-solarpunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.solarpunk`; canonical composition profile `environment` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py solarpunk`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

An illustrated neighbourhood almanac with one household meter.

It’s raining in Northbank. On either side of the glasshouse, solar panels tilt towards the light. One household has used 3.24 kWh of electricity today. How much of it came from those roofs?

## Design tokens

Resolved custom properties on `body.solarpunk`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `solarpunk.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e2e8d3` | Page background |
| `--fg` | `#214d3d` | Primary text and foreground |
| `--surface` | `#f5efd9` | Panel / raised surface |
| `--edge` | `#acb69a` | Borders, rules, separators |
| `--accent` | `#214d3d` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#f5efd9` | Text/icon colour on accent fills |
| `--focus` | `#a64e32` | Keyboard focus ring colour |
| `--font` | `'Trebuchet MS',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif` | Display / heading font stack |
| `--clay` | `#a64e32` | Style-specific token |
| `--fern` | `#7e965b` | Style-specific token |
| `--gold` | `#e4b85e` | Style-specific token |
| `--ink` | `#214d3d` | Style-specific token |
| `--line` | `#acb69a` | Style-specific token |
| `--paper` | `#f5efd9` | Style-specific token |
| `--sans` | `'Trebuchet MS',Arial,sans-serif` | Style-specific token |
| `--serif` | `'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif` | Style-specific token |
| `--teal` | `#44796c` | Style-specific token |

**Palette:** `#f5efd9`, `#214d3d`, `#44796c`, `#a64e32`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Trebuchet MS stack, text `#214d3d` on `#e2e8d3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Iowan Old Style | 54px | 400 | 51.3px | -3px | #214d3d |
| `h2` | Iowan Old Style | 48px | 400 | 48.96px | -1.3px | #214d3d |
| `h3` | Iowan Old Style | 25px | 400 | normal | normal | #a64e32 |
| `p` | Trebuchet MS | 15px | 400 | 21.75px | normal | #214d3d |
| `.brand` | Iowan Old Style | 54px | 400 | 51.3px | -3px | #214d3d |
| `button` | Trebuchet MS | 13px | 700 | 18.85px | normal | #f5efd9 |
| `table` | Trebuchet MS | 12px | 400 | 17.4px | normal | #214d3d |
| `th` | Trebuchet MS | 12px | 700 | 17.4px | normal | #214d3d |
| `td` | Trebuchet MS | 12px | 400 | 17.4px | normal | #214d3d |
| `.state` | Trebuchet MS | 10px | 700 | normal | 0.6px | #214d3d |
| `summary` | Trebuchet MS | 12px | 700 | 17.4px | normal | #214d3d |
| `.footer` | Trebuchet MS | 11px | 400 | 15.95px | normal | #49634a |
| `.notice` | Trebuchet MS | 12px | 400 | 17.4px | normal | #214d3d |
| `.reset` | Trebuchet MS | 12px | 700 | 17.4px | normal | #214d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 54px | 54px | 44px |
| `h2` | 48px | 29.184px | 31px |
| `.brand` | 54px | 54px | 44px |

### The Daily

Body: `15px/21.75px` Trebuchet MS stack, text `#214d3d` on `#e2e8d3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Iowan Old Style | 48px | 400 | 45.6px | -2px | #214d3d |
| `h2` | Iowan Old Style | 29px | 400 | 31.9px | -0.7px | #214d3d |
| `p` | Trebuchet MS | 12px | 400 | normal | normal | #49634a |
| `.brand` | Iowan Old Style | 48px | 400 | 45.6px | -2px | #214d3d |
| `button` | Trebuchet MS | 12px | 700 | 15.6px | normal | #214d3d |
| `input` | Trebuchet MS | 13px | 400 | normal | normal | #214d3d |
| `select` | Trebuchet MS | 13px | 400 | normal | normal | #214d3d |
| `label` | Trebuchet MS | 12px | 400 | normal | normal | #214d3d |
| `.footer` | Trebuchet MS | 11px | 400 | 15.95px | normal | #49634a |
| `.reset` | Trebuchet MS | 12px | 700 | 15.6px | normal | #214d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 48px | 34px | 34px |
| `h2` | 29px | 29px | 26px |
| `.brand` | 48px | 34px | 34px |

### Archive

Body: `15px/21.75px` Trebuchet MS stack, text `#214d3d` on `#e2e8d3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Iowan Old Style | 48px | 400 | 45.6px | -2px | #214d3d |
| `h2` | Iowan Old Style | 29px | 400 | 31.9px | -0.7px | #214d3d |
| `p` | Trebuchet MS | 11px | 400 | 16.5px | 0.55px | #57764d |
| `.brand` | Iowan Old Style | 48px | 400 | 45.6px | -2px | #214d3d |
| `.kicker` | Trebuchet MS | 11px | 400 | 16.5px | 0.55px | #57764d |
| `button` | Trebuchet MS | 12px | 700 | 15.6px | normal | #214d3d |
| `input` | Trebuchet MS | 13px | 400 | normal | normal | #214d3d |
| `select` | Trebuchet MS | 13px | 400 | normal | normal | #214d3d |
| `label` | Trebuchet MS | 12px | 400 | normal | normal | #214d3d |
| `.footer` | Trebuchet MS | 11px | 400 | 15.95px | normal | #49634a |
| `.notice` | Trebuchet MS | 14px | 400 | 21px | normal | #214d3d |
| `.reset` | Trebuchet MS | 12px | 700 | 15.6px | normal | #214d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 48px | 34px | 34px |
| `h2` | 29px | 29px | 26px |
| `.brand` | 48px | 34px | 34px |

### Design System

Body: `15px/21.75px` Trebuchet MS stack, text `#214d3d` on `#e2e8d3`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Iowan Old Style | 48px | 400 | 45.6px | -2px | #214d3d |
| `h2` | Iowan Old Style | 29px | 400 | 31.9px | -0.7px | #214d3d |
| `p` | Trebuchet MS | 12px | 400 | 18px | normal | #49634a |
| `.brand` | Iowan Old Style | 48px | 400 | 45.6px | -2px | #214d3d |
| `button` | Trebuchet MS | 12px | 700 | 15.6px | normal | #214d3d |
| `input` | Trebuchet MS | 13px | 400 | normal | normal | #214d3d |
| `select` | Trebuchet MS | 13px | 400 | normal | normal | #214d3d |
| `table` | Trebuchet MS | 13px | 400 | 19.5px | normal | #214d3d |
| `th` | Trebuchet MS | 13px | 700 | 19.5px | normal | #214d3d |
| `td` | Trebuchet MS | 13px | 400 | 19.5px | normal | #214d3d |
| `.badge` | Trebuchet MS | 12px | 400 | normal | normal | #214d3d |
| `.state` | Trebuchet MS | 10px | 400 | 15px | normal | #214d3d |
| `summary` | Trebuchet MS | 12px | 700 | 17.4px | normal | #214d3d |
| `label` | Trebuchet MS | 13px | 400 | 19.5px | normal | #214d3d |
| `.footer` | Trebuchet MS | 11px | 400 | 15.95px | normal | #49634a |
| `.reset` | Trebuchet MS | 12px | 700 | 15.6px | normal | #214d3d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 48px | 34px | 34px |
| `h2` | 29px | 29px | 27px |
| `.brand` | 48px | 34px | 34px |

System stacks from the supplied design: Iowan Old Style, Palatino Linotype, Palatino and Georgia for headings; Trebuchet MS and Arial for labels and body. Rendering varies with installed fonts. No fonts are preloaded by these entries or requested externally.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `environment` (entry `solarpunk` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d |
| `.identity` | flex | flex | flex |
| `.weather` | padding 9px 0px 8px | padding 9px 0px 8px | block flow |
| `.energy` | block flow | block flow | block flow |
| `.lower` | grid · 2 tracks · gap 30px · padding 17px 0px 0px · top 3px double #214d3d | grid · 2 tracks · gap 22px · padding 17px 0px 0px · top 3px double #214d3d | grid · 1 × 346px · gap 20px · padding 17px 0px 0px · top 3px double #214d3d |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d |
| `.identity` | flex | flex | flex |
| `.footer` | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d |
| `.identity` | flex | flex | flex |
| `.data-row` | flex · padding 20px 0px · bottom 1px solid #acb69a | flex · padding 20px 0px · bottom 1px solid #acb69a | flex · padding 20px 0px · bottom 1px solid #acb69a |
| `.footer` | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d | flex · padding 0px 0px 16px · bottom 1px solid #214d3d |
| `.identity` | flex | flex | flex |
| `.panel` | block flow | block flow | block flow |
| `.footer` | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a | flex · padding 12px 0px 0px · top 1px solid #acb69a |
| `.component-demo` | padding 24px 0px · bottom 1px solid #acb69a | padding 24px 0px · bottom 1px solid #acb69a | padding 24px 0px · bottom 1px solid #acb69a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-solarpunk.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Trebuchet MS 12px/700 · #214d3d · border 1px solid #214d3d · radius 100px · padding 8px 15px |
| Actions | `Disabled button` | Trebuchet MS 12px/700 · #214d3d · border 1px solid #214d3d · radius 100px · padding 8px 15px · opacity 0.55 |
| Form validation | `Text input` | Trebuchet MS 13px · #214d3d on #fcf8e9 · border 1px solid #8da288 · radius 5px · padding 9px 10px |
| Selection | `Select` | Trebuchet MS 13px · #214d3d on #fcf8e9 · border 1px solid #8da288 · radius 5px · padding 9px 10px |
| Binary state | `Checkbox` | Trebuchet MS 13px · #214d3d on #f5efd9 · accent-color #214d3d |
| Navigation | `Nav button` | Trebuchet MS 12px/700 · #f5efd9 on #214d3d · border 1px solid #214d3d · radius 100px · padding 8px 15px |
| Navigation | `Pressed nav button` | Trebuchet MS 12px/700 · #f5efd9 on #214d3d · border 1px solid #214d3d · radius 100px · padding 8px 15px |
| Data table | `Table` | Trebuchet MS 13px · #214d3d |
| Data table | `Header cell` | Trebuchet MS 13px/700 · #214d3d · border bottom 1px solid #acb69a · padding 9px 5px |
| Data table | `Body cell` | Trebuchet MS 13px · #214d3d · border bottom 1px solid #acb69a · padding 9px 5px |
| Notification | `Alert panel` | Trebuchet MS 15px · #214d3d |
| Modal dialog | `Dialog (opened)` | Trebuchet MS 15px · #214d3d on #f5efd9 · border top 4px solid #44796c, bottom 1px solid #8da288, left 1px solid #8da288, right 1px solid #8da288 · radius 0px 30px 0px 0px · padding 25px |
| Progress | `Progress bar` | Trebuchet MS 13px · #214d3d · accent-color #44796c |
| Progress | `Range input` | Trebuchet MS 13px · #214d3d on #f5efd9 · border 1px solid #acb69a · accent-color #214d3d |
| Status indicators | `Badge` | Trebuchet MS 12px · #214d3d on #e4e9d0 · border 1px solid #acb69a · padding 5px 8px |
| Status indicators | `Status indicator` | Trebuchet MS 10px · #214d3d |
| Disclosure | `Disclosure` | Trebuchet MS 12px · #214d3d · border top 1px solid #acb69a, bottom 1px solid #acb69a · padding 7px 0px 12px |
| Disclosure | `Summary` | Trebuchet MS 12px/700 · #214d3d · padding 6px 0px · decoration underline |
| Search | `Search input` | Trebuchet MS 13px · #214d3d on #fcf8e9 · border 1px solid #8da288 · radius 5px · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#a64e32` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#a64e32` solid 3px, offset 4px |
| The Daily | `input` “” | `#a64e32` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#a64e32` solid 3px, offset 4px |
| Archive | `input` “” | `#a64e32` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#a64e32` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#a64e32` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#a64e32` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#214d3d`, text `#f5efd9` | bg `#214d3d`, text `#f5efd9`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#214d3d` | bg `transparent`, text `#214d3d`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#214d3d` | bg `transparent`, text `#214d3d`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#214d3d` | bg `transparent`, text `#214d3d`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#214d3d`, text `#f5efd9`, marker none |
| Pulse | `button` “Today” | bg `#214d3d`, text `#f5efd9`, marker none |
| Design System | `button` “Overview” | bg `#214d3d`, text `#f5efd9`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#214d3d` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#e2e8d3` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 202 elements transition, 0 animate.
- **The Daily:** 0 of 65 elements transition, 0 animate.
- **Archive:** 0 of 90 elements transition, 0 animate.
- **Design System:** 0 of 174 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Give the district a place on the page and the readings a stated scope. A rooftop in the picture cannot tell us how a particular household bought or generated its electricity.

## Visual grammar

Set the district inside a shallow arch. The double rule frames both the illustration and the green chart. Pick out the highest reading in clay and repeat its value in the caption.

## Interaction

Change the total, peak, interval labels and table together. Keep the district illustration fixed. Both the chart and its table describe consumption.

## Do and do not

| Do | Do not |
|---|---|
| Caption the district as an illustration. | Present the panels as a source of measured output. |
| Give the evening peak a start and end time. | Assign a clock time to the sixth interval of the weekly sample. |
| Keep the meter table beside the chart. | Estimate a reading from the height of a hatched bar. |

## Application translations

- **Pulse** — The caption changes from a two-hour peak to a numbered interval in the weekly sample.
- **The Daily** — The picture of Northbank stays above the edition even when a search finds no stories.
- **Archive** — Choose a title in the register to read the notes in the neighbourhood reading room.
- **Design System** — Fine rules and numbered study headings divide the field guide into twelve examples.

The Design System page (`showroom/system-solarpunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The weekly sample contains twelve illustrative intervals. It gives no dates for a peak. Neither period includes solar generation or electricity exports.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-solarpunk.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 45 |
| Ornamentation | 65 |
| Information density | 45 |
| Physical materiality | 50 |
| Visual expressiveness | 70 |
| Geometric abstraction | 40 |
| Chromatic richness | 65 |

## Sources

- [World Weaver Press — Solarpunk, edited by Gerson Lodi-Ribeiro, translated by Fábio Fernandes, 2018](https://www.world-weaver-press.com/store/p3/Solarpunk%3A_Ecological_and_Fantastical_Stories_in_a_Sustainable_World.html)
- [Editora Draco — Solarpunk, Histórias ecológicas e fantásticas em um mundo sustentável](https://editoradraco.com/produto/solarpunk-historias-ecologicas-e-fantasticas-em-um-mundo-sustentavel/)
- [Low-tech Magazine — About the Solar Powered Website](https://solar.lowtechmagazine.com/about/the-solar-website/)
- [Kris De Decker, Marie Otsuka and Roel Roscam Abbing — How to Build a Low-tech Website? (2018)](https://solar.lowtechmagazine.com/2018/09/how-to-build-a-low-tech-website/)

The supplied SVG and CSS are recorded in `assets/solarpunk/provenance.json`; no external fonts or historical screen assets are required. References supply context.
