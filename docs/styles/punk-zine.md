# Punk Zine

**Classification:** Design tradition · 1976–1977 · Sniffin’ Glue
**Family:** Publishing · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-punk-zine.html` · `showroom/daily-punk-zine.html` · `showroom/archive-punk-zine.html` · `showroom/system-punk-zine.html` (all twelve component categories on one page) · `showroom/component-punk-zine.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.punk-zine`; canonical composition profile `typewall` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py punk-zine`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A photocopied rail bulletin with a delay scrawled in red.

Mark Perry had a children’s typewriter. For headlines he had a felt-tip pen. When he made a mistake, he crossed it out. Everyone who got a copy of the fanzine got a copy of the correction too.

## Design tokens

Resolved custom properties on `body.punk-zine`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `punk-zine.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#333` | Page background |
| `--fg` | `#131313` | Primary text and foreground |
| `--surface` | `#f3f2e9` | Panel / raised surface |
| `--edge` | `#131313` | Borders, rules, separators |
| `--accent` | `#b52220` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#f3f2e9` | Text/icon colour on accent fills |
| `--focus` | `#b52220` | Keyboard focus ring colour |
| `--font` | `'Courier Prime','Courier New',monospace` | Body font stack |
| `--font-display` | `'Arial Black',Arial,sans-serif` | Display / heading font stack |
| `--ink` | `#131313` | Style-specific token |
| `--mono` | `'Courier Prime','Courier New',monospace` | Style-specific token |
| `--paper` | `#dfdfd8` | Style-specific token |
| `--red` | `#b52220` | Style-specific token |
| `--scrap` | `#f3f2e9` | Style-specific token |
| `--stock` | `url('punk-zine/stock.png')` | Style-specific token |
| `--wear` | `url('punk-zine/wear.png')` | Style-specific token |

**Palette:** `#e7e5d7`, `#161716`, `#a11b31`, `#f8f6eb`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/21.6px` Courier Prime stack, text `#131313` on `#333333`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier Prime | 16px | 700 | 13.28px | normal | #131313 |
| `h2` | Arial Black | 86px | 1000 | 74.82px | -5.16px | #f5f4ed |
| `p` | Courier Prime | 15px | 400 | 20.25px | normal | #131313 |
| `button` | Courier Prime | 12px | 700 | 16.2px | normal | #131313 |
| `table` | Courier Prime | 14px | 400 | 18.9px | normal | #131313 |
| `th` | Courier Prime | 14px | 700 | 18.9px | normal | #131313 |
| `td` | Courier Prime | 14px | 400 | 18.9px | normal | #131313 |
| `summary` | Courier Prime | 12px | 700 | 16.2px | normal | #131313 |
| `.notice` | Courier Prime | 16px | 400 | 21.6px | normal | #131313 |
| `.notice-toggle` | Courier Prime | 12px | 700 | 16.2px | normal | #131313 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h2` | 86px | 50.688px | 35.49px |
| `p` | 15px | 15px | 13px |

### The Daily

Body: `16px/21.6px` Courier Prime stack, text `#131313` on `#333333`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier Prime | 16px | 700 | 13.28px | normal | #131313 |
| `h2` | Courier Prime | 13px | 700 | 14.3px | -0.52px | #131313 |
| `p` | Courier Prime | 12px | 700 | 18px | normal | #131313 |
| `button` | Courier Prime | 13px | 700 | 16.9px | normal | #131313 |
| `input` | Courier Prime | 14px | 400 | normal | normal | #131313 |
| `select` | Courier Prime | 14px | 400 | normal | normal | #131313 |
| `label` | Courier Prime | 12px | 700 | 18px | normal | #131313 |

### Archive

Body: `16px/21.6px` Courier Prime stack, text `#131313` on `#333333`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier Prime | 16px | 700 | 13.28px | normal | #131313 |
| `h2` | Arial Black | 72px | 1000 | 69.12px | -4.32px | #f5f4ed |
| `p` | Courier Prime | 12px | 700 | 18px | normal | #131313 |
| `.kicker` | Courier Prime | 12px | 700 | 18px | normal | #131313 |
| `button` | Courier Prime | 13px | 700 | 16.9px | normal | #131313 |
| `input` | Courier Prime | 14px | 400 | normal | normal | #131313 |
| `select` | Courier Prime | 14px | 400 | normal | normal | #131313 |
| `label` | Courier Prime | 12px | 700 | 18px | normal | #131313 |
| `.notice` | Courier Prime | 14px | 400 | 21px | normal | #f3f2e9 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h2` | 72px | 43.008px | 33.15px |

### Design System

