# Domestic Futurism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-domestic-futurism.html` · `showroom/daily-domestic-futurism.html` · `showroom/archive-domestic-futurism.html` · `showroom/system-domestic-futurism.html` (all twelve component categories on one page) · `showroom/component-domestic-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.domestic-futurism`; canonical composition profile `handheld` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py domestic-futurism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A kitchen thermometer to read from the table and set at arm’s length.

Put a weather display on the kitchen shelf. You ought to be able to read it from the table. To change it from Celsius to Fahrenheit you can get up and walk across the room.

## Design tokens

Resolved custom properties on `body.domestic-futurism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#d9cdb2` | Page background |
| `--fg` | `#302f28` | Primary text and foreground |
| `--surface` | `#eee3c8` | Panel / raised surface |
| `--edge` | `#a89a7e` | Borders, rules, separators |
| `--accent` | `#8a481f` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Jost', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#d9cdb2`, `#302f28`, `#8a481f`, `#eee3c8`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Barlow stack, text `#302f28` on `#d9cdb2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Jost | 64.5px | 400 | 67.725px | -2.9025px | #302f28 |
| `h2` | Barlow | 10.8px | 700 | 16.2px | 0.756px | #fff4d8 |
| `p` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `.brand` | Jost | 27px | 400 | normal | normal | #302f28 |
| `.kicker` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `.metric` | ui-monospace | 120px | 400 | 132px | -9px | #fff4d8 |
| `button` | Barlow | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Barlow | 11.7px | 400 | 18.135px | normal | #302f28 |
| `.footer` | Barlow | 10.8px | 400 | 16.74px | normal | #302f28 |
| `.notice` | Barlow | 12px | 400 | 18.6px | normal | #302f28 |
| `.summary strong` | Jost | 22.5px | 700 | 34.875px | normal | #302f28 |
| `.peak` | Barlow | 16px | 400 | 24.8px | normal | #302f28 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 40.5px | 37.5px |
| `.metric` | 120px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Barlow stack, text `#302f28` on `#d9cdb2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Jost | 64.5px | 400 | 67.725px | -2.9025px | #302f28 |
| `h2` | Jost | 36px | 700 | 41.4px | normal | #302f28 |
| `p` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `.brand` | Jost | 27px | 400 | normal | normal | #302f28 |
| `.kicker` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `button` | Barlow | 16px | 400 | 24.8px | normal | #302f28 |
| `input` | Barlow | 11.25px | 400 | 17.4375px | normal | #302f28 |
| `select` | Barlow | 11.25px | 400 | normal | normal | #302f28 |
| `label` | Barlow | 11.25px | 400 | 17.4375px | normal | #302f28 |
| `.footer` | Barlow | 10.8px | 400 | 16.74px | normal | #302f28 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 40.5px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Barlow stack, text `#302f28` on `#d9cdb2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Jost | 64.5px | 400 | 67.725px | -2.9025px | #302f28 |
| `h2` | Barlow | 10.8px | 700 | 16.2px | 0.756px | #302f28 |
| `p` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `.brand` | Jost | 27px | 400 | normal | normal | #302f28 |
| `.kicker` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `button` | Barlow | 16px | 400 | 24.8px | normal | #302f28 |
| `input` | Barlow | 11.25px | 400 | 17.4375px | normal | #302f28 |
| `select` | Barlow | 11.25px | 400 | normal | normal | #302f28 |
| `label` | Barlow | 11.25px | 400 | 17.4375px | normal | #302f28 |
| `.footer` | Barlow | 10.8px | 400 | 16.74px | normal | #302f28 |
| `.notice` | Barlow | 12px | 400 | 18.6px | normal | #302f28 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 40.5px | 37.5px |

### Design System

