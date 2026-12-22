# Xerox PARC / Star

**Classification:** Interface paradigm · 1981 · Xerox Star workstation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-xerox-star.html` · `showroom/daily-xerox-star.html` · `showroom/archive-xerox-star.html` · `showroom/system-xerox-star.html` (all twelve component categories on one page) · `showroom/component-xerox-star.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.xerox-star`; canonical composition profile `documents` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py xerox-star`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Choosing a document and deciding what to do with it.

Choose the document first, then decide what to do with it. Our reading of the Xerox Star puts the objects of office work ahead of the commands. But do you have to open a book before you can save it?

## Design tokens

Resolved custom properties on `body.xerox-star`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#d4d4c9` | Page background |
| `--fg` | `#101410` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#252b25` | Borders, rules, separators |
| `--accent` | `#202820` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#d4d4c9`, `#101410`, `#202820`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#101410` on `#d4d4c9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 600 | 62.4px | -2.4px | #101410 |
| `h2` | IBM Plex Mono | 11.7px | 700 | normal | 1.17px | #ffffff |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | -1.395px | #101410 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #101410 |
| `button` | IBM Plex Sans | 16px | 700 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #101410 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #101410 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #101410 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #101410 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #101410 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 37.5px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#101410` on `#d4d4c9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 600 | 62.4px | -2.4px | #101410 |
| `h2` | IBM Plex Sans | 36px | 700 | 41.4px | normal | #101410 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | -1.395px | #101410 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `button` | IBM Plex Sans | 16px | 700 | 24.8px | normal | #101410 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #101410 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #101410 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #101410 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #101410 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 37.5px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#101410` on `#d4d4c9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 600 | 62.4px | -2.4px | #101410 |
| `h2` | IBM Plex Mono | 11.7px | 700 | normal | 1.17px | #ffffff |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `.brand` | IBM Plex Sans | 23.25px | 700 | 36.0375px | -1.395px | #101410 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `button` | IBM Plex Sans | 16px | 700 | 24.8px | normal | #101410 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #101410 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #101410 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #101410 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #101410 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #101410 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 37.5px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#101410` on `#d4d4c9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 72px | 700 | 73.44px | -2.88px | #101410 |
| `h2` | IBM Plex Sans | 13.5px | 600 | 17.55px | 1.08px | #ffffff |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #101410 |
| `button` | IBM Plex Sans | 16px | 700 | 24.8px | normal | #101410 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #101410 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #101410 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #101410 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #101410 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #101410 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #101410 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #101410 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #101410 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #101410 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.08px | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `documents` (entry `xerox-star` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #252b25 | flex · padding 9px 0px 0px · top 1px solid #252b25 | flex · padding 9px 0px 0px · top 1px solid #252b25 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 |
| `.article-list` | grid · 2 × 538px · gap 24px | grid · 2 × 348.969px · gap 24px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #252b25 | flex · padding 9px 0px 0px · top 1px solid #252b25 | flex · padding 9px 0px 0px · top 1px solid #252b25 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 | flex · padding 10px 14px · top 2px solid #101410 · bottom 2px solid #101410 |
| `.data-row` | padding 12px 14px · top 2px solid #101410 · bottom 2px solid #101410 | padding 12px 14px · top 2px solid #101410 · bottom 2px solid #101410 | padding 12px 14px · top 2px solid #101410 · bottom 2px solid #101410 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #252b25 | flex · padding 9px 0px 0px · top 1px solid #252b25 | flex · padding 9px 0px 0px · top 1px solid #252b25 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #252b25 · bottom 1px solid #252b25 | padding 15px · top 1px solid #252b25 · bottom 1px solid #252b25 | padding 15px · top 1px solid #252b25 · bottom 1px solid #252b25 |
| `.system-grid` | grid · 3 tracks · gap 26px | grid · 2 × 348.969px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 22px · top 2px solid #101410 · bottom 2px solid #101410 | padding 22px · top 2px solid #101410 · bottom 2px solid #101410 | padding 22px · top 2px solid #101410 · bottom 2px solid #101410 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #252b25 | flex · padding 14px 0px · bottom 1px solid #252b25 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #252b25 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-xerox-star.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px/700 · #101410 on #ffffff · border 2px solid #101410 · padding 6.75px 14.25px · shadow #101410 3px 3px 0px 0px |
| Actions | `Disabled button` | IBM Plex Sans 16px/700 · #101410 on #ffffff · border 2px solid #101410 · padding 6.75px 14.25px · shadow #101410 3px 3px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #101410 on #ffffff · border 1px solid #252b25 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #101410 on #ffffff · border 1px solid #252b25 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #101410 on #ffffff · accent-color #202820 |
| Navigation | `Nav button` | IBM Plex Sans 16px/700 · #ffffff on #101410 · border 2px solid #202820 · padding 6.75px 14.25px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px/700 · #ffffff on #101410 · border 2px solid #202820 · padding 6.75px 14.25px |
| Data table | `Table` | IBM Plex Sans 13.5px · #101410 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #101410 · border bottom 1px solid #252b25 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #101410 · border bottom 1px solid #252b25 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #101410 on #ffffff · border 1px solid #252b25 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #101410 on #ffffff · border 2px solid #252b25 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #101410 · accent-color #202820 |
| Progress | `Range input` | IBM Plex Sans 16px · #101410 on #ffffff · border 1px solid #252b25 · accent-color #202820 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #101410 · border 1px solid #252b25 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #101410 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #101410 · border bottom 1px solid #252b25 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #101410 |
| Search | `Search input` | IBM Plex Sans 16px · #101410 on #ffffff · border 1px solid #252b25 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#902f20` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#101410`, shadow #101410 3px 3px 0px 0px | bg `#efefe8`, text `#101410`, shadow #101410 3px 3px 0px 0px |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#101410`, shadow #101410 3px 3px 0px 0px | bg `#efefe8`, text `#101410`, shadow #101410 3px 3px 0px 0px |
| Design System | `button` “Continue” | bg `#ffffff`, text `#101410`, shadow #101410 3px 3px 0px 0px | bg `#efefe8`, text `#101410`, shadow #101410 3px 3px 0px 0px |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#101410`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#101410`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#101410`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#101410` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#d4d4c9` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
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

