# Technical Manual

**Classification:** Design tradition · Technical publishing tradition
**Family:** Publishing · **Collections:** The Printed Interface, Systems of Order
**Specimens:** `showroom/pulse-technical-manual.html` · `showroom/daily-technical-manual.html` · `showroom/archive-technical-manual.html` · `showroom/system-technical-manual.html` (all twelve component categories on one page) · `showroom/component-technical-manual.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.technical-manual`; canonical composition profile `manual` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py technical-manual`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A reader can skip the first section on the way to Energy.

You can start at 02. On the Pulse reference page, choose Energy and leave Weather unread. Try the same shortcut on page 7 of the instax mini 12 instructions and you’ll have trouble taking a photograph.

## Design tokens

Resolved custom properties on `body.technical-manual`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f8f7ed` | Page background |
| `--fg` | `#26343c` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#9baab0` | Borders, rules, separators |
| `--accent` | `#1e4b69` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#f8f7ed`, `#26343c`, `#1e4b69`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#26343c` on `#f8f7ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 500 | 66px | -2.4px | #26343c |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #26343c |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `.brand` | ui-monospace | 19.5px | 700 | normal | normal | #26343c |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #26343c |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #26343c |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #26343c |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #26343c |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #26343c |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #26343c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 42px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#26343c` on `#f8f7ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 500 | 66px | -2.4px | #26343c |
| `h2` | IBM Plex Sans | 36px | 700 | 41.4px | normal | #26343c |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `.brand` | ui-monospace | 19.5px | 700 | normal | normal | #26343c |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #26343c |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #26343c |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #26343c |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #26343c |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #26343c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 42px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#26343c` on `#f8f7ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 60px | 500 | 66px | -2.4px | #26343c |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #26343c |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `.brand` | ui-monospace | 19.5px | 700 | normal | normal | #26343c |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #26343c |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #26343c |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #26343c |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #26343c |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #26343c |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #26343c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#26343c` on `#f8f7ed`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | IBM Plex Sans | 72px | 700 | 73.44px | -2.88px | #26343c |
| `h2` | IBM Plex Mono | 14.25px | 500 | normal | 1.14px | #26343c |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #26343c |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #26343c |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #26343c |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #26343c |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #26343c |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #26343c |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #26343c |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #26343c |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #26343c |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #26343c |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #26343c |
| `.component-number` | IBM Plex Mono | 15px | 400 | normal | 1.14px | #1e4b69 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `manual` (entry `technical-manual` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9baab0 | flex · padding 9px 0px 0px · top 1px solid #9baab0 | flex · padding 9px 0px 0px · top 1px solid #9baab0 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9baab0 | flex · padding 9px 0px 0px · top 1px solid #9baab0 | flex · padding 9px 0px 0px · top 1px solid #9baab0 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 | flex · padding 16px 0px · top 6px solid #26343c · bottom 1px solid #9faab0 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · top 1px solid #9faab0 · bottom 1px solid #9baab0 | grid · 2 tracks · gap 16px · padding 24px 0px · top 1px solid #9faab0 · bottom 1px solid #9baab0 | grid · 1 × 358px · gap 16px · padding 22px 0px · top 1px solid #9faab0 · bottom 1px solid #9baab0 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #9baab0 | flex · padding 9px 0px 0px · top 1px solid #9baab0 | flex · padding 9px 0px 0px · top 1px solid #9baab0 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #9baab0 · bottom 1px solid #9baab0 | padding 15px · top 1px solid #9baab0 · bottom 1px solid #9baab0 | padding 15px · top 1px solid #9baab0 · bottom 1px solid #9baab0 |
| `.system-grid` | block flow | block flow | grid · 1 × 358px · gap 28px |
| `.component-demo` | grid · 2 tracks · gap 35px · padding 28px 0px · top 2px solid #26343c | grid · 1 × 660px · gap 35px · padding 28px 22px · top 2px solid #26343c | padding 22px 0px · top 2px solid #26343c |
| `.reference-index` | flex · padding 20px · top 1px solid #9faab0 · bottom 1px solid #9faab0 | flex · padding 20px · top 1px solid #9faab0 · bottom 1px solid #9faab0 | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #9faab0 · bottom 1px solid #9faab0 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-technical-manual.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #26343c on #ffffff · accent-color #1e4b69 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #1e4b69 · border 1px solid #1e4b69 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #1e4b69 · border 1px solid #1e4b69 · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #26343c |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #26343c · border bottom 1px solid #9baab0 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #26343c · border bottom 1px solid #9baab0 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #26343c on #ffffff · border 2px solid #9baab0 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #26343c · accent-color #1e4b69 |
| Progress | `Range input` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · accent-color #1e4b69 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #26343c · border 1px solid #9baab0 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #26343c |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #26343c · border bottom 1px solid #9baab0 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #26343c |
| Search | `Search input` | IBM Plex Sans 16px · #26343c on #ffffff · border 1px solid #9baab0 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#1e4b69`, text `#ffffff` | bg `#1e4b69`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#26343c` | bg `#ffffff`, text `#26343c`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#26343c` | bg `#ffffff`, text `#26343c`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#26343c` | bg `#ffffff`, text `#26343c`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#1e4b69`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#1e4b69`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#1e4b69`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#26343c` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f8f7ed` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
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

Use the index as a set of entry points. Reserve procedural instructions for actions that depend on an earlier step.

## Visual grammar

Set the two-digit numbers in a narrow column. Repeat the label on a grey strip after the gutter.

## Interaction

Follow Energy, change period and use the browser’s Back command. Choose Today to restore the daily sample.

## Do and do not

| Do | Do not |
|---|---|
| Give each section a short name. | Rely on a number that can change after filtering. |
| Let readers jump straight to a result. | Require a search before showing the collection. |
| Explain what an empty inspector needs. | Send readers back through every earlier step. |

## Application translations

- **Pulse** — Following 02 Energy adds a fragment to the address. Going back preserves the chosen period.
- **The Daily** — The contents shrink to one numbered headline after filtering to Technology.
- **Archive** — Jump to 03 Record before selecting a title to see the prompt in the inspector.
- **Design System** — Open the first disclosure at 11 and locate 12 Search below it.

The Design System page (`showroom/system-technical-manual.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A story number only describes the current list. Quote its headline when directing someone to a filtered edition.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-technical-manual.html`) render and reset without errors.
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
| Ornamentation | 10 |
| Information density | 85 |
| Physical materiality | 20 |
| Visual expressiveness | 25 |
| Geometric abstraction | 55 |
| Chromatic richness | 10 |

## Sources

- [Fujifilm, instax mini 12, User’s Guide, Taking Pictures, p. 7 (PDF)](https://www.instax.com/mini_12/assets/pdf/manual_wwen.pdf)
- [Google developer documentation style guide, Procedures](https://developers.google.com/style/procedures)
- [MDN, URI fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
