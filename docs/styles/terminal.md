# Terminal UI

**Classification:** Interface paradigm · 1964 · IBM 2260 display station
**Family:** Digital archaeology · **Collections:** Forgotten Computers, Foundations
**Specimens:** `showroom/pulse-terminal.html` · `showroom/daily-terminal.html` · `showroom/archive-terminal.html` · `showroom/system-terminal.html` (all twelve component categories on one page) · `showroom/component-terminal.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.terminal`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py terminal`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Green type, fixed columns and a catalogue that answers halfway through a word.

Press Enter on an IBM 2260 and a small rectangle appears where the cursor was. Has your message gone through? The operator’s manual calls the rectangle a check symbol. The message went nowhere.

## Design tokens

Resolved custom properties on `body.terminal`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#101c16` | Page background |
| `--fg` | `#bce9c7` | Primary text and foreground |
| `--surface` | `#15251c` | Panel / raised surface |
| `--edge` | `#587663` | Borders, rules, separators |
| `--accent` | `#e8c477` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#142019` | Text/icon colour on accent fills |
| `--focus` | `#e8c477` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'Share Tech Mono', ui-monospace, Menlo, Consolas, monospace` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#101c16`, `#bce9c7`, `#e8c477`, `#365445`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Mono stack, text `#bce9c7` on `#101c16`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Share Tech Mono | 40.5px | 700 | 50.625px | -2.025px | #bce9c7 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `.brand` | Share Tech Mono | 16.5px | 700 | 25.575px | normal | #bce9c7 |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `.metric` | IBM Plex Mono | 86.4px | 700 | 77.76px | -4.32px | #bce9c7 |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #142019 |
| `.state` | IBM Plex Mono | 11.7px | 400 | 18.135px | normal | #bce9c7 |
| `.footer` | IBM Plex Mono | 10.8px | 400 | 16.74px | normal | #bce9c7 |
| `.notice` | IBM Plex Mono | 12px | 400 | 18.6px | normal | #bce9c7 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #bce9c7 |
| `.peak` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #bce9c7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40.5px | 25.5px | 25.5px |
| `.metric` | 86.4px | 52.5px | 52.5px |

### The Daily

Body: `16px/24.8px` IBM Plex Mono stack, text `#bce9c7` on `#101c16`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Share Tech Mono | 40.5px | 700 | 50.625px | -2.025px | #bce9c7 |
| `h2` | Share Tech Mono | 15px | 700 | 16.5px | normal | #bce9c7 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `.brand` | Share Tech Mono | 16.5px | 700 | 25.575px | normal | #bce9c7 |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #bce9c7 |
| `input` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #bce9c7 |
| `select` | IBM Plex Mono | 11.25px | 400 | normal | normal | #bce9c7 |
| `label` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #bce9c7 |
| `.footer` | IBM Plex Mono | 10.8px | 400 | 16.74px | normal | #bce9c7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40.5px | 25.5px | 25.5px |
| `h2` | 15px | 15px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Mono stack, text `#bce9c7` on `#101c16`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Share Tech Mono | 40.5px | 700 | 50.625px | -2.025px | #bce9c7 |
| `h2` | Share Tech Mono | 20.25px | 700 | 22.275px | normal | #bce9c7 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `.brand` | Share Tech Mono | 16.5px | 700 | 25.575px | normal | #bce9c7 |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #bce9c7 |
| `input` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #bce9c7 |
| `select` | IBM Plex Mono | 11.25px | 400 | normal | normal | #bce9c7 |
| `label` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #bce9c7 |
| `.footer` | IBM Plex Mono | 10.8px | 400 | 16.74px | normal | #bce9c7 |
| `.notice` | IBM Plex Mono | 12px | 400 | 18.6px | normal | #bce9c7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 40.5px | 25.5px | 25.5px |

### Design System

