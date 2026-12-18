# Memphis Design

**Classification:** Historical movement · 1980–1981 · formation and first Milan exhibition
**Family:** Physical & industrial · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-memphis.html` · `showroom/daily-memphis.html` · `showroom/archive-memphis.html` · `showroom/system-memphis.html` (all twelve component categories on one page) · `showroom/component-memphis.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.memphis`; canonical composition profile `objects` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py memphis`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Asymmetric geometry, saturated colours and contrasting patterns.

A shelf can hold books at an angle. It can also look like an arm raised in greeting. The pleasure of Ettore Sottsass’s Carlton lies in how easily the eye moves between those two readings.

## Design tokens

Resolved custom properties on `body.memphis`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `memphis.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f0e9dc` | Page background |
| `--fg` | `#222526` | Primary text and foreground |
| `--surface` | `#fff2d6` | Panel / raised surface |
| `--edge` | `#80776b` | Borders, rules, separators |
| `--accent` | `#284c9c` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff8e6` | Text/icon colour on accent fills |
| `--focus` | `#222526` | Keyboard focus ring colour |
| `--font` | `'Century Gothic',Futura,'Avenir Next',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Century Gothic',Futura,'Avenir Next',Arial,sans-serif` | Display / heading font stack |
| `--blue` | `#284c9c` | Style-specific token |
| `--chips` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='103' height='91' viewBox='0 0 103 91'%3E%3Cg fill='%23222526'%3E%3Cpath d='m3 8 8 -4 5 6 -6 4z M42 15l4 -8 10 5 -2 6z M78 4l12 4 -4 9 -7 -3z M22 36l7 3 -5 7 -6 -3z M63 48l-4 -9 8 -4 5 8z M90 67l7 3 -3 9 -8 -2z M8 70l10 -4 3 8 -7 5z M49 84l5 -8 9 2 -3 6z'/%3E%3C/g%3E%3Cg fill='%23c84239'%3E%3Cpath d='m27 6 6 1 -3 7 -5 -2z M81 32l7 4 -5 5 -7 -3z M31 60l9 -4 4 9 -8 3z M4 46l6 -3 2 6 -6 3z'/%3E%3C/g%3E%3Cg fill='%23367d6b'%3E%3Cpath d='M64 20l5 4 -5 6 -5 -4z M98 47l5 5 -7 6 -5 -6z M75 80l6 3 -4 5 -5 -2z'/%3E%3C/g%3E%3C/svg%3E")` | Style-specific token |
| `--cream` | `#fff2d6` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E")` | Style-specific token |
| `--green` | `#367d6b` | Style-specific token |
| `--ink` | `#222526` | Style-specific token |
| `--lavender` | `#b9a7ce` | Style-specific token |
| `--line` | `#80776b` | Style-specific token |
| `--mono` | `'Courier New',monospace` | Style-specific token |
| `--paper` | `#f0e9dc` | Style-specific token |
| `--pink` | `#e6a3b6` | Style-specific token |
| `--red` | `#c84239` | Style-specific token |
| `--squiggle` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='82' height='78' viewBox='0 0 82 78'%3E%3Cg fill='none' stroke='%23222526' stroke-width='2.1' stroke-linecap='round'%3E%3Cpath d='M8 6q9 -5 5 5t6 6 M52 5q-9 4 -5 11t-5 5 M72 31q-9 -4 -10 3t-8 5 M24 34q-3 -9 -10 -4 M11 62q9 -7 12 1 M45 56q-6 7 4 9t7 8 M77 66l-5 -7'/%3E%3C/g%3E%3C/svg%3E")` | Style-specific token |
| `--yellow` | `#f3c64f` | Style-specific token |

**Palette:** `#f0e9dc`, `#222526`, `#e6a3b6`, `#284c9c`, `#f3c64f`, `#367d6b`, `#c84239`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Century Gothic stack, text `#222526` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 86px | 900 | 71.38px | -8.17px | #222526 |
| `h2` | Century Gothic | 20px | 800 | 22px | -0.9px | #222526 |
| `p` | Century Gothic | 13px | 600 | 18.85px | 0.325px | #222526 |
| `.brand` | Century Gothic | 23.25px | 700 | 33.7125px | -1.395px | #222526 |
| `.metric` | Century Gothic | 76px | 800 | 74.48px | -7.6px | #222526 |
| `.index` | Courier New | 11px | 400 | normal | 0.55px | #222526 |
| `button` | Century Gothic | 15px | 800 | 21.75px | normal | #fff2d6 |
| `table` | Century Gothic | 12px | 400 | 17.4px | normal | #fff8e6 |
| `th` | Century Gothic | 12px | 700 | 17.4px | normal | #fff8e6 |
| `td` | Century Gothic | 12px | 400 | 17.4px | normal | #fff8e6 |
| `summary` | Century Gothic | 12px | 400 | 17.4px | normal | #fff8e6 |
| `.notice` | Century Gothic | 12px | 400 | 17.4px | normal | #fff2d6 |
| `.peak` | Century Gothic | 15px | 400 | 21.75px | normal | #222526 |
| `.reset` | Century Gothic | 12px | 800 | 17.4px | normal | #fff2d6 |
| `.notice-toggle` | Century Gothic | 12px | 800 | 17.4px | normal | #222526 |
| `.date strong` | Century Gothic | 16px | 700 | 24.8px | normal | #222526 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 86px | 50.688px | 53px |
| `h2` | 20px | 20px | 21px |
| `p` | 13px | 13px | 11px |
| `.date strong` | 16px | 16px | 13px |

