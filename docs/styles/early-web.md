# Early Web / Hypertext

**Classification:** Interface paradigm · 1990 · first web browser at CERN
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-early-web.html` · `showroom/daily-early-web.html` · `showroom/archive-early-web.html` · `showroom/system-early-web.html` (all twelve component categories on one page) · `showroom/component-early-web.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.early-web`; canonical composition profile `hypertext` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py early-web`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A table of contents made from links to headings in the same document.

A list of links doubles as a map of the document. Following one takes the reader from a short description to the section it names.

## Design tokens

Resolved custom properties on `body.early-web`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ffffff` | Page background |
| `--fg` | `#111111` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#777777` | Borders, rules, separators |
| `--accent` | `#0000a0` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#ffffff`, `#111111`, `#0000a0`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Times stack, text `#111111` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 60px | 700 | 66px | normal | #111111 |
| `h2` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #111111 |
| `button` | Times | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Times | 11.7px | 400 | 18.135px | normal | #111111 |
| `.footer` | Times | 10.8px | 400 | 16.74px | normal | #111111 |
| `.notice` | Times | 12px | 400 | 18.6px | normal | #111111 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #111111 |
| `.peak` | Times | 16px | 400 | 24.8px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Times stack, text `#111111` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 60px | 700 | 66px | normal | #111111 |
| `h2` | Times | 36px | 700 | 41.4px | normal | #111111 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `button` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Times | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Times | 11.25px | 400 | normal | normal | #111111 |
| `label` | Times | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Times | 10.8px | 400 | 16.74px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Times stack, text `#111111` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 60px | 700 | 66px | normal | #111111 |
| `h2` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.brand` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `button` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Times | 11.25px | 400 | 17.4375px | normal | #111111 |
| `select` | Times | 11.25px | 400 | normal | normal | #111111 |
| `label` | Times | 11.25px | 400 | 17.4375px | normal | #111111 |
| `.footer` | Times | 10.8px | 400 | 16.74px | normal | #111111 |
| `.notice` | Times | 12px | 400 | 18.6px | normal | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 38.4px | 37.5px |

### Design System

Body: `16px/24.8px` Times stack, text `#111111` on `#ffffff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Georgia | 72px | 700 | 73.44px | normal | #111111 |
| `h2` | Georgia | 24px | 700 | normal | 1.92px | #111111 |
| `p` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `.kicker` | Times | 10.2px | 700 | 15.81px | 0.816px | #111111 |
| `button` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `input` | Times | 16px | 400 | 24px | normal | #111111 |
| `select` | Times | 16px | 400 | normal | normal | #111111 |
| `table` | Times | 13.5px | 400 | 20.925px | normal | #111111 |
| `th` | Times | 13.5px | 700 | 20.925px | normal | #111111 |
| `td` | Times | 13.5px | 400 | 20.925px | normal | #111111 |
| `.badge` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `.state` | Times | 11.7px | 400 | 18.135px | normal | #111111 |
| `summary` | Times | 16px | 400 | 24.8px | normal | #111111 |
| `label` | Times | 16px | 400 | 24px | normal | #111111 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.92px | #111111 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `hypertext` (entry `early-web` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 | flex · padding 16px 0px · top 3px double #111111 · bottom 3px double #111111 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #777777 | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #777777 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #777777 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 | flex · padding 9px 0px 0px · top 1px solid #777777 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #777777 · bottom 1px solid #777777 | padding 15px · top 1px solid #777777 · bottom 1px solid #777777 | padding 15px · top 1px solid #777777 · bottom 1px solid #777777 |
| `.system-grid` | max 608px | max 608px | grid · 1 × 358px · gap 28px · max 608px |
| `.component-demo` | padding 26px 0px · top 1px solid #777777 | padding 26px 22px · top 1px solid #777777 | padding 22px · top 1px solid #777777 |
| `.reference-index` | max 433.2px · padding 16px 24px · top 1px solid #777777 · bottom 1px solid #777777 | max 433.2px · padding 16px 24px · top 1px solid #777777 · bottom 1px solid #777777 | grid · 2 × 170px · gap 16px · max 433.2px · padding 16px 0px · top 1px solid #777777 · bottom 1px solid #777777 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-early-web.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Times 16px · #111111 on #eeeeee · padding 7.5px 10.5px |
| Actions | `Disabled button` | Times 16px · #111111 on #eeeeee · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Times 16px · #111111 on #ffffff · border 1px solid #777777 · padding 7.5px 10.5px |
| Selection | `Select` | Times 16px · #111111 on #eeeeee · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Times 16px · #111111 on #ffffff · accent-color #0000a0 |
| Navigation | `Nav button` | Times 16px · #ffffff on #0000a0 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Times 16px · #ffffff on #0000a0 · padding 7.5px 10.5px |
| Data table | `Table` | Times 13.5px · #111111 |
| Data table | `Header cell` | Times 13.5px/700 · #111111 · border bottom 1px solid #777777 · padding 10px 6px |
| Data table | `Body cell` | Times 13.5px · #111111 · border bottom 1px solid #777777 · padding 10px 6px |
| Notification | `Alert panel` | Times 16px · #111111 on #ffffff · border 1px solid #777777 · padding 15px |
| Modal dialog | `Dialog (opened)` | Times 16px · #111111 on #ffffff · border 2px solid #777777 · padding 28px |
| Progress | `Progress bar` | Times 16px · #111111 · accent-color #0000a0 |
| Progress | `Range input` | Times 16px · #111111 on #ffffff · border 1px solid #777777 · accent-color #0000a0 |
| Status indicators | `Badge` | Times 16px · #111111 · border 1px solid #777777 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Times 11.7px · #111111 |
| Disclosure | `Disclosure` | Times 16px · #111111 · border bottom 1px solid #777777 · padding 12px 0px |
| Disclosure | `Summary` | Times 16px · #111111 |
| Search | `Search input` | Times 16px · #111111 on #ffffff · border 1px solid #777777 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `a` “01 Query” | `#902f20` solid 3px, offset 4px |
| Archive | `a` “02 Collection” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#0000a0`, text `#ffffff` | bg `#0000a0`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#eeeeee`, text `#111111` | bg `#eeeeee`, text `#111111`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#eeeeee`, text `#111111` | bg `#eeeeee`, text `#111111`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#eeeeee`, text `#111111` | bg `#eeeeee`, text `#111111`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#0000a0`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#0000a0`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#0000a0`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#111111` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#ffffff` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 88 elements transition, 0 animate.
- **The Daily:** 0 of 64 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A contents entry should tell the reader where the link leads and still make sense at the destination.