Body: `16px/24.8px` Barlow stack, text `#302f28` on `#d9cdb2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Jost | 72px | 700 | 73.44px | -2.88px | #302f28 |
| `h2` | Jost | 12.75px | 700 | 16.575px | 1.275px | #302f28 |
| `p` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `.kicker` | Barlow | 10.2px | 700 | 15.81px | 0.816px | #302f28 |
| `button` | Barlow | 16px | 400 | 24.8px | normal | #302f28 |
| `input` | Barlow | 16px | 400 | 24px | normal | #302f28 |
| `select` | Barlow | 16px | 400 | normal | normal | #302f28 |
| `table` | Barlow | 13.5px | 400 | 20.925px | normal | #302f28 |
| `th` | Barlow | 13.5px | 700 | 20.925px | normal | #302f28 |
| `td` | Barlow | 13.5px | 400 | 20.925px | normal | #302f28 |
| `.badge` | Barlow | 16px | 400 | 24.8px | normal | #302f28 |
| `.state` | Barlow | 11.7px | 400 | 18.135px | normal | #302f28 |
| `summary` | Barlow | 16px | 400 | 24.8px | normal | #302f28 |
| `label` | Barlow | 16px | 400 | 24px | normal | #302f28 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.275px | #302f28 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `handheld` (entry `domestic-futurism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #8a481f | flex · padding 12px 0px · bottom 5px solid #8a481f | flex · padding 12px 0px · bottom 5px solid #8a481f |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a89a7e | flex · padding 9px 0px 0px · top 1px solid #a89a7e | flex · padding 9px 0px 0px · top 1px solid #a89a7e |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #8a481f | flex · padding 12px 0px · bottom 5px solid #8a481f | flex · padding 12px 0px · bottom 5px solid #8a481f |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a89a7e | flex · padding 9px 0px 0px · top 1px solid #a89a7e | flex · padding 9px 0px 0px · top 1px solid #a89a7e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 5px solid #8a481f | flex · padding 12px 0px · bottom 5px solid #8a481f | flex · padding 12px 0px · bottom 5px solid #8a481f |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #a89a7e | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #a89a7e | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #a89a7e |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a89a7e | flex · padding 9px 0px 0px · top 1px solid #a89a7e | flex · padding 9px 0px 0px · top 1px solid #a89a7e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a89a7e · bottom 1px solid #a89a7e | padding 15px · top 1px solid #a89a7e · bottom 1px solid #a89a7e | padding 15px · top 1px solid #a89a7e · bottom 1px solid #a89a7e |
| `.system-grid` | grid · 2 × 474px · gap 28px · padding 28px | grid · 2 × 300px · gap 24px · padding 28px | grid · 1 × 350px · gap 28px · padding 28px 0px |
| `.component-demo` | padding 22px 0px · top 1px solid #a89a7e | padding 22px · top 1px solid #a89a7e | padding 22px · top 1px solid #a89a7e |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #a89a7e | flex · padding 14px 0px · bottom 1px solid #a89a7e | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #a89a7e |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-domestic-futurism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Barlow 16px · #302f28 on #eee3c8 · border 2px solid #a89a7e · radius 20px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Barlow 16px · #302f28 on #eee3c8 · border 2px solid #a89a7e · radius 20px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Barlow 16px · #302f28 on #eee3c8 · border 1px solid #a89a7e · padding 7.5px 10.5px |
| Selection | `Select` | Barlow 16px · #302f28 on #eee3c8 · border 1px solid #a89a7e · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Barlow 16px · #302f28 on #eee3c8 · accent-color #8a481f |
| Navigation | `Nav button` | Barlow 16px · #ffffff on #8a481f · border 2px solid #8a481f · radius 20px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Barlow 16px · #ffffff on #8a481f · border 2px solid #8a481f · radius 20px · padding 7.5px 10.5px |
| Data table | `Table` | Barlow 13.5px · #302f28 |
| Data table | `Header cell` | Barlow 13.5px/700 · #302f28 · border bottom 1px solid #a89a7e · padding 10px 6px |
| Data table | `Body cell` | Barlow 13.5px · #302f28 · border bottom 1px solid #a89a7e · padding 10px 6px |
| Notification | `Alert panel` | Barlow 16px · #302f28 on #eee3c8 · border 1px solid #a89a7e · padding 15px |
| Modal dialog | `Dialog (opened)` | Barlow 16px · #302f28 on #eee3c8 · border 2px solid #a89a7e · padding 28px |
| Progress | `Progress bar` | Barlow 16px · #302f28 · accent-color #8a481f |
| Progress | `Range input` | Barlow 16px · #302f28 on #eee3c8 · border 1px solid #a89a7e · accent-color #8a481f |
| Status indicators | `Badge` | Barlow 16px · #302f28 · border 1px solid #a89a7e · padding 4.5px 9px |
| Status indicators | `Status indicator` | Barlow 11.7px · #302f28 |
| Disclosure | `Disclosure` | Barlow 16px · #302f28 · border bottom 1px solid #a89a7e · padding 12px 0px |
| Disclosure | `Summary` | Barlow 16px · #302f28 |
| Search | `Search input` | Barlow 16px · #302f28 on #eee3c8 · border 1px solid #a89a7e · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#8a481f`, text `#ffffff` | bg `#8a481f`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#eee3c8`, text `#302f28` | bg `#eee3c8`, text `#302f28`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#eee3c8`, text `#302f28` | bg `#eee3c8`, text `#302f28`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#eee3c8`, text `#302f28` | bg `#eee3c8`, text `#302f28`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#8a481f`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#8a481f`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#8a481f`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#302f28` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#d9cdb2` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 81 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
- **Archive:** 0 of 77 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Decide which reading must be legible across a room and which setting can wait until someone reaches the instrument.

## Visual grammar

Keep the case to a single column. Centre the pale temperature in its recessed green display and place the unit pair beneath the forecast. Service entries precede the energy chart.

## Interaction

Changing units updates the large number and its suffix. In the fourth component example, pressing Space on the checkbox updates both the tick and the separate status strip.

## Do and do not

| Do | Do not |
|---|---|
| Show the unit beside the large reading. | Rely on the small key to identify the scale. |
| Keep the heating report under System status. | Let the weather window stand in for the whole household. |
| Spell out the setting below the checkbox. | Require a reader to inspect a small tick from across the room. |

## Application translations

- **Pulse** — The large outdoor reading sits above the smaller household service reports.
- **The Daily** — A small Save story key follows each summary.
- **Archive** — On a wide display each Save key spans the height of the book details.
- **Design System** — The dark strip below the checkbox reports whether notifications are on.

The Design System page (`showroom/system-domestic-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The highest contrast and largest type go to outdoor conditions. A heating fault would be harder to spot from the same distance.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-domestic-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 45 |
| Information density | 60 |
| Physical materiality | 80 |
| Visual expressiveness | 55 |
| Geometric abstraction | 50 |
| Chromatic richness | 30 |

## Sources

- [Design Museum — Dieter Rams, the development of the Braun SK4](https://designmuseum.org/designers/dieter-rams)
- [Museum of Modern Art — Dieter Rams and Hans Gugelot, Radio-Phonograph (model SK 4/10), 1956](https://www.moma.org/collection/works/2649)
- [MoMA Design Store — Braun BN-BC03 Desk Alarm Clock, operating description](https://store.moma.org/products/braun-bn-bc03-desk-alarm-clock)
- [W3C, ARIA Authoring Practices Guide — Checkbox Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