Body: `16px/24.8px` IBM Plex Mono stack, text `#bce9c7` on `#101c16`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Mono | 45px | 500 | normal | -1.8px | #bce9c7 |
| `h2` | IBM Plex Mono | 13.5px | 700 | 17.55px | 1.08px | #e8c477 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #bce9c7 |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #bce9c7 |
| `input` | IBM Plex Mono | 16px | 400 | 24px | normal | #bce9c7 |
| `select` | IBM Plex Mono | 16px | 400 | normal | normal | #bce9c7 |
| `table` | IBM Plex Mono | 13.5px | 400 | 20.925px | normal | #bce9c7 |
| `th` | IBM Plex Mono | 13.5px | 700 | 20.925px | normal | #bce9c7 |
| `td` | IBM Plex Mono | 13.5px | 400 | 20.925px | normal | #bce9c7 |
| `.badge` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #bce9c7 |
| `.state` | IBM Plex Mono | 11.7px | 400 | 18.135px | normal | #bce9c7 |
| `summary` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #bce9c7 |
| `label` | IBM Plex Mono | 16px | 400 | 24px | normal | #bce9c7 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.08px | #e8c477 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 |
| `.energy` | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 |
| `.pulse-layout` | block flow | block flow | block flow |
| `.panel` | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 |
| `.lead` | flex · padding 15px 0px | flex · padding 15px 0px | flex · padding 15px 0px |
| `.digest` | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #587663 | flex · padding 9px 0px 0px · top 1px solid #587663 | flex · padding 9px 0px 0px · top 1px solid #587663 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #587663 | flex · padding 9px 0px 0px · top 1px solid #587663 | flex · padding 9px 0px 0px · top 1px solid #587663 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 | flex · padding 16px 0px · top 1px solid #bce9c7 · bottom 1px solid #bce9c7 |
| `.archive-layout` | block flow | block flow | block flow |
| `.data-row` | grid · 2 tracks · gap 16px · padding 20px 0px · bottom 1px dashed #587663 | grid · 2 tracks · gap 16px · padding 20px 0px · bottom 1px dashed #587663 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px dashed #587663 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #587663 | flex · padding 9px 0px 0px · top 1px solid #587663 | flex · padding 9px 0px 0px · top 1px solid #587663 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 | padding 24px · top 1px solid #587663 · bottom 1px solid #587663 |
| `.system-grid` | grid · 2 × 520px · gap 24px | grid · 2 × 344px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px · top 1px solid #587663 · bottom 1px solid #587663 | padding 22px · top 1px solid #587663 · bottom 1px solid #587663 | padding 22px 0px · top 1px solid #587663 · bottom 1px solid #587663 |
| `.reference-index` | grid · 3 tracks · gap 20px · padding 20px · top 1px solid #587663 · bottom 1px solid #587663 | grid · 3 × 210px · gap 20px · padding 20px · top 1px solid #587663 · bottom 1px solid #587663 | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #587663 · bottom 1px solid #587663 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-terminal.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Mono 16px · #bce9c7 on #101c16 · accent-color #e8c477 |
| Navigation | `Nav button` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Mono 13.5px · #bce9c7 |
| Data table | `Header cell` | IBM Plex Mono 13.5px/700 · #bce9c7 · border bottom 1px solid #587663 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Mono 13.5px · #bce9c7 · border bottom 1px solid #587663 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Mono 16px · #bce9c7 · border 1px solid #587663 · padding 24px |
| Modal dialog | `Dialog (opened)` | IBM Plex Mono 16px · #bce9c7 on #15251c · border 2px solid #587663 · padding 16px |
| Progress | `Progress bar` | IBM Plex Mono 16px · #bce9c7 · accent-color #e8c477 |
| Progress | `Range input` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · accent-color #e8c477 |
| Status indicators | `Badge` | IBM Plex Mono 16px · #bce9c7 · border 1px solid #587663 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Mono 11.7px · #bce9c7 |
| Disclosure | `Disclosure` | IBM Plex Mono 16px · #bce9c7 |
| Disclosure | `Summary` | IBM Plex Mono 16px · #bce9c7 |
| Search | `Search input` | IBM Plex Mono 16px · #bce9c7 on #101c16 · border 1px solid #587663 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#e8c477` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#e8c477` solid 3px, offset 4px |
| The Daily | `input` “” | `#e8c477` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e8c477` solid 3px, offset 4px |
| Archive | `input` “” | `#e8c477` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e8c477` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e8c477` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e8c477` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#e8c477`, text `#142019` | bg `#e8c477`, text `#142019`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#101c16`, text `#bce9c7` | bg `#101c16`, text `#bce9c7`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#101c16`, text `#bce9c7` | bg `#101c16`, text `#bce9c7`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#101c16`, text `#bce9c7` | bg `#101c16`, text `#bce9c7`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#e8c477`, text `#142019`, marker none |
| Pulse | `button` “Today” | bg `#e8c477`, text `#142019`, marker none |
| Design System | `button` “Overview” | bg `#101c16`, text `#bce9c7`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#bce9c7` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#101c16` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 74 elements transition, 0 animate.
- **The Daily:** 0 of 45 elements transition, 0 animate.
- **Archive:** 0 of 69 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Show when input takes effect. Each keystroke in the catalogue changes the results, while opening a record takes a separate action.

## Visual grammar

Keep the monospaced record letters on a common edge. Underline the titles. Leave enough space between the green heading and the search field to see where input begins.

## Interaction

Keep keyboard focus in Search while the count changes. Backspace must recover the previous matches even after a search returns no results.

## Do and do not

| Do | Do not |
|---|---|
| Label the field where typing starts. | Style an inert heading as an editable prompt. |
| Report the match count as the query changes. | Clear the search field when the last match disappears. |
| Keep each letter with its record when sorting. | Reassign identifiers to match the new row numbers. |

## Application translations

- **Pulse** — Unit and period switches update a household status report in green type.
- **The Daily** — Filter a bulletin of four dispatches and open a headline to read the full text.
- **Archive** — The result count changes with each letter typed into the search field.
- **Design System** — The sortable table shows the current order below the button for the next sort.

The Design System page (`showroom/system-terminal.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The command headings are fixed text. In Pulse, `status --daily` remains above the weekly sample. The period beside the meter identifies the data on screen.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-terminal.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 5 |
| Information density | 95 |
| Physical materiality | 0 |
| Visual expressiveness | 30 |
| Geometric abstraction | 75 |
| Chromatic richness | 10 |

## Sources

- [Columbia University — 1964 · IBM 2260 display station](https://www1.columbia.edu/cu/computinghistory/2260.html)
- [IBM — Operator Manual, IBM 2260 Display Station, second edition, 1968 (PDF)](https://www.columbia.edu/cu/computinghistory/2260manual1968.pdf)
- [GNU Emacs Manual — Incremental Search](https://www.gnu.org/software/emacs/manual/html_node/emacs/Incremental-Search.html)
- [GNU Emacs Manual — Basics of Incremental Search](https://www.gnu.org/software/emacs/manual/html_node/emacs/Basic-Isearch.html)