Body: `16px/21.6px` Courier Prime stack, text `#131313` on `#333333`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Courier Prime | 16px | 700 | 13.28px | normal | #131313 |
| `h2` | Arial Black | 30px | 900 | 29.4px | -1.5px | #f3f2e9 |
| `p` | Courier Prime | 12px | 700 | 18px | normal | #131313 |
| `button` | Courier Prime | 13px | 700 | 16.9px | normal | #131313 |
| `input` | Courier Prime | 14px | 400 | normal | normal | #131313 |
| `select` | Courier Prime | 14px | 400 | normal | normal | #131313 |
| `table` | Courier Prime | 13px | 400 | 19.5px | normal | #131313 |
| `th` | Courier Prime | 13px | 700 | 19.5px | normal | #131313 |
| `td` | Courier Prime | 13px | 400 | 19.5px | normal | #131313 |
| `.badge` | Courier Prime | 12px | 700 | normal | normal | #f3f2e9 |
| `.state` | Courier Prime | 13px | 400 | normal | normal | #131313 |
| `summary` | Courier Prime | 16px | 400 | 21.6px | normal | #131313 |
| `label` | Courier Prime | 13px | 400 | 19.5px | normal | #131313 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h2` | 30px | 30px | 29px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `typewall` (entry `punk-zine` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1120px · padding 22px 40px 30px | max 1120px · padding 22px 40px 30px | max 1120px · padding 14px 13px 20px |
| `.mast` | flex | flex | block flow |
| `.bar` | flex · padding 12px 0px · bottom 7px solid #161716 | flex · padding 12px 0px · bottom 7px solid #161716 | flex · padding 12px 0px · bottom 7px solid #161716 |
| `.weather` | padding 8px 14px 14px | padding 8px 14px 14px | max 96% · padding 9px 12px 12px |
| `.energy` | padding 15px 20px | padding 15px 20px | padding 12px 11px |
| `.lead` | grid · 2 tracks | grid · 2 tracks | grid · 1 × 364px |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1120px · padding 22px 40px 30px | max 1120px · padding 22px 40px 30px | max 1120px · padding 14px 13px 20px |
| `.mast` | flex | flex | block flow |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1120px · padding 22px 40px 30px | max 1120px · padding 22px 40px 30px | max 1120px · padding 14px 13px 20px |
| `.mast` | flex | flex | block flow |
| `.data-row` | flex · padding 18px 15px | flex · padding 18px 15px | flex · padding 16px 12px |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1120px · padding 22px 40px 30px | max 1120px · padding 22px 40px 30px | max 1120px · padding 14px 13px 20px |
| `.mast` | flex | flex | block flow |
| `.panel` | block flow | block flow | block flow |
| `.component-demo` | padding 0px 0px 18px | padding 0px 0px 18px | padding 0px 0px 18px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-punk-zine.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Courier Prime 13px/700 · #131313 on #f3f2e9 · border 2px solid #131313 · padding 7px 12px |
| Actions | `Disabled button` | Courier Prime 13px/700 · #131313 on #f3f2e9 · border 2px solid #131313 · padding 7px 12px · opacity 0.55 |
| Form validation | `Text input` | Courier Prime 14px · #131313 on #f9f8f2 · border 2px solid #131313 · padding 9px 10px |
| Selection | `Select` | Courier Prime 14px · #131313 on #f9f8f2 · border 2px solid #131313 · padding 9px 10px |
| Binary state | `Checkbox` | Courier Prime 13px · #131313 on #f3f2e9 · accent-color #b52220 |
| Navigation | `Nav button` | Courier Prime 13px/700 · #f3f2e9 on #131313 · image url("/assets/punk-zine/wear.png") · border 2px solid #131313 · padding 7px 12px |
| Navigation | `Pressed nav button` | Courier Prime 13px/700 · #f3f2e9 on #131313 · image url("/assets/punk-zine/wear.png") · border 2px solid #131313 · padding 7px 12px |
| Data table | `Table` | Courier Prime 13px · #131313 |
| Data table | `Header cell` | Courier Prime 13px/700 · #131313 · border bottom 1px dashed #777777 · padding 8px 4px |
| Data table | `Body cell` | Courier Prime 13px · #131313 · border bottom 1px dashed #777777 · padding 8px 4px |
| Notification | `Alert panel` | Courier Prime 16px · #131313 |
| Modal dialog | `Dialog (opened)` | Courier Prime 15px · #131313 on #f3f2e9 · border 4px solid #111111 · padding 24px |
| Progress | `Progress bar` | Courier Prime 13px · #131313 · accent-color #131313 |
| Progress | `Range input` | Courier Prime 13px · #131313 on #f3f2e9 · border 1px solid #131313 · accent-color #b52220 |
| Status indicators | `Badge` | Courier Prime 12px/700 · #f3f2e9 on #131313 · image url("/assets/punk-zine/wear.png") · padding 5px 9px |
| Status indicators | `Status indicator` | Courier Prime 13px · #131313 |
| Disclosure | `Disclosure` | Courier Prime 16px · #131313 · border bottom 1px solid #131313 · padding 12px 0px |
| Disclosure | `Summary` | Courier Prime 16px · #131313 |
| Search | `Search input` | Courier Prime 14px · #131313 on #f9f8f2 · border 2px solid #131313 · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.notice-toggle` “[ HIDE NOTICE ]” | `#b52220` solid 3px, offset 4px |
| Pulse | `button` “°C” | `#b52220` solid 3px, offset 4px |
| The Daily | `input` “” | `#b52220` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#b52220` solid 3px, offset 4px |
| Archive | `input` “” | `#b52220` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#b52220` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#b52220` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#b52220` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.notice-toggle` “[ HIDE NOTICE ]” | bg `#f3f2e9`, text `#131313`, transform matrix(0.999848, 0.0174524, -0.0174524, 0.999848, 0, 0) | bg `#f3f2e9`, text `#131313`, outline #131313 dashed 1px 2px, transform matrix(0.999848, 0.0174524, -0.0174524, 0.999848, 0, 0), filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f3f2e9`, text `#131313` | bg `#f3f2e9`, text `#131313`, outline #131313 dashed 1px 2px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f3f2e9`, text `#131313` | bg `#f3f2e9`, text `#131313`, outline #131313 dashed 1px 2px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f3f2e9`, text `#131313` | bg `#f3f2e9`, text `#131313`, outline #131313 dashed 1px 2px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#131313`, text `#f3f2e9`, image url("/assets/punk-zine/wear.png"), marker none |
| Pulse | `button` “TODAY” | bg `#131313`, text `#f3f2e9`, image url("/assets/punk-zine/wear.png"), marker none |
| Design System | `button` “Overview” | bg `#131313`, text `#f3f2e9`, image url("/assets/punk-zine/wear.png"), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#131313` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#333333` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 166 elements transition, 0 animate.
- **The Daily:** 0 of 73 elements transition, 0 animate.
- **Archive:** 0 of 99 elements transition, 0 animate.
- **Design System:** 0 of 182 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Decide which parts of the sheet are fixed and which can be lifted off. The bulletin headline stays in place when the reader removes the annotation.

