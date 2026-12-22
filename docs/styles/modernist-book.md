# Modernist Book Design

**Classification:** Design tradition · 1928 · Tschichold’s The New Typography
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-modernist-book.html` · `showroom/daily-modernist-book.html` · `showroom/archive-modernist-book.html` · `showroom/system-modernist-book.html` (all twelve component categories on one page) · `showroom/component-modernist-book.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.modernist-book`; canonical composition profile `book` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py modernist-book`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

The running head on a page that scrolls.

Hold an open book with your thumbs at the bottom corners. In John D. Berry’s second example you’ve just covered both page numbers. The running heads, tucked up at the top on either side of the fold, are still in plain sight.

## Design tokens

Resolved custom properties on `body.modernist-book`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f4f1e6` | Page background |
| `--fg` | `#272722` | Primary text and foreground |
| `--surface` | `#f4f1e6` | Panel / raised surface |
| `--edge` | `#beb9a8` | Borders, rules, separators |
| `--accent` | `#7b3424` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Literata', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#f4f1e6`, `#272722`, `#7b3424`, `#f4f1e6`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#272722` on `#f4f1e6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 66px | 400 | 72.6px | -2.31px | #272722 |
| `h2` | IBM Plex Sans | 11.25px | 700 | 16.875px | 1.4625px | #272722 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `.brand` | Literata | 24px | 400 | normal | normal | #272722 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `.metric` | Literata | 105px | 400 | 94.5px | -8.4px | #272722 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #272722 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #272722 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #272722 |
| `.summary strong` | Literata | 22.5px | 700 | 34.875px | normal | #272722 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #272722 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 42px | 37.5px |
| `.metric` | 105px | 67.5px | 67.5px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#272722` on `#f4f1e6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 66px | 400 | 72.6px | -2.31px | #272722 |
| `h2` | Literata | 42px | 400 | 49.56px | normal | #272722 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `.brand` | Literata | 24px | 400 | normal | normal | #272722 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #272722 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #272722 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #272722 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #272722 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #272722 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 42px | 37.5px |
| `h2` | 42px | 30px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#272722` on `#f4f1e6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 66px | 400 | 72.6px | -2.31px | #272722 |
| `h2` | IBM Plex Sans | 11.25px | 700 | 16.875px | 1.4625px | #272722 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `.brand` | Literata | 24px | 400 | normal | normal | #272722 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #272722 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #272722 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #272722 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #272722 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #272722 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #272722 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 66px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#272722` on `#f4f1e6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Literata | 72px | 400 | 73.44px | -2.88px | #272722 |
| `h2` | Literata | 24.75px | 400 | normal | 1.98px | #272722 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #272722 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #272722 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #272722 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #272722 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #272722 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #272722 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #272722 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #272722 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #272722 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #272722 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #272722 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.98px | #272722 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `book` (entry `modernist-book` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 18px 0px · bottom 1px solid #a6a090 | flex · padding 18px 0px · bottom 1px solid #a6a090 | flex · padding 18px 0px · bottom 1px solid #a6a090 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #beb9a8 | flex · padding 9px 0px 0px · top 1px solid #beb9a8 | flex · padding 9px 0px 0px · top 1px solid #beb9a8 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 18px 0px · bottom 1px solid #a6a090 | flex · padding 18px 0px · bottom 1px solid #a6a090 | flex · padding 18px 0px · bottom 1px solid #a6a090 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #beb9a8 | flex · padding 9px 0px 0px · top 1px solid #beb9a8 | flex · padding 9px 0px 0px · top 1px solid #beb9a8 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 18px 0px · bottom 1px solid #a6a090 | flex · padding 18px 0px · bottom 1px solid #a6a090 | flex · padding 18px 0px · bottom 1px solid #a6a090 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #beb9a8 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #beb9a8 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #beb9a8 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #beb9a8 | flex · padding 9px 0px 0px · top 1px solid #beb9a8 | flex · padding 9px 0px 0px · top 1px solid #beb9a8 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #beb9a8 · bottom 1px solid #beb9a8 | padding 15px · top 1px solid #beb9a8 · bottom 1px solid #beb9a8 | padding 15px · top 1px solid #beb9a8 · bottom 1px solid #beb9a8 |
| `.system-grid` | max 652.8px | max 652.8px | grid · 1 × 358px · gap 28px · max 652.8px |
| `.component-demo` | padding 32px 0px · top 1px solid #a6a090 | padding 32px 22px · top 1px solid #a6a090 | padding 22px 0px · top 1px solid #a6a090 |
| `.reference-index` | flex · max 465.12px · padding 14px 0px · bottom 1px solid #beb9a8 | flex · max 465.12px · padding 14px 0px · bottom 1px solid #beb9a8 | grid · 2 × 171px · gap 16px · max 465.12px · padding 16px 0px · bottom 1px solid #beb9a8 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-modernist-book.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #272722 on #f4f1e6 · accent-color #7b3424 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #7b3424 · border 1px solid #7b3424 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #7b3424 · border 1px solid #7b3424 · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #272722 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #272722 · border bottom 1px solid #beb9a8 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #272722 · border bottom 1px solid #beb9a8 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 2px solid #beb9a8 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #272722 · accent-color #7b3424 |
| Progress | `Range input` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · accent-color #7b3424 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #272722 · border 1px solid #beb9a8 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #272722 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #272722 · border bottom 1px solid #beb9a8 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #272722 |
| Search | `Search input` | IBM Plex Sans 16px · #272722 on #f4f1e6 · border 1px solid #beb9a8 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#7b3424`, text `#ffffff` | bg `#7b3424`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#f4f1e6`, text `#272722` | bg `#f4f1e6`, text `#272722`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#f4f1e6`, text `#272722` | bg `#f4f1e6`, text `#272722`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#f4f1e6`, text `#272722` | bg `#f4f1e6`, text `#272722`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#7b3424`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#7b3424`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#7b3424`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#272722` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f4f1e6` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 88 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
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