A title identifies the object. Its local Save button applies to that book independently of the open record.

## Visual grammar

At desktop width six white sheets form two columns beside an inspector. Black headings and folded corners separate the regions.

## Interaction

Selecting a title replaces the description. Saving or removing a book changes the local button while the inspector stays open.

## Do and do not

| Do | Do not |
|---|---|
| Keep each Save button with its title. | Make saving depend on opening the inspector. |
| Leave the saved mark on the book it belongs to. | Move the mark when another record opens. |
| Name the document in a confirmation question. | Ask about “this record” when no title is visible. |

## Application translations

- **Pulse** — The contents take you to the energy sheet and its period controls.
- **The Daily** — Each story has its own Save button below the summary.
- **Archive** — Save one title and open another to see which sheet keeps the tick.
- **Design System** — The confirmation dialog asks about a record without giving its title.

The Design System page (`showroom/system-xerox-star.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A folded corner appears on both catalogue records and dashboard readings. It cannot tell the reader which actions are available.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-xerox-star.html`) render and reset without errors.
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
| Ornamentation | 30 |
| Information density | 65 |
| Physical materiality | 60 |
| Visual expressiveness | 40 |
| Geometric abstraction | 80 |
| Chromatic richness | 5 |

## Sources

- [Jeff Johnson and colleagues — The Xerox Star: A Retrospective, Computer, September 1989, p. 16 (PDF)](https://worrydream.com/refs/Johnson_1989_-_The_Xerox_Star%2C_a_Retrospective.pdf#page=6)
- [Computer History Museum — The Final Demonstration of the Xerox ‘Star’ Computer, recorded 17 June 1998, p. 14 (PDF)](https://archive.computerhistory.org/resources/access/text/2015/09/102737965-05-01-acc.pdf#page=14)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
