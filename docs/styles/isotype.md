# Infographic Modernism / ISOTYPE

**Classification:** Design tradition · 1925 · Marie Reidemeister joins the Vienna museum
**Family:** Publishing · **Collections:** The Printed Interface, Systems of Order
**Specimens:** `showroom/pulse-isotype.html` · `showroom/daily-isotype.html` · `showroom/archive-isotype.html` · `showroom/system-isotype.html` (all twelve component categories on one page) · `showroom/component-isotype.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.isotype`; canonical composition profile `modules` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py isotype`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Pictograms, repeated visual units and systematic presentation of quantities.

A contemporary software interpretation. Repeated units make comparison possible. Numbered rows and unit-labelled blocks replace decorative data pictures.

## Design tokens

Resolved custom properties on `body.isotype`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `isotype.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e2dac7` | Page background |
| `--fg` | `#282b26` | Primary text and foreground |
| `--surface` | `#f3ecd9` | Panel / raised surface |
| `--edge` | `#a69e87` | Borders, rules, separators |
| `--accent` | `#a63828` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#365b77` | Keyboard focus ring colour |
| `--font` | `'Trebuchet MS',Arial,sans-serif` | Body font stack |
| `--font-display` | `Futura,'Century Gothic','Trebuchet MS',Arial,sans-serif` | Display / heading font stack |
| `--blue` | `#365b77` | Style-specific token |
| `--body` | `"Trebuchet MS",Arial,sans-serif` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%237a6c4a' opacity='.18' filter='url(%23n)' d='M0 0h180v180H0z'/%3E%3C/svg%3E")` | Style-specific token |
| `--green` | `#31695b` | Style-specific token |
| `--ink` | `#282b26` | Style-specific token |
| `--muted` | `#615e51` | Style-specific token |
| `--ochre` | `#b4883f` | Style-specific token |
| `--paper` | `#f3ecd9` | Style-specific token |
| `--red` | `#a63828` | Style-specific token |
| `--rule` | `#a69e87` | Style-specific token |
| `--sans` | `Futura,"Century Gothic","Trebuchet MS",Arial,sans-serif` | Style-specific token |
| `--teal` | `#287a83` | Style-specific token |

**Palette:** `#f3ecd9`, `#282b26`, `#31695b`, `#a63828`, `#365b77`, `#b4883f`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Trebuchet MS stack, text `#282b26` on `#e2dac7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Futura | 63px | 500 | 63px | -3.78px | #282b26 |
| `h2` | Futura | 22px | 600 | 25.3px | -0.99px | #282b26 |
| `p` | Trebuchet MS | 15px | 400 | 21.75px | normal | #615e51 |
| `.metric` | Futura | 67px | 500 | 67px | -6.03px | #282b26 |
| `button` | Trebuchet MS | 13px | 400 | 13px | normal | #f3ecd9 |
| `table` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `th` | Trebuchet MS | 12px | 700 | 17.4px | normal | #282b26 |
| `td` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `summary` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `.peak` | Trebuchet MS | 15px | 400 | 21.75px | normal | #282b26 |
| `.seg button` | Trebuchet MS | 13px | 400 | 13px | normal | #f3ecd9 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 38.4px | 30px |
| `h2` | 22px | 22px | 21px |
| `p` | 15px | 15px | 13px |
| `.metric` | 67px | 54px | 65px |

### The Daily

Body: `15px/21.75px` Trebuchet MS stack, text `#282b26` on `#e2dac7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Futura | 63px | 500 | 63px | -3.78px | #282b26 |
| `h2` | Futura | 16.5px | 700 | 19.8px | -0.495px | #282b26 |
| `p` | Trebuchet MS | 15px | 400 | 21.75px | normal | #615e51 |
| `.brand` | Futura | 18px | 700 | 26.1px | -0.54px | #282b26 |
| `.kicker` | Trebuchet MS | 10.2px | 700 | 14.79px | 0.816px | #282b26 |
| `button` | Trebuchet MS | 15px | 400 | 21.75px | normal | #282b26 |
| `input` | Trebuchet MS | 12.75px | 400 | 18.4875px | normal | #282b26 |
| `select` | Trebuchet MS | 12.75px | 400 | normal | normal | #282b26 |
| `label` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `.footer` | Trebuchet MS | 11.25px | 400 | 16.3125px | normal | #282b26 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 38.4px | 30px |
| `p` | 15px | 15px | 13px |

