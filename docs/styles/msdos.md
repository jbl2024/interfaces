# MS-DOS TUI

**Classification:** Interface paradigm · 1983 · MS-DOS 2.0
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-msdos.html` · `showroom/daily-msdos.html` · `showroom/archive-msdos.html` · `showroom/system-msdos.html` (all twelve component categories on one page) · `showroom/component-msdos.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.msdos`; canonical composition profile `console` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py msdos`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Full-screen text applications with separate areas for a query, its matches and the selected record.

Why does a search for “the” turn up Cities in print? There’s no “the” in the title, the author’s name or the subject. It’s the first result in a list of four.

## Design tokens

Resolved custom properties on `body.msdos`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#000077` | Page background |
| `--fg` | `#ffffdd` | Primary text and foreground |
| `--surface` | `#000099` | Panel / raised surface |
| `--edge` | `#aaaadd` | Borders, rules, separators |
| `--accent` | `#ffff77` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Body font stack |
| `--font-display` | `'VT323', ui-monospace, Menlo, Consolas, monospace` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#000077`, `#ffffdd`, `#ffff77`, `#000099`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Mono stack, text `#ffffdd` on `#000077`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | ui-monospace | 45px | 700 | 46.8px | normal | #ffffdd |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #ffff77 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `.brand` | VT323 | 23.25px | 700 | 36.0375px | -1.395px | #ffffdd |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `.metric` | IBM Plex Mono | 90px | 700 | 81px | -5.4px | #ffffdd |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffff77 |
| `.state` | IBM Plex Mono | 11.7px | 400 | 18.135px | normal | #ffffdd |
| `.footer` | IBM Plex Mono | 10.8px | 400 | 16.74px | normal | #ffffdd |
| `.notice` | IBM Plex Mono | 12px | 400 | 18.6px | normal | #ffffdd |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #ffffdd |
| `.peak` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffffdd |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 30.72px | 37.5px |
| `.metric` | 90px | 60px | 60px |

### The Daily

Body: `16px/24.8px` IBM Plex Mono stack, text `#ffffdd` on `#000077`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | ui-monospace | 45px | 700 | 46.8px | normal | #ffffdd |
| `h2` | VT323 | 36px | 700 | 41.4px | normal | #ffffdd |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `.brand` | VT323 | 23.25px | 700 | 36.0375px | -1.395px | #ffffdd |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffff77 |
| `input` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #ffff77 |
| `select` | IBM Plex Mono | 11.25px | 400 | normal | normal | #ffff77 |
| `label` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #ffffdd |
| `.footer` | IBM Plex Mono | 10.8px | 400 | 16.74px | normal | #ffffdd |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 30.72px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Mono stack, text `#ffffdd` on `#000077`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | ui-monospace | 45px | 700 | 46.8px | normal | #ffffdd |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #ffff77 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `.brand` | VT323 | 23.25px | 700 | 36.0375px | -1.395px | #ffffdd |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffff77 |
| `input` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #ffff77 |
| `select` | IBM Plex Mono | 11.25px | 400 | normal | normal | #ffff77 |
| `label` | IBM Plex Mono | 11.25px | 400 | 17.4375px | normal | #ffffdd |
| `.footer` | IBM Plex Mono | 10.8px | 400 | 16.74px | normal | #ffffdd |
| `.notice` | IBM Plex Mono | 12px | 400 | 18.6px | normal | #ffffdd |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 30.72px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Mono stack, text `#ffffdd` on `#000077`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Mono | 45px | 700 | 45.9px | normal | #ffffdd |
| `h2` | IBM Plex Mono | 14.25px | 700 | 18.525px | 1.14px | #ffff77 |
| `p` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `.kicker` | IBM Plex Mono | 10.2px | 700 | 15.81px | 0.816px | #ffffdd |
| `button` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffff77 |
| `input` | IBM Plex Mono | 16px | 400 | 24px | normal | #ffff77 |
| `select` | IBM Plex Mono | 16px | 400 | normal | normal | #ffff77 |
| `table` | IBM Plex Mono | 13.5px | 400 | 20.925px | normal | #ffffdd |
| `th` | IBM Plex Mono | 13.5px | 700 | 20.925px | normal | #ffffdd |
| `td` | IBM Plex Mono | 13.5px | 400 | 20.925px | normal | #ffffdd |
| `.badge` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffffdd |
| `.state` | IBM Plex Mono | 11.7px | 400 | 18.135px | normal | #ffffdd |
| `summary` | IBM Plex Mono | 16px | 400 | 24.8px | normal | #ffffdd |
| `label` | IBM Plex Mono | 16px | 400 | 24px | normal | #ffffdd |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.14px | #ffff77 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `console` (entry `msdos` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #aaaadd | flex · padding 9px 0px 0px · top 1px solid #aaaadd | flex · padding 9px 0px 0px · top 1px solid #aaaadd |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #aaaadd | flex · padding 9px 0px 0px · top 1px solid #aaaadd | flex · padding 9px 0px 0px · top 1px solid #aaaadd |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd | flex · padding 10px · top 4px double #aaaadd · bottom 4px double #aaaadd |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #aaaadd | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #aaaadd | grid · 1 × 306px · gap 16px · padding 22px 0px · bottom 1px solid #aaaadd |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #aaaadd | flex · padding 9px 0px 0px · top 1px solid #aaaadd | flex · padding 9px 0px 0px · top 1px solid #aaaadd |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #aaaadd · bottom 1px solid #aaaadd | padding 15px · top 1px solid #aaaadd · bottom 1px solid #aaaadd | padding 15px · top 1px solid #aaaadd · bottom 1px solid #aaaadd |
| `.system-grid` | grid · 2 × 571px · gap 26px | grid · 2 × 346px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px · top 3px double #aaaadd · bottom 3px double #aaaadd | padding 22px · top 3px double #aaaadd · bottom 3px double #aaaadd | padding 22px · top 3px double #aaaadd · bottom 3px double #aaaadd |
| `.reference-index` | grid · 3 × 362px · gap 20px · padding 18px · top 3px double #aaaadd · bottom 3px double #aaaadd | grid · 3 × 211.328px · gap 20px · padding 18px · top 3px double #aaaadd · bottom 3px double #aaaadd | grid · 2 × 168px · gap 16px · padding 16px 0px · top 3px double #aaaadd · bottom 3px double #aaaadd |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-msdos.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Mono 16px · #ffff77 on #000077 · border 1px solid #aaaadd · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px |
| Actions | `Disabled button` | IBM Plex Mono 16px · #ffff77 on #000077 · border 1px solid #aaaadd · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Mono 16px · #ffff77 on #000077 · border 1px solid #aaaadd · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px |
| Selection | `Select` | IBM Plex Mono 16px · #ffff77 on #000077 · border 1px solid #aaaadd · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px |
| Binary state | `Checkbox` | IBM Plex Mono 16px · #ffff77 on #000077 · shadow #000000 3px 3px 0px 0px · accent-color #ffff77 |
| Navigation | `Nav button` | IBM Plex Mono 16px · #111820 on #ffff77 · border 1px solid #ffff77 · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px |
| Navigation | `Pressed nav button` | IBM Plex Mono 16px · #111820 on #ffff77 · border 1px solid #ffff77 · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px |
| Data table | `Table` | IBM Plex Mono 13.5px · #ffffdd |
| Data table | `Header cell` | IBM Plex Mono 13.5px/700 · #ffffdd · border bottom 1px solid #aaaadd · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Mono 13.5px · #ffffdd · border bottom 1px solid #aaaadd · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Mono 16px · #ffffdd on #000099 · border 1px solid #aaaadd · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Mono 16px · #ffffdd on #000099 · border 2px solid #aaaadd · padding 28px |
| Progress | `Progress bar` | IBM Plex Mono 16px · #ffffdd · accent-color #ffff77 |
| Progress | `Range input` | IBM Plex Mono 16px · #ffff77 on #000077 · border 1px solid #aaaadd · shadow #000000 3px 3px 0px 0px · accent-color #ffff77 |
| Status indicators | `Badge` | IBM Plex Mono 16px · #ffffdd · border 1px solid #aaaadd · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Mono 11.7px · #ffffdd |
| Disclosure | `Disclosure` | IBM Plex Mono 16px · #ffffdd · border bottom 1px solid #aaaadd · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Mono 16px · #ffffdd |
| Search | `Search input` | IBM Plex Mono 16px · #ffff77 on #000077 · border 1px solid #aaaadd · padding 7.5px 10.5px · shadow #000000 3px 3px 0px 0px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#e5c779` solid 3px, offset 4px |
| Pulse | `button` “Today” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px | bg `#000077`, text `#ffff77`, shadow #000000 3px 3px 0px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#ffff77`, text `#111820`, shadow #000000 3px 3px 0px 0px, marker none |
| Pulse | `button` “°C” | bg `#ffff77`, text `#111820`, shadow #000000 3px 3px 0px 0px, marker none |
| Design System | `button` “Overview” | bg `#ffff77`, text `#111820`, shadow #000000 3px 3px 0px 0px, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#ffff77` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#000077` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 90 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
- **Archive:** 0 of 79 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The search field filters the list as the reader types. A title opens the full record, which may contain the only occurrence of the search term.