## Visual grammar

Keep the cut-out letters in the masthead. The halftone train sits below a reversed headline. A red number crosses the pale paper beside it.

## Interaction

The notice control replaces the delay with a short message and an option to show it again. In the catalogue, filter and sort the clippings without changing which titles are saved.

## Do and do not

| Do | Do not |
|---|---|
| Keep the service report legible after dismissal. | Remove the delay from the register with the red note. |
| Attach the saved mark to the catalogue entry. | Use the colour of an alternating strip to indicate selection. |
| Keep the words of a headline together in reading order. | Make a keyboard user follow each letter separately. |

## Application translations

- **Pulse** — Hide the red note and check the delay in the black service report.
- **The Daily** — A computer story takes over the lead strip when Technology is selected.
- **Archive** — Search for a title and watch its clipping change colour as it moves up the pile.
- **Design System** — The seventh scrap has separate controls to dismiss and restore a rail notice.

The Design System page (`showroom/system-punk-zine.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The dark strips belong to even rows. A title can change from dark to pale when a search shortens the list. Only the button beside it reports whether it is saved.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-punk-zine.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 35 |
| Ornamentation | 70 |
| Information density | 75 |
| Physical materiality | 35 |
| Visual expressiveness | 90 |
| Geometric abstraction | 70 |
| Chromatic richness | 60 |

## Sources

- [Liverpool John Moores University — 1976–1977 · Sniffin’ Glue, ED/3/44](https://archives.ljmu.ac.uk/Record.aspx?id=ED%2F3%2F44&src=CalmView.Catalog)
- [Daniel Dylan Wray, The Guardian — How we made punk fanzine Sniffin’ Glue, 2019](https://www.theguardian.com/music/2019/dec/10/how-we-made-sniffin-glue-punk-fanzine)
- [MoMA — Jamie Reid, Sophie Richmond, Vivienne Westwood and Ray Stevenson, Anarchy in the UK no. 1, 1977](https://www.moma.org/collection/works/156127)
- [Museum of Youth Culture — Punk and Anarchy in the UK](https://www.museumofyouthculture.com/punk/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
