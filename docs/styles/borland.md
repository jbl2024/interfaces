# Borland / Turbo Vision

**Classification:** Interface paradigm · 1992 · Turbo Vision 2.0 Programming Guide
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-borland.html` · `showroom/daily-borland.html` · `showroom/archive-borland.html` · `showroom/system-borland.html` (all twelve component categories on one page) · `showroom/component-borland.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.borland`; canonical composition profile `borland` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py borland`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Character-based windows, command strips, framed dialogs and keyboard guidance.

A Borland-inspired text interface: a stippled blue desktop, numbered windows, grey menus and a status line. The reference is Turbo Vision, not a generic green terminal.

## Design tokens

Resolved custom properties on `body.borland`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `borland.css`.

| Token | Value | Role |
|---|---|---|
| `--font` | `"PxPlus IBM VGA8", "IBM VGA 8x16", "Perfect DOS VGA 437", "Lucida Console", "DejaVu Sans Mono", Consolas, "IBM Plex Mono", monospace` | Body font stack |
| `--black` | `#000` | Style-specific token |
| `--blue` | `#0000aa` | Style-specific token |
| `--brightcyan` | `#55ffff` | Style-specific token |
| `--brightgreen` | `#55ff55` | Style-specific token |
| `--cyan` | `#00aaaa` | Style-specific token |
| `--darkgray` | `#555` | Style-specific token |
| `--gray` | `#aaa` | Style-specific token |
| `--green` | `#00aa00` | Style-specific token |
| `--red` | `#aa0000` | Style-specific token |
| `--white` | `#fff` | Style-specific token |
| `--yellow` | `#ffff55` | Style-specific token |

**Palette:** `#0000aa`, `#ffffff`, `#ffff55`, `#aaaaaa`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `20.592px/27.7992px` PxPlus IBM VGA8 stack, text `#000000` on `#0000aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `h2` | PxPlus IBM VGA8 | 20.592px | 400 | 20.592px | normal | #ffff55 |
| `p` | PxPlus IBM VGA8 | 18.5328px | 400 | 25.0193px | normal | #000000 |
| `.metric` | PxPlus IBM VGA8 | 41.184px | 400 | 55.5984px | normal | #ffff55 |
| `button` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `table` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `th` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `td` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #005500 |
| `.badge` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `summary` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 20.592px | 15px | 15px |
| `h2` | 20.592px | 15px | 13.8px |
| `p` | 18.5328px | 13.5px | 13.5px |
| `.metric` | 41.184px | 30px | 30px |
| `button` | 20.592px | 15px | 14.25px |
| `table` | 20.592px | 15px | 15px |
| `th` | 20.592px | 15px | 15px |
| `td` | 20.592px | 15px | 15px |
| `.badge` | 20.592px | 15px | 15px |
| `summary` | 20.592px | 15px | 14.25px |

### The Daily

Body: `20.592px/27.7992px` PxPlus IBM VGA8 stack, text `#000000` on `#0000aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `h2` | PxPlus IBM VGA8 | 20.592px | 400 | 20.592px | normal | #ffff55 |
| `p` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #55ffff |
| `.kicker` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #55ffff |
| `button` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `input` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `select` | PxPlus IBM VGA8 | 20.592px | 400 | normal | normal | #000000 |
| `summary` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `label` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 20.592px | 15px | 15px |
| `h2` | 20.592px | 15px | 13.8px |
| `p` | 20.592px | 15px | 15px |
| `.kicker` | 20.592px | 15px | 15px |
| `button` | 20.592px | 15px | 14.25px |
| `input` | 20.592px | 15px | 15px |
| `select` | 20.592px | 15px | 15px |
| `summary` | 20.592px | 15px | 14.25px |
| `label` | 20.592px | 15px | 15px |

### Archive