## Visual grammar

The desktop layout puts the query across the top and the list and inspector in adjacent blue frames. Underlines distinguish the yellow titles from the author lines.

## Interaction

Enter “the”, then append a space and an s. The count falls from four records to one. An h clears the last result and brings up the empty message.

## Do and do not

| Do | Do not |
|---|---|
| Keep the search term in view beside the results on wide screens. | Make the query look like a command awaiting Enter. |
| Label the count with the thing being counted. | Count repeated words as separate records. |
| Keep the description available when it explains a match. | Assume that the title contains the search term. |

## Application translations

- **Pulse** — The links below the temperature lead back to Systems and Energy in the other panel.
- **The Daily** — Search for “journal” and read the article alongside the query on a wide screen.
- **Archive** — A search for “the” returns four records, including a match in the description of Cities in print.
- **Design System** — The sort button changes the direction shown above the table and reverses the order of the years.

The Design System page (`showroom/system-msdos.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The count gives the number of records. A reader looking for the next occurrence inside a record has no equivalent of the DOS editor’s Repeat Last Find.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-msdos.html`) render and reset without errors.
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
| Ornamentation | 40 |
| Information density | 85 |
| Physical materiality | 90 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 25 |

## Sources

- [Computer History Museum — Release of the MS-DOS source code, versions 1.1 and 2.0](https://computerhistory.org/press-releases/ms-source-code/)
- [PCjs — Microsoft MS-DOS 5.00, 360K disk 4 directory](https://www.pcjs.org/software/pcx86/sys/dos/microsoft/5.00/)
- [Microsoft Knowledge Base — MS-DOS EDIT and QBASIC Command Line Switches, Q81360, archived copy](https://jeffpar.github.io/kbarchive/kb/081/Q81360/)
- [Noel Kantaris — A Concise User’s Guide to MS-DOS 5, Bernard Babani, 1992, pp. 55 and 61](https://www.worldradiohistory.com/UK/Bernards-And-Babani/Babani/Babani-318-A-Concise-Users-Guide-To-MS-Dos-5.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
