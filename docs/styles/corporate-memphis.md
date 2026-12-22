# Corporate Memphis

**Classification:** Contemporary aesthetic · 2017 · Facebook commissions Alegria
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-corporate-memphis.html` · `showroom/daily-corporate-memphis.html` · `showroom/archive-corporate-memphis.html` · `showroom/system-corporate-memphis.html` (all twelve component categories on one page) · `showroom/component-corporate-memphis.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.corporate-memphis`; canonical composition profile `planes` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py corporate-memphis`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Flat illustrations with interchangeable parts and grounds of pink and green.

The open book in The Daily would do for a review of almost anything. Four purple strokes stand for the lines of print on each page. It takes the headline underneath to tell us we’re looking at a journal.

## Design tokens

Resolved custom properties on `body.corporate-memphis`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f0e5c6` | Page background |
| `--fg` | `#303544` | Primary text and foreground |
| `--surface` | `#fff7e2` | Panel / raised surface |
| `--edge` | `#bba987` | Borders, rules, separators |
| `--accent` | `#6f3a73` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'DM Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Plus Jakarta Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#f0e5c6`, `#303544`, `#6f3a73`, `#fff7e2`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` DM Sans stack, text `#303544` on `#f0e5c6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Plus Jakarta Sans | 75px | 500 | 78.75px | -3.75px | #303544 |
| `h2` | DM Sans | 10.8px | 700 | 16.2px | 0.756px | #303544 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `.brand` | Plus Jakarta Sans | 23.25px | 700 | 36.0375px | -1.395px | #303544 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `.metric` | Plus Jakarta Sans | 99px | 700 | 89.1px | -7.92px | #303544 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | DM Sans | 11.7px | 400 | 18.135px | normal | #303544 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #303544 |
| `.notice` | DM Sans | 12px | 400 | 18.6px | normal | #303544 |
| `.summary strong` | Plus Jakarta Sans | 22.5px | 700 | 34.875px | normal | #303544 |
| `.peak` | DM Sans | 16px | 400 | 24.8px | normal | #303544 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` DM Sans stack, text `#303544` on `#f0e5c6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Plus Jakarta Sans | 75px | 500 | 78.75px | -3.75px | #303544 |
| `h2` | Plus Jakarta Sans | 51px | 700 | 58.65px | normal | #303544 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `.brand` | Plus Jakarta Sans | 23.25px | 700 | 36.0375px | -1.395px | #303544 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #303544 |
| `input` | DM Sans | 11.25px | 400 | 17.4375px | normal | #303544 |
| `select` | DM Sans | 11.25px | 400 | normal | normal | #303544 |
| `label` | DM Sans | 11.25px | 400 | 17.4375px | normal | #303544 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #303544 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` DM Sans stack, text `#303544` on `#f0e5c6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Plus Jakarta Sans | 75px | 500 | 78.75px | -3.75px | #303544 |
| `h2` | DM Sans | 10.8px | 700 | 16.2px | 0.756px | #303544 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `.brand` | Plus Jakarta Sans | 23.25px | 700 | 36.0375px | -1.395px | #303544 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #303544 |
| `input` | DM Sans | 11.25px | 400 | 17.4375px | normal | #303544 |
| `select` | DM Sans | 11.25px | 400 | normal | normal | #303544 |
| `label` | DM Sans | 11.25px | 400 | 17.4375px | normal | #303544 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #303544 |
| `.notice` | DM Sans | 12px | 400 | 18.6px | normal | #303544 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |

### Design System