Body: `20.592px/27.7992px` PxPlus IBM VGA8 stack, text `#000000` on `#0000aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `h2` | PxPlus IBM VGA8 | 20.592px | 400 | 20.592px | normal | #000000 |
| `p` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `.kicker` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `button` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `input` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `select` | PxPlus IBM VGA8 | 20.592px | 400 | normal | normal | #000000 |
| `summary` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `label` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `.notice` | PxPlus IBM VGA8 | 12px | 400 | 16.2px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 20.592px | 15px | 15px |
| `h2` | 20.592px | 15px | 13.8px |
| `p` | 20.592px | 15px | 15px |
| `.kicker` | 20.592px | 15px | 15px |
| `button` | 20.592px | 15px | 14.25px |
| `input` | 20.592px | 15px | 15px |
| `select` | 20.592px | 15px | 15px |
| `summary` | 20.592px | 15px | 14.25px |
| `label` | 20.592px | 15px | 15px |
| `.data-row` | 20.592px | 15px | 15px |

### Design System

Body: `20.592px/27.7992px` PxPlus IBM VGA8 stack, text `#000000` on `#0000aa`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `h2` | PxPlus IBM VGA8 | 20.592px | 400 | 20.592px | normal | #ffff55 |
| `p` | PxPlus IBM VGA8 | 12px | 400 | 16.2px | normal | #ffffff |
| `button` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `input` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #ffffff |
| `select` | PxPlus IBM VGA8 | 20.592px | 400 | normal | normal | #000000 |
| `table` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `th` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `td` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `.badge` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `.state` | PxPlus IBM VGA8 | 11.7px | 400 | 15.795px | normal | #000000 |
| `summary` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |
| `label` | PxPlus IBM VGA8 | 20.592px | 400 | 27.7992px | normal | #000000 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 20.592px | 15px | 15px |
| `h2` | 20.592px | 15px | 13.8px |
| `button` | 20.592px | 15px | 14.25px |
| `input` | 20.592px | 15px | 15px |
| `select` | 20.592px | 15px | 15px |
| `table` | 20.592px | 15px | 15px |
| `th` | 20.592px | 15px | 15px |
| `td` | 20.592px | 15px | 15px |
| `.badge` | 20.592px | 15px | 15px |
| `summary` | 20.592px | 15px | 14.25px |
| `label` | 20.592px | 15px | 15px |
| `.list li` | 20.592px | 15px | 15px |