### Archive

Body: `15px/21.75px` Trebuchet MS stack, text `#282b26` on `#e2dac7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Futura | 63px | 500 | 63px | -3.78px | #282b26 |
| `h2` | Futura | 16.5px | 700 | 19.8px | -0.495px | #282b26 |
| `p` | Trebuchet MS | 15px | 400 | 21.75px | normal | #615e51 |
| `.brand` | Futura | 18px | 700 | 26.1px | -0.54px | #282b26 |
| `.kicker` | Trebuchet MS | 10.2px | 700 | 14.79px | 0.816px | #282b26 |
| `button` | Trebuchet MS | 15px | 400 | 21.75px | normal | #282b26 |
| `input` | Trebuchet MS | 12.75px | 400 | 18.4875px | normal | #282b26 |
| `select` | Trebuchet MS | 12.75px | 400 | normal | normal | #282b26 |
| `label` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `.footer` | Trebuchet MS | 11.25px | 400 | 16.3125px | normal | #282b26 |
| `.notice` | Trebuchet MS | 12.75px | 400 | 18.4875px | normal | #615e51 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 38.4px | 30px |
| `p` | 15px | 15px | 13px |

### Design System

Body: `15px/21.75px` Trebuchet MS stack, text `#282b26` on `#e2dac7`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Futura | 63px | 500 | 63px | -3.78px | #282b26 |
| `h2` | Futura | 15px | 500 | 18px | -0.375px | #282b26 |
| `p` | Trebuchet MS | 15px | 400 | 21.75px | normal | #615e51 |
| `button` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `input` | Trebuchet MS | 13.5px | 400 | 20.25px | normal | #282b26 |
| `select` | Trebuchet MS | 13.5px | 400 | normal | normal | #282b26 |
| `table` | Trebuchet MS | 13.5px | 400 | 19.575px | normal | #282b26 |
| `th` | Trebuchet MS | 13.5px | 700 | 19.575px | normal | #282b26 |
| `td` | Trebuchet MS | 13.5px | 400 | 19.575px | normal | #282b26 |
| `.badge` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `.state` | Trebuchet MS | 12px | 400 | 17.4px | normal | #282b26 |
| `summary` | Trebuchet MS | 12.75px | 400 | 18.4875px | normal | #282b26 |
| `label` | Trebuchet MS | 13.5px | 400 | 20.25px | normal | #282b26 |
| `.component-number` | Trebuchet MS | 12px | 700 | normal | -0.375px | #a63828 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 38.4px | 30px |
| `h2` | 15px | 15px | 14.25px |
| `p` | 15px | 15px | 13px |
| `.list li` | 15px | 15px | 13.5px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `modules` (entry `isotype` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1220px · padding 32px 44px 25px | max 1220px · padding 24px 26px | max 1220px · padding 18px 19px |
| `.mast` | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 |
| `.weather` | padding 21px 24px 21px 0px | padding 21px 17px 21px 0px | padding 18px 0px · bottom 1px solid #a69e87 |
| `.energy` | padding 21px 0px 21px 26px | padding 21px 0px 21px 17px | padding 18px 0px |
| `.notice-col` | padding 20px 0px 20px 26px | padding 20px 0px 20px 17px | padding 18px 0px |
| `.seg` | flex · top 1px solid #282b26 · bottom 1px solid #282b26 | flex · top 1px solid #282b26 · bottom 1px solid #282b26 | flex · top 1px solid #282b26 · bottom 1px solid #282b26 |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1220px · padding 32px 44px 25px | max 1220px · padding 24px 26px | max 1220px · padding 18px 19px |
| `.mast` | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 |
| `.bar` | flex · padding 0px 0px 12px · bottom 1px solid #a69e87 | flex · padding 0px 0px 12px · bottom 1px solid #a69e87 | flex · padding 0px 0px 12px · bottom 1px solid #a69e87 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 18px 0px 0px · top 2px solid #282b26 | flex · padding 18px 0px 0px · top 2px solid #282b26 | flex · padding 18px 0px 0px · top 2px solid #282b26 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1220px · padding 32px 44px 25px | max 1220px · padding 24px 26px | max 1220px · padding 18px 19px |
| `.mast` | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 |
| `.bar` | flex · padding 0px 0px 12px · bottom 1px solid #a69e87 | flex · padding 0px 0px 12px · bottom 1px solid #a69e87 | flex · padding 0px 0px 12px · bottom 1px solid #a69e87 |
| `.data-row` | padding 20px 0px · bottom 1px solid #a69e87 | padding 20px 0px · bottom 1px solid #a69e87 | padding 20px 0px · bottom 1px solid #a69e87 |
| `.footer` | flex · padding 18px 0px 0px · top 2px solid #282b26 | flex · padding 18px 0px 0px · top 2px solid #282b26 | flex · padding 18px 0px 0px · top 2px solid #282b26 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1220px · padding 32px 44px 25px | max 1220px · padding 24px 26px | max 1220px · padding 18px 19px |
| `.mast` | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 | flex · padding 0px 0px 11px · bottom 1px solid #282b26 |
| `.panel` | padding 0px 0px 0px 14px | padding 0px 0px 0px 14px | padding 0px 0px 0px 14px |
| `.component-demo` | grid · 2 tracks · gap 16px · padding 26px 0px · bottom 1px solid #a69e87 | grid · 2 tracks · gap 16px · padding 26px 0px · bottom 1px solid #a69e87 | grid · 2 tracks · gap 14px · padding 26px 0px · bottom 1px solid #a69e87 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-isotype.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Trebuchet MS 12px · #282b26 · border 1px solid #282b26 · padding 8px 12px |
| Actions | `Disabled button` | Trebuchet MS 12px · #282b26 · border 1px solid #282b26 · padding 8px 12px · opacity 0.55 |
| Form validation | `Text input` | Trebuchet MS 13.5px · #282b26 · border 1px solid #a69e87 · padding 8px |
| Selection | `Select` | Trebuchet MS 13.5px · #282b26 · border 1px solid #a69e87 · padding 8px |
| Binary state | `Checkbox` | Trebuchet MS 13.5px · #282b26 on #f3ecd9 · accent-color #a63828 |
| Navigation | `Nav button` | Trebuchet MS 12px · #f3ecd9 on #282b26 · border 1px solid #282b26 · padding 8px 12px |
| Navigation | `Pressed nav button` | Trebuchet MS 12px · #f3ecd9 on #282b26 · border 1px solid #282b26 · padding 8px 12px |
| Data table | `Table` | Trebuchet MS 13.5px · #282b26 |
| Data table | `Header cell` | Trebuchet MS 13.5px/700 · #282b26 · border bottom 1px solid #a69e87 · padding 10px 6px |
| Data table | `Body cell` | Trebuchet MS 13.5px · #282b26 · border bottom 1px solid #a69e87 · padding 10px 6px |
| Notification | `Alert panel` | Trebuchet MS 15px · #282b26 · border left 4px solid #a63828 · padding 0px 0px 0px 14px |
| Modal dialog | `Dialog (opened)` | Trebuchet MS 15px · #282b26 on #f3ecd9 · border 2px solid #282b26 · padding 28px |
| Progress | `Progress bar` | Trebuchet MS 15px · #282b26 · accent-color #31695b |
| Progress | `Range input` | Trebuchet MS 15px · #282b26 on #f3ecd9 · border 1px solid #a69e87 · accent-color #31695b |
| Status indicators | `Badge` | Trebuchet MS 12px · #282b26 · border 1px solid #a69e87 · padding 5px 8px |
| Status indicators | `Status indicator` | Trebuchet MS 12px · #282b26 |
| Disclosure | `Disclosure` | Trebuchet MS 12.75px · #282b26 · border bottom 1px solid #a69e87 · padding 12px 0px |
| Disclosure | `Summary` | Trebuchet MS 12.75px · #282b26 |
| Search | `Search input` | Trebuchet MS 13.5px · #282b26 · border 1px solid #a69e87 · padding 8px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#365b77` solid 2px, offset 4px |
| Pulse | `button` “°F” | `#365b77` solid 2px, offset 4px |
| The Daily | `input` “” | `#365b77` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#365b77` solid 3px, offset 4px |
| Archive | `input` “” | `#365b77` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#365b77` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#365b77` solid 2px, offset 4px |
| Design System | `a` “02Form validation” | `#365b77` solid 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| The Daily | `button` “Show saved” | bg `transparent`, text `#282b26` | bg `#f1e9cf`, text `#282b26` |
| Archive | `button` “Show saved” | bg `transparent`, text `#282b26` | bg `#f1e9cf`, text `#282b26` |
| Design System | `button` “Continue” | bg `transparent`, text `#282b26` | bg `#f1e9cf`, text `#282b26` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “°C” | `#282b26` | `#f3ecd9` | none |
| Design System | `button` “Overview” | `#282b26` | `#f3ecd9` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#282b26` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `#e2dac7` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 309 elements transition, 0 animate.
- **The Daily:** 0 of 108 elements transition, 0 animate.
- **Archive:** 0 of 139 elements transition, 0 animate.
- **Design System:** 0 of 216 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Repeated units make comparison possible. Equal shapes represent equal values; never substitute pictograms for exact readings.

## Visual grammar

Numbered rows and unit-labelled blocks replace decorative data pictures.

## Interaction

Equal shapes represent equal values; never substitute pictograms for exact readings. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use equal visual units for equal quantities. | Change symbol size or meaning between comparable readings. |
| Equal shapes represent equal values; never substitute pictograms for exact readings. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse is a pictorial statistics plate: equal-sized plugs encode grouped canonical energy readings, drops show humidity and clocks show the travel delay. Archive and The Daily pair filtered records and stories with exact category tallies. The Design System uses a numbered control register and a pictorial completion scale with an explicit unit.

The Design System page (`showroom/system-isotype.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A pictorial system is misleading when the reader cannot recover the exact value and unit.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-isotype.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 15 |
| Information density | 80 |
| Physical materiality | 10 |
| Visual expressiveness | 50 |
| Geometric abstraction | 75 |
| Chromatic richness | 45 |

## Sources

- [University of Reading — Marie Neurath Collection](https://collections.reading.ac.uk/special-collections/collections/marie-neurath-collection/)
- [University of Reading — Gerd Arntz](https://collections.reading.ac.uk/art-collections/collections/arntz-gerd/)
- [Wikipedia — Isotype (picture language) (reference context)](https://en.wikipedia.org/wiki/Isotype_(picture_language))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.

### Supplied implementation revision — 8 December 2026

`assets/isotype.css` is the final scoped layer. Original plug, drop, clock, service and rain silhouettes and the grain texture come from the supplied `isotype-pulse.html`; document and completion-block silhouettes are original additions. No historical pictogram assets are reproduced. Attached reference links and historical claims were not imported.

Pulse keeps the shared twelve readings in both modes. Integer thousandths of kWh preserve their values; three consecutive readings form each of four chart rows. Today groups six hours per row with one plug worth 0.1 kWh. The weekly sample groups illustrative intervals with one plug worth 0.2 kWh; it does not substitute the supplied seven-day series. Exact raw values remain in a native disclosure and reset closes it. Clipped fractions use the supplied horizontal silhouette-width convention, not a claim of exact filled-area equivalence.

Archive and Daily tallies use one document symbol per visible result and update with search, category and saved-only filters. Symbols are hidden from assistive technology where adjacent text supplies the count. The progress control uses ten fixed block positions, each worth ten percentage points, alongside the exact percentage and native progress element. Service icons identify categories rather than quantities.

Nearest contrast: Scientific Rationalism. Compare a week sample, filter the archive to Technology, then adjust progress: Isotype adds explicit pictorial units and legends while Scientific Rationalism organises the same tasks as a measurement reference. This relationship is an editorial comparison.
