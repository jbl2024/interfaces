# High-Tech Architecture

**Classification:** Design tradition · 1977 · Centre Pompidou opens
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-high-tech.html` · `showroom/daily-high-tech.html` · `showroom/archive-high-tech.html` · `showroom/system-high-tech.html` (all twelve component categories on one page) · `showroom/component-high-tech.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.high-tech`; canonical composition profile `services` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py high-tech`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A red crosspiece above two independent instruments.

At the Centre Pompidou in Paris, you can tell which way to go by the colour of the pipe. If you’re going upstairs, you want the one with people in it.

## Design tokens

Resolved custom properties on `body.high-tech`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eceddf` | Page background |
| `--fg` | `#162f3a` | Primary text and foreground |
| `--surface` | `#f9f8ed` | Panel / raised surface |
| `--edge` | `#64808a` | Borders, rules, separators |
| `--accent` | `#b7291f` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#eceddf`, `#162f3a`, `#b7291f`, `#f9f8ed`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Barlow Condensed stack, text `#162f3a` on `#eceddf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 75px | 700 | 75px | normal | #162f3a |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 0.756px | #162f3a |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #162f3a |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #162f3a |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #162f3a |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #162f3a |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #162f3a |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #162f3a |
| `.peak` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Barlow Condensed stack, text `#162f3a` on `#eceddf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 75px | 700 | 75px | normal | #162f3a |
| `h2` | Barlow Condensed | 51px | 700 | 58.65px | normal | #162f3a |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #162f3a |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #162f3a |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #162f3a |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #162f3a |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #162f3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Barlow Condensed stack, text `#162f3a` on `#eceddf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 75px | 700 | 75px | normal | #162f3a |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 0.756px | #162f3a |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `.brand` | Barlow Condensed | 23.25px | 700 | 36.0375px | -1.395px | #162f3a |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #162f3a |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #162f3a |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #162f3a |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #162f3a |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #162f3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |

### Design System