### The Daily

Body: `16px/24.8px` Century Gothic stack, text `#222526` on `#f0e9dc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 75px | 700 | 75px | normal | #222526 |
| `h2` | Century Gothic | 51px | 700 | 58.65px | normal | #222526 |
| `p` | Century Gothic | 10.2px | 700 | 15.81px | 0.816px | #222526 |
| `.brand` | Century Gothic | 23.25px | 700 | 36.0375px | -1.395px | #222526 |
| `.kicker` | Century Gothic | 10.2px | 700 | 15.81px | 0.816px | #222526 |
| `button` | Century Gothic | 16px | 400 | 24.8px | normal | #222526 |
| `input` | Century Gothic | 11.25px | 400 | 17.4375px | normal | #222526 |
| `select` | Century Gothic | 11.25px | 400 | normal | normal | #222526 |
| `label` | Century Gothic | 11.25px | 400 | 17.4375px | normal | #222526 |
| `.footer` | Century Gothic | 10.8px | 400 | 16.74px | normal | #222526 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Century Gothic stack, text `#222526` on `#f0e9dc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 78px | 700 | 74.1px | -5.46px | #222526 |
| `h2` | Century Gothic | 20.25px | 700 | 22.275px | -0.81px | #222526 |
| `h3` | Century Gothic | 18px | 700 | 20.7px | -0.45px | #222526 |
| `p` | Century Gothic | 10.2px | 700 | 15.81px | 0.816px | #222526 |
| `.brand` | Century Gothic | 23.25px | 700 | 36.0375px | -1.395px | #222526 |
| `.kicker` | Century Gothic | 10.2px | 700 | 15.81px | 0.816px | #222526 |
| `button` | Century Gothic | 11.25px | 400 | 17.4375px | normal | #222526 |
| `input` | Century Gothic | 11.25px | 400 | 17.4375px | normal | #222526 |
| `select` | Century Gothic | 11.25px | 400 | normal | normal | #222526 |
| `label` | Century Gothic | 11.25px | 400 | 17.4375px | normal | #222526 |
| `.footer` | Century Gothic | 10.8px | 400 | 16.74px | normal | #222526 |
| `.notice` | Century Gothic | 12.75px | 400 | 19.7625px | normal | #222526 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 78px | 46.08px | 39px |

### Design System

Body: `16px/24.8px` Century Gothic stack, text `#222526` on `#f0e9dc`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 78px | 700 | 74.1px | -5.46px | #222526 |
| `h2` | Century Gothic | 15px | 700 | 19.5px | -0.375px | #222526 |
| `p` | Century Gothic | 10.2px | 700 | 15.81px | 0.816px | #222526 |
| `.kicker` | Century Gothic | 10.2px | 700 | 15.81px | 0.816px | #222526 |
| `button` | Century Gothic | 11.25px | 700 | 17.4375px | normal | #222526 |
| `input` | Century Gothic | 16px | 400 | 24px | normal | #222526 |
| `select` | Century Gothic | 12.75px | 400 | normal | normal | #222526 |
| `table` | Century Gothic | 13.5px | 400 | 20.925px | normal | #222526 |
| `th` | Century Gothic | 13.5px | 700 | 20.925px | normal | #222526 |
| `td` | Century Gothic | 13.5px | 400 | 20.925px | normal | #222526 |
| `.badge` | Century Gothic | 11.25px | 400 | 17.4375px | normal | #fff8e6 |
| `.state` | Century Gothic | 11.7px | 400 | 18.135px | normal | #222526 |
| `summary` | Century Gothic | 16px | 700 | 24.8px | normal | #222526 |
| `label` | Century Gothic | 16px | 400 | 24px | normal | #fff2d6 |
| `.component-number` | Courier New | 11px | 400 | normal | -0.375px | #222526 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 78px | 46.08px | 39px |