The supplied VGA and console font stack falls back to local IBM Plex Mono and generic monospace. Type scales from 15 to 22 pixels. No original DOS font is bundled.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `borland` (entry `borland` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | block flow | block flow | padding 0px 0px 1.425px |
| `.weather` | column 1 · padding 18.5328px 18.531px 14.4144px | column 1 · padding 13.5px 9px 10.5px | column 1 · padding 13.5px 9px 10.5px |
| `.energy` | column 1 · padding 18.5328px 18.531px 14.4144px | column 1 · padding 13.5px 9px 10.5px | column 1 · padding 13.5px 9px 10.5px |
| `.chart` | grid · 1 × 765.672px · gap 3.91248px | grid · 1 × 710.406px · gap 2.85px | grid · 1 × 332.406px · gap 2.85px |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | block flow | block flow | padding 0px 0px 1.425px |
| `.article-list` | block flow | block flow | block flow |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | block flow | block flow | padding 0px 0px 1.425px |
| `.data-row` | grid · 2 tracks · gap 7.5px · padding 12.3552px 0px · bottom 1px solid #aaaaaa | grid · 1 × 710.406px · gap 7.5px · padding 9px 0px · bottom 1px solid #aaaaaa | grid · 1 × 332.406px · gap 7.5px · padding 9px 0px · bottom 1px solid #aaaaaa |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | block flow | block flow | padding 0px 0px 1.425px |
| `.panel` | max 100% · padding 10.296px · top 1px solid #000000 · bottom 1px solid #000000 | max 100% · padding 7.5px · top 1px solid #000000 · bottom 1px solid #000000 | max 100% · padding 7.5px · top 1px solid #000000 · bottom 1px solid #000000 |
| `.component-demo` | padding 18.5328px 18.531px 14.4144px | padding 13.5px 9px 10.5px | padding 13.5px 9px 10.5px |
| `.actions` | flex · max 100% | flex · max 100% | flex · max 100% |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-borland.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | PxPlus IBM VGA8 20.592px · #000000 on #00aaaa · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px |
| Actions | `Disabled button` | PxPlus IBM VGA8 20.592px · #000000 on #00aaaa · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px · opacity 0.5 |
| Form validation | `Text input` | PxPlus IBM VGA8 20.592px · #ffffff on #0000aa · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px |
| Selection | `Select` | PxPlus IBM VGA8 20.592px · #000000 on #00aaaa · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px |
| Binary state | `Checkbox` | PxPlus IBM VGA8 20.592px · #000000 on #aaaaaa · accent-color #00aaaa |
| Navigation | `Nav button` | PxPlus IBM VGA8 20.592px · #000000 on #00aa00 · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px |
| Navigation | `Pressed nav button` | PxPlus IBM VGA8 20.592px · #000000 on #00aa00 · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px |
| Data table | `Table` | PxPlus IBM VGA8 20.592px · #000000 |
| Data table | `Header cell` | PxPlus IBM VGA8 20.592px · #000000 · padding 1px |
| Data table | `Body cell` | PxPlus IBM VGA8 20.592px · #000000 · padding 1px |
| Notification | `Alert panel` | PxPlus IBM VGA8 20.592px · #000000 on #aaaaaa · border 1px solid #000000 · padding 10.296px |
| Modal dialog | `Dialog (opened)` | PxPlus IBM VGA8 20.592px · #000000 on #aaaaaa · border 3px double #000000 · padding 20.592px |
| Progress | `Progress bar` | PxPlus IBM VGA8 20.592px · #000000 |
| Progress | `Range input` | PxPlus IBM VGA8 20.592px · #000000 on #aaaaaa · border 1px solid #000000 · accent-color #00aaaa |
| Status indicators | `Badge` | PxPlus IBM VGA8 20.592px · #000000 on #00aa00 · padding 0px 6.177px |
| Status indicators | `Status indicator` | PxPlus IBM VGA8 11.7px · #000000 |
| Disclosure | `Disclosure` | PxPlus IBM VGA8 20.592px · #000000 |
| Disclosure | `Summary` | PxPlus IBM VGA8 20.592px · #000000 · padding 2.67696px 6.177px |
| Search | `Search input` | PxPlus IBM VGA8 20.592px · #ffffff on #0000aa · padding 2.0592px 12.354px · shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `summary` “File” | `#000000` solid 2px, offset 2px |
| Pulse | `summary` “View” | `#000000` solid 2px, offset 2px |
| The Daily | `summary` “File” | `#000000` solid 2px, offset 2px |
| The Daily | `summary` “View” | `#000000` solid 2px, offset 2px |
| Archive | `summary` “File” | `#000000` solid 2px, offset 2px |
| Archive | `summary` “View” | `#000000` solid 2px, offset 2px |
| Design System | `summary` “File” | `#000000` solid 2px, offset 2px |
| Design System | `summary` “View” | `#000000` solid 2px, offset 2px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Help” | bg `transparent`, text `#000000` | bg `#00aa00`, text `#000000` |
| The Daily | `button` “Help” | bg `transparent`, text `#000000` | bg `#00aa00`, text `#000000` |
| Archive | `button` “Help” | bg `transparent`, text `#000000` | bg `#00aa00`, text `#000000` |
| Design System | `button` “Help” | bg `transparent`, text `#000000` | bg `#00aa00`, text `#000000` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#00aa00`, text `#000000`, shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px, marker none |
| Pulse | `button` “Today” | bg `transparent`, text `#0000aa`, `::before` text marker "(•) " |
| Design System | `button` “Overview” | bg `#00aa00`, text `#000000`, shadow rgba(0, 0, 0, 0.6) 4.9416px 4.1184px 0px 0px, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.5 | `#000000` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#0000aa` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 183 elements transition, 0 animate.
- **The Daily:** 0 of 92 elements transition, 0 animate.
- **Archive:** 0 of 124 elements transition, 0 animate.
- **Design System:** 0 of 237 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A windowed environment made of characters. The Window menu and status line link to each numbered pane. Tab moves between commands. Escape closes an open menu or dialog.

## Visual grammar

Use a blue workspace with cyan selections, grey command strips, yellow emphasis and squared double-rule frames. A reading pane and a dialog must remain visually different; use a fixed-width system font without claiming historical character-cell fidelity.

## Interaction

The Window menu and status line link to each numbered pane. Tab moves between commands. Escape closes an open menu or dialog.

## Do and do not

| Do | Do not |
|---|---|
| Separate command strips, reading panes and dialogs. | Reduce Borland to a blue background behind ordinary cards. |
| Show only keyboard hints that actually work. | Draw File/Edit menus, editor cursors or function-key hints that do nothing. |
| Keep the entire shared dataset and its reset actions. | Force an 80-column screen that clips text on mobile. |

## Application translations

Pulse puts weather, energy, systems and a session log in four windows. Archive places the query above the results and record inspector. The Daily pairs a bulletin with a reading list. Design System gives each control group its own window.

The Design System page (`showroom/system-borland.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Historical character grids and exact keyboard bindings are not emulated. Long titles reflow, and focus remains visible inside every command and dialog surface.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-borland.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (see States and feedback).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 20 |
| Information density | 95 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 80 |
| Chromatic richness | 40 |

## Sources

- [Wikipedia — Turbo Vision](https://en.wikipedia.org/wiki/Turbo_Vision)
- [Borland — Turbo Vision 2.0 Programming Guide (1992), archived by Bitsavers](https://bitsavers.org/pdf/borland/Turbo_Vision_Version_2.0_Programming_Guide_1992.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