## Visual grammar

The contents box repeats the numbers and names of the main sections. Underlining identifies the links even without colour.

## Interaction

In Pulse the links change the address. Switching to Week changes the readings while leaving the address alone.

## Do and do not

| Do | Do not |
|---|---|
| Give each section a stable address. | Use its distance from the top of the page as a landmark. |
| Repeat the link wording at the destination. | Give unrelated sections the same heading. |
| Check a copied address in a fresh tab. | Assume that a link to Record identifies a particular book. |

## Application translations

- **Pulse** — Follow Weather and Energy, choose Week and use the browser’s Back button.
- **The Daily** — The contents link leads to a summary. The headline opens the article.
- **Archive** — Query, Collection and Record each have an address shared by all six books.
- **Design System** — Open the first disclosure and follow the link to Search after the section moves.

The Design System page (`showroom/system-early-web.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The record inspector has a single address. Opening that address in another tab loses the selection.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-early-web.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 0 |
| Information density | 65 |
| Physical materiality | 0 |
| Visual expressiveness | 20 |
| Geometric abstraction | 20 |
| Chromatic richness | 10 |

## Sources

- [CERN — The birth of the Web](https://home.cern/science/computing/the-birth-of-the-web/)
- [W3C historical archive — The World Wide Web project, November 1992](https://www.w3.org/History/19921103-hypertext/hypertext/WWW/TheProject.html)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