Use the local geometric sans stack for headings, controls and readings. Tray tabs use Courier New with a monospace fallback.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `objects` (entry `memphis` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 10px · bottom 1px solid #222526 | flex · padding 0px 0px 10px · bottom 1px solid #222526 | flex · padding 0px 0px 10px · bottom 1px solid #222526 |
| `.bar` | flex · padding 16px · bottom 1px solid #80776b | flex · padding 16px · bottom 1px solid #80776b | flex · padding 16px · bottom 1px solid #80776b |
| `.identity` | grid · 2 tracks · gap 24px · padding 25px 0px 26px | grid · 2 tracks · gap 24px · padding 25px 0px 26px | grid · 2 tracks · gap 12px · padding 24px 0px 22px |
| `.date` | block flow | block flow | block flow |
| `.weather` | flex · padding 19px 22px 0px | flex · padding 19px 17px 0px | flex · padding 19px 17px 0px |
| `.energy` | flex · padding 20px 21px 19px | flex · padding 17px | flex · padding 17px |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px · bottom 1px solid #80776b | flex · padding 16px · bottom 1px solid #80776b | flex · padding 16px · bottom 1px solid #80776b |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 16px · top 1px solid #80776b | flex · padding 16px · top 1px solid #80776b | flex · padding 16px · top 1px solid #80776b |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px · bottom 1px solid #80776b | flex · padding 16px · bottom 1px solid #80776b | flex · padding 16px · bottom 1px solid #80776b |
| `.data-row` | bottom 8px solid #367d6b | bottom 8px solid #367d6b | bottom 8px solid #367d6b |
| `.footer` | flex · padding 16px · top 1px solid #80776b | flex · padding 16px · top 1px solid #80776b | flex · padding 16px · top 1px solid #80776b |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | block flow | block flow | block flow |
| `.component-demo` | column span 2 · padding 24px · top 12px solid #367d6b | column span 3 · padding 24px · top 12px solid #367d6b | column 1 / -1 · padding 22px · top 12px solid #367d6b |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-memphis.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Century Gothic 11.25px/700 · #222526 on #f3c64f · border 2px solid #222526 · radius 50% · padding 8px · shadow #ad8b70 3px 4px 0px 0px |
| Actions | `Disabled button` | Century Gothic 11.25px/700 · #222526 on #fff2d6 · border 2px solid #222526 · radius 50% · padding 8px · opacity 0.55 |
| Form validation | `Text input` | Century Gothic 16px · #222526 on #fff2d6 · border bottom 5px solid #f3c64f · padding 10px |
| Selection | `Select` | Century Gothic 12.75px · #222526 on #fff2d6 · border 1px solid #80776b · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Century Gothic 16px · #222526 on #fff2d6 · border 2px solid #222526 · radius 50% · padding 7.5px 10.5px · shadow #ad8b70 3px 4px 0px 0px · accent-color #284c9c |
| Navigation | `Nav button` | Century Gothic 12px/700 · #222526 on #f3c64f · padding 12px 22px · shadow #222526 0px -4px 0px 0px inset |
| Navigation | `Pressed nav button` | Century Gothic 12px/700 · #222526 on #f3c64f · padding 12px 22px · shadow #222526 0px -4px 0px 0px inset |
| Data table | `Table` | Century Gothic 13.5px · #222526 on #f8ecd0 |
| Data table | `Header cell` | Century Gothic 13.5px/700 · #222526 · border bottom 3px solid #222526 · padding 10px 6px |
| Data table | `Body cell` | Century Gothic 13.5px · #222526 · border bottom 1px solid #80776b · padding 10px 6px |
| Notification | `Alert panel` | Century Gothic 16px · #fff2d6 |
| Modal dialog | `Dialog (opened)` | Century Gothic 16px · #222526 on #fff2d6 · border top 16px solid #284c9c, left 10px solid #367d6b · padding 30px · shadow #c9bba1 7px 8px 0px 0px |
| Progress | `Progress bar` | Century Gothic 16px · #222526 on #fff2d6 · border 2px solid #222526 · accent-color #284c9c |
| Progress | `Range input` | Century Gothic 16px · #222526 · border 1px solid #80776b · accent-color #284c9c |
| Status indicators | `Badge` | Century Gothic 11.25px · #fff8e6 on #367d6b · radius 50% · padding 4.5px 9px |
| Status indicators | `Status indicator` | Century Gothic 11.7px · #222526 |
| Disclosure | `Disclosure` | Century Gothic 16px · #222526 on #fff2d6 · border bottom 7px solid #367d6b · padding 16px 18px |
| Disclosure | `Summary` | Century Gothic 16px/700 · #222526 |
| Search | `Search input` | Century Gothic 16px · #222526 on #fff2d6 · border 2px solid #222526 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.unit` “°C” | `#111111` solid 3px, offset 4px |
| Pulse | `button.unit` “°F” | `#111111` solid 3px, offset 4px |
| The Daily | `input` “” | `#222526` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#222526` solid 3px, offset 4px |
| Archive | `input` “” | `#222526` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#222526` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#222526` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#222526` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.unit` “°C” | bg `#222526`, text `#fff2d6`, shadow rgba(0, 0, 0, 0.067) 0px -3px 0px 0px inset | bg `#222526`, text `#fff2d6`, shadow rgba(0, 0, 0, 0.067) 0px -3px 0px 0px inset, filter brightness(0.95) |
| The Daily | `button` “Show saved” | bg `#fff2d6`, text `#222526`, shadow rgba(0, 0, 0, 0.067) 0px -2px 0px 0px inset | bg `#fff2d6`, text `#222526`, shadow rgba(0, 0, 0, 0.067) 0px -2px 0px 0px inset, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fff2d6`, text `#222526`, shadow rgba(0, 0, 0, 0.067) 0px -2px 0px 0px inset | bg `#fff2d6`, text `#222526`, shadow rgba(0, 0, 0, 0.067) 0px -2px 0px 0px inset, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f3c64f`, text `#222526`, shadow #ad8b70 3px 4px 0px 0px | bg `#f3c64f`, text `#222526`, shadow #ad8b70 3px 4px 0px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.unit` “°C” | bg `#222526`, text `#fff2d6`, shadow rgba(0, 0, 0, 0.067) 0px -3px 0px 0px inset, marker none |
| Pulse | `button.range` “Today” | bg `#f3c64f`, text `#222526`, shadow rgba(0, 0, 0, 0.133) 0px -2px 0px 0px inset, marker none |
| Design System | `button` “Overview” | bg `#f3c64f`, text `#222526`, shadow #222526 0px -4px 0px 0px inset, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#222526` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `transparent` — Pulse.
Computed on `body` at 1440px: `color-scheme: normal`, background `#f0e9dc` (light background) — The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 186 elements transition, 0 animate.
- **The Daily:** 0 of 65 elements transition, 0 animate.
- **Archive:** 0 of 99 elements transition, 0 animate.
- **Design System:** 0 of 167 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A description of *Carlton* as a bookcase misses the drawers. Calling it a partition leaves out the way it holds books. Even its materials send mixed signals. In the Met’s account, inexpensive laminate covers an object made with considerable craft for an expensive market. This willingness to leave several readings open makes Memphis an instructive case of postmodern design.

Our translation starts with the idea that a room can hold several unmistakably different objects. Software imposes a limit on that freedom. A visitor can enjoy guessing what a piece of furniture resembles. Guessing which shape changes a setting quickly becomes tiresome.

## Visual grammar

A pink surround frames a sheet of black squiggles behind the yellow disc. Dark outlines separate the pieces where their edges meet. The broad circular weather display and the rectangular chart occupy unequal volumes. A geometric sans serif runs through both, with small monospaced labels on the Archive trays. The pattern sits on the surround, leaving a quiet surface under each reading.

## Interaction

The weather disc is the largest circle in Pulse, yet the two much smaller unit buttons beneath it do the work. Press one and the number changes in place. A similar division applies to the red notice. Its colour helps you find the delay, while a labelled button lets you hide the message. The transit line still reports the delay.

## Do and do not

| Do | Do not |
|---|---|
| Give each task a recognisable silhouette. | Place a busy pattern beneath a field label or paragraph. |
| Keep the unit buttons close to the weather disc. | Style the reading itself as a button. |
| Use a consistent tab for each document identifier. | Stagger the lines within a document to match its tray. |

## Application translations

Pulse places the weather disc and blue electricity panel above a green support. Archive uses a different piece of furniture. A search panel stands at one end of a set of staggered document trays. Choose a title and its details appear on a blue reading stand. Saving the item is a separate action on the tray.

The Daily gives each story an illustration and a number. Opening the story clears the neighbouring objects to make room for reading. The Design System brings the objects back together. Look for the graduated scale above the progress indicator, where a repeated graphic mark helps estimate a value.

The Design System page (`showroom/system-memphis.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The weather and electricity readings are hard to confuse, even at a glance. In Archive the reverse problem appears. Offset trays make it harder to run the eye down a column of dates. The cost of giving each record a silhouette becomes clearer as the list grows.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-memphis.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 80 |
| Information density | 55 |
| Physical materiality | 45 |
| Visual expressiveness | 90 |
| Geometric abstraction | 90 |
| Chromatic richness | 75 |

## Sources

- [Vitra Design Museum — Memphis, 40 Years of Kitsch and Elegance (PDF)](https://www.design-museum.de/fileadmin/user_upload/Downloads/Presseseite/Pressetexte/VDM-Memphis-Press-release-EN.pdf)
- [The Metropolitan Museum of Art — Ettore Sottsass, Carlton Room Divider, 1981](https://www.metmuseum.org/art/collection/search/486989)
- [Design Museum, London — Memphis, including Bedin’s Superlamp and Sowden’s Oberoi, 1981](https://designmuseum.org/memphis)