Body: `16px/24.8px` DM Sans stack, text `#303544` on `#f0e5c6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Plus Jakarta Sans | 72px | 700 | 73.44px | -2.88px | #303544 |
| `h2` | Plus Jakarta Sans | 16.5px | 500 | 21.45px | 1.32px | #303544 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #303544 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #303544 |
| `input` | DM Sans | 16px | 400 | 24px | normal | #303544 |
| `select` | DM Sans | 16px | 400 | normal | normal | #303544 |
| `table` | DM Sans | 13.5px | 400 | 20.925px | normal | #303544 |
| `th` | DM Sans | 13.5px | 700 | 20.925px | normal | #303544 |
| `td` | DM Sans | 13.5px | 400 | 20.925px | normal | #303544 |
| `.badge` | DM Sans | 16px | 400 | 24.8px | normal | #303544 |
| `.state` | DM Sans | 11.7px | 400 | 18.135px | normal | #303544 |
| `summary` | DM Sans | 16px | 400 | 24.8px | normal | #303544 |
| `label` | DM Sans | 16px | 400 | 24px | normal | #303544 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.32px | #303544 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `planes` (entry `corporate-memphis` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #bba987 | flex · padding 12px 0px · bottom 1px solid #bba987 | flex · padding 12px 0px · bottom 1px solid #bba987 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bba987 | flex · padding 9px 0px 0px · top 1px solid #bba987 | flex · padding 9px 0px 0px · top 1px solid #bba987 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #bba987 | flex · padding 12px 0px · bottom 1px solid #bba987 | flex · padding 12px 0px · bottom 1px solid #bba987 |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bba987 | flex · padding 9px 0px 0px · top 1px solid #bba987 | flex · padding 9px 0px 0px · top 1px solid #bba987 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #bba987 | flex · padding 12px 0px · bottom 1px solid #bba987 | flex · padding 12px 0px · bottom 1px solid #bba987 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 2px solid #c4b38c | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 2px solid #c4b38c | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 2px solid #c4b38c |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bba987 | flex · padding 9px 0px 0px · top 1px solid #bba987 | flex · padding 9px 0px 0px · top 1px solid #bba987 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #bba987 · bottom 1px solid #bba987 | padding 15px · top 1px solid #bba987 · bottom 1px solid #bba987 | padding 15px · top 1px solid #bba987 · bottom 1px solid #bba987 |
| `.system-grid` | grid · 3 tracks · gap 25px | grid · 2 × 338px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px | padding 26px 22px | padding 22px |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #bba987 | flex · padding 14px 0px · bottom 1px solid #bba987 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #bba987 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-corporate-memphis.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | DM Sans 16px · #303544 on #fff7e2 · border 2px solid #6f3a73 · radius 30px · padding 7.5px 10.5px |
| Actions | `Disabled button` | DM Sans 16px · #303544 on #fff7e2 · border 2px solid #6f3a73 · radius 30px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | DM Sans 16px · #303544 on #fff7e2 · border 1px solid #bba987 · padding 7.5px 10.5px |
| Selection | `Select` | DM Sans 16px · #303544 on #fff7e2 · border 1px solid #bba987 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | DM Sans 16px · #303544 on #fff7e2 · accent-color #6f3a73 |
| Navigation | `Nav button` | DM Sans 16px · #ffffff on #6f3a73 · border 2px solid #6f3a73 · radius 30px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | DM Sans 16px · #ffffff on #6f3a73 · border 2px solid #6f3a73 · radius 30px · padding 7.5px 10.5px |
| Data table | `Table` | DM Sans 13.5px · #303544 |
| Data table | `Header cell` | DM Sans 13.5px/700 · #303544 · border bottom 1px solid #bba987 · padding 10px 6px |
| Data table | `Body cell` | DM Sans 13.5px · #303544 · border bottom 1px solid #bba987 · padding 10px 6px |
| Notification | `Alert panel` | DM Sans 16px · #303544 on #fff7e2 · border 1px solid #bba987 · padding 15px |
| Modal dialog | `Dialog (opened)` | DM Sans 16px · #303544 on #fff7e2 · border 2px solid #bba987 · padding 28px |
| Progress | `Progress bar` | DM Sans 16px · #303544 · accent-color #6f3a73 |
| Progress | `Range input` | DM Sans 16px · #303544 on #fff7e2 · border 1px solid #bba987 · accent-color #6f3a73 |
| Status indicators | `Badge` | DM Sans 16px · #303544 · border 1px solid #bba987 · padding 4.5px 9px |
| Status indicators | `Status indicator` | DM Sans 11.7px · #303544 |
| Disclosure | `Disclosure` | DM Sans 16px · #303544 · border bottom 1px solid #bba987 · padding 12px 0px |
| Disclosure | `Summary` | DM Sans 16px · #303544 |
| Search | `Search input` | DM Sans 16px · #303544 on #fff7e2 · border 1px solid #bba987 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#6f3a73`, text `#ffffff` | bg `#6f3a73`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fff7e2`, text `#303544` | bg `#fff7e2`, text `#303544`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fff7e2`, text `#303544` | bg `#fff7e2`, text `#303544`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fff7e2`, text `#303544` | bg `#fff7e2`, text `#303544`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#6f3a73`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#6f3a73`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#6f3a73`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#303544` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f0e5c6` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 81 elements transition, 0 animate.
- **The Daily:** 0 of 65 elements transition, 0 animate.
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

The story drawing belongs to the article. Its coloured ground belongs to the slot the article occupies in the list.

## Visual grammar

Purple outlines on green and pink recur in the story drawings. A disc and a tilted ochre shape form the figure beside the Archive heading on a wide screen.

## Interaction

Filter the edition to the journal and clear the query. The book moves between first and second place. Saving an Archive entry changes its button and the total above the list.

## Do and do not

| Do | Do not |
|---|---|
| Keep the drawing recognisable on both grounds. | Use the colour behind a story as its category label. |
| Put the tick beside the title it belongs to. | Rely on a change of fill to confirm a save. |
| Give the illustration room beside the heading. | Let the figure overlap the search field on a phone. |

## Application translations

- **Pulse** — The weather fills the cream panel. A chart sits on pink below the green status panel.
- **The Daily** — Search for “journal” to see the same open book on a different ground.
- **Archive** — A purple button and a tick mark a saved title beneath the ochre figure.
- **Design System** — The table, progress bar and search field share the pink of every third panel.

The Design System page (`showroom/system-corporate-memphis.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The same pink can sit behind different subjects after a search. Readers need the byline and category to identify the story.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-corporate-memphis.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 55 |
| Ornamentation | 75 |
| Information density | 60 |
| Physical materiality | 30 |
| Visual expressiveness | 80 |
| Geometric abstraction | 60 |
| Chromatic richness | 85 |

## Sources

- [BUCK — Facebook Alegria, project account](https://buck.co/work/facebook-alegria)
- [Pablo Stanley — Humaaans, illustration library](https://www.humaaans.com/)
- [Josh Gabert-Doyon — Why does every advert look the same? Blame Corporate Memphis, WIRED, 2021](https://www.wired.com/story/corporate-memphis-design-tech/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