Body: `16px/24.8px` Barlow Condensed stack, text `#162f3a` on `#eceddf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 72px | 700 | 73.44px | -2.88px | #162f3a |
| `h2` | Barlow Condensed | 13.5px | 700 | 17.55px | 1.08px | #162f3a |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #162f3a |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |
| `input` | Barlow Condensed | 16px | 400 | 24px | normal | #162f3a |
| `select` | Barlow Condensed | 16px | 400 | normal | normal | #162f3a |
| `table` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #162f3a |
| `th` | Barlow Condensed | 13.5px | 700 | 20.925px | normal | #162f3a |
| `td` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #162f3a |
| `.badge` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #162f3a |
| `summary` | Barlow Condensed | 16px | 400 | 24.8px | normal | #162f3a |
| `label` | Barlow Condensed | 16px | 400 | 24px | normal | #162f3a |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.08px | #162f3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `services` (entry `high-tech` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 6px solid #d5b22d | flex · padding 12px 0px · bottom 6px solid #d5b22d | flex · padding 12px 0px · bottom 6px solid #d5b22d |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #64808a | flex · padding 9px 0px 0px · top 1px solid #64808a | flex · padding 9px 0px 0px · top 1px solid #64808a |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 6px solid #d5b22d | flex · padding 12px 0px · bottom 6px solid #d5b22d | flex · padding 12px 0px · bottom 6px solid #d5b22d |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #64808a | flex · padding 9px 0px 0px · top 1px solid #64808a | flex · padding 9px 0px 0px · top 1px solid #64808a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 6px solid #d5b22d | flex · padding 12px 0px · bottom 6px solid #d5b22d | flex · padding 12px 0px · bottom 6px solid #d5b22d |
| `.data-row` | grid · 2 tracks · gap 16px · padding 22px · bottom 1px solid #64808a | grid · 2 tracks · gap 16px · padding 22px · bottom 1px solid #64808a | grid · 1 × 298px · gap 16px · padding 22px · bottom 1px solid #64808a |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #64808a | flex · padding 9px 0px 0px · top 1px solid #64808a | flex · padding 9px 0px 0px · top 1px solid #64808a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #64808a · bottom 1px solid #64808a | padding 15px · top 1px solid #64808a · bottom 1px solid #64808a | padding 15px · top 1px solid #64808a · bottom 1px solid #64808a |
| `.system-grid` | grid · 3 × 368px · gap 24px · padding 0px 0px 0px 22px | grid · 2 × 318px · gap 24px · padding 0px 0px 0px 22px | grid · 1 × 348px · gap 28px |
| `.component-demo` | padding 24px · top 8px solid #276886 · bottom 1px solid #64808a | padding 24px 22px · top 8px solid #276886 · bottom 1px solid #64808a | padding 22px · top 8px solid #276886 · bottom 1px solid #64808a |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #64808a | flex · padding 14px 0px · bottom 1px solid #64808a | grid · 2 × 166px · gap 16px · padding 16px 0px · bottom 1px solid #64808a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-high-tech.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · padding 7.5px 10.5px |
| Actions | `Disabled button` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · padding 7.5px 10.5px |
| Selection | `Select` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Barlow Condensed 16px · #162f3a on #f9f8ed · accent-color #b7291f |
| Navigation | `Nav button` | Barlow Condensed 16px · #ffffff on #b7291f · border 1px solid #b7291f · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Barlow Condensed 16px · #ffffff on #b7291f · border 1px solid #b7291f · padding 7.5px 10.5px |
| Data table | `Table` | Barlow Condensed 13.5px · #162f3a |
| Data table | `Header cell` | Barlow Condensed 13.5px/700 · #162f3a · border bottom 1px solid #64808a · padding 10px 6px |
| Data table | `Body cell` | Barlow Condensed 13.5px · #162f3a · border bottom 1px solid #64808a · padding 10px 6px |
| Notification | `Alert panel` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · padding 15px |
| Modal dialog | `Dialog (opened)` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 2px solid #64808a · padding 28px |
| Progress | `Progress bar` | Barlow Condensed 16px · #162f3a · accent-color #b7291f |
| Progress | `Range input` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · accent-color #b7291f |
| Status indicators | `Badge` | Barlow Condensed 16px · #162f3a · border 1px solid #64808a · padding 4.5px 9px |
| Status indicators | `Status indicator` | Barlow Condensed 11.7px · #162f3a |
| Disclosure | `Disclosure` | Barlow Condensed 16px · #162f3a · border bottom 1px solid #64808a · padding 12px 0px |
| Disclosure | `Summary` | Barlow Condensed 16px · #162f3a |
| Search | `Search input` | Barlow Condensed 16px · #162f3a on #f9f8ed · border 1px solid #64808a · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “Today” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#f9f8ed`, text `#162f3a` | bg `#f9f8ed`, text `#162f3a`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f9f8ed`, text `#162f3a` | bg `#f9f8ed`, text `#162f3a`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f9f8ed`, text `#162f3a` | bg `#f9f8ed`, text `#162f3a`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f9f8ed`, text `#162f3a` | bg `#f9f8ed`, text `#162f3a`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#b7291f`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#b7291f`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#b7291f`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#162f3a` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#eceddf` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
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

Put the durable frame at the edges and let the contents change arrangement. A link between two readings needs evidence beyond a shared border.

## Visual grammar

Run red and blue uprights along the outer edges of Pulse. The twelve-pixel red divider belongs to the group below Systems. It ends inside the outer frame.

## Interaction

Week changes the period, peak and horizontal labels. In Progress the thumb, bar and percentage reflect one input.

## Do and do not

| Do | Do not |
|---|---|
| Keep the temperature key with its reading. | Leave the key above the chart when the layout stacks. |
| Label each branch of the display. | Use a shared rule to imply that the two instruments act together. |
| Check the yellow bars in one column. | Use every third position to identify a function. |

## Application translations

- **Pulse** — Week changes the peak beneath the red divider. The weather keeps its own unit.
- **The Daily** — Each headline sits beneath a separate blue horizontal bar.
- **Archive** — A blue vertical bar marks the left edge of each result.
- **Design System** — Yellow marks every third study, including Progress and Search.

The Design System page (`showroom/system-high-tech.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The yellow tops of the third column survive in a single column. Their regular spacing can suggest a category that the studies do not share.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-high-tech.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 30 |
| Information density | 90 |
| Physical materiality | 55 |
| Visual expressiveness | 55 |
| Geometric abstraction | 85 |
| Chromatic richness | 40 |

## Sources

- [Centre Pompidou — An iconic architecture, the colour code and the caterpillar](https://www.centrepompidou.fr/en/centre-pompidou-is-transforming-itself/an-iconic-architecture)
- [RSHP — Centre Pompidou, Paris, 1971–1977](https://rshp.com/projects/culture-and-leisure/centre-pompidou/)
- [RSHP — Lloyd’s of London, 1978–1986](https://rshp.com/projects/office/lloyds-of-london/)
- [W3C, ARIA Authoring Practices Guide — Slider Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/slider/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