Track the issue, the story and the reader’s place separately. Check which of the three survives a return to the list.

## Visual grammar

The publication name and edition number span the outer measure. The search controls, headlines and body text begin farther in.

## Interaction

Save the second story, open it and use Back to edition. Focus returns to the headline and the saved mark remains below the summary.

## Do and do not

| Do | Do not |
|---|---|
| Keep the author with the open story. | Use its position as its only identifier. |
| Return focus to the headline after reading. | Rely on a saved count to identify the saved item. |
| Let a disclosure move the text below it. | Cut a paragraph to fit a fixed page height. |

## Application translations

- **Pulse** — A short contents list precedes the column of readings.
- **The Daily** — Saving the journal story before opening it leaves a tick to find on return.
- **Archive** — 03 Record leads to the inspector after the last title.
- **Design System** — Opening Design principles moves Search down the page.

The Design System page (`showroom/system-modernist-book.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The header scrolls out of view. A reader arriving halfway down the page cannot see the edition number.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-modernist-book.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 15 |
| Information density | 55 |
| Physical materiality | 40 |
| Visual expressiveness | 30 |
| Geometric abstraction | 40 |
| Chromatic richness | 5 |

## Sources

- [John D. Berry, Designing Running Heads, figure 2, CreativePro](https://creativepro.com/dot-font-running-heads/)
- [Letterform Archive, Jan Tschichold, Die neue Typographie, 1928](https://exhibitions.letterformarchive.org/bauhaus/artworks/the-new-typography)
- [Museum of Modern Art, The New Typography](https://www.moma.org/calendar/exhibitions/1013)
- [Paul Shaw, Blue Pencil no. 16, Jan Tschichold, Designer, The Penguin Years](https://www.paulshawletterdesign.com/2011/05/blue-pencil-no-16%E2%80%94jan-tschichold-designer-the-penguin-years/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
