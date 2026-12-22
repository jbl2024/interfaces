# Letterpress

**Classification:** Design tradition · 1450s · Gutenberg’s movable type in Europe
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-letterpress.html` · `showroom/daily-letterpress.html` · `showroom/archive-letterpress.html` · `showroom/system-letterpress.html` (all twelve component categories on one page) · `showroom/component-letterpress.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.letterpress`; canonical composition profile `manual` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py letterpress`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

The space inside a lowercase o.

Turn a letterpress invitation over and you may be able to read it by touch. That would have been a poor result for a printer aiming at a kiss impression. The ink should cover the face of every letter evenly and leave the back of the sheet smooth enough to print on.

## Design tokens

Resolved custom properties on `body.letterpress`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e9dfc6` | Page background |
| `--fg` | `#39382d` | Primary text and foreground |
| `--surface` | `#eee7d6` | Panel / raised surface |
| `--edge` | `#a99c7e` | Borders, rules, separators |
| `--accent` | `#7f3425` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Libre Caslon Text', Georgia, 'Times New Roman', serif` | Body font stack |
| `--font-display` | `'Alegreya', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#e9dfc6`, `#39382d`, `#7f3425`, `#eee7d6`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Libre Caslon Text stack, text `#39382d` on `#e9dfc6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 69px | 900 | 74.52px | -2.76px | #39382d |
| `h2` | ui-monospace | 12.75px | 700 | 19.125px | 0.8925px | #39382d |
| `p` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `.brand` | Alegreya | 34.5px | 700 | normal | -2.07px | #39382d |
| `.kicker` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `.metric` | Alegreya | 99px | 700 | 89.1px | -7.92px | #39382d |
| `button` | Alegreya | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Libre Caslon Text | 11.7px | 400 | 18.135px | normal | #39382d |
| `.footer` | Libre Caslon Text | 10.8px | 400 | 16.74px | normal | #39382d |
| `.notice` | Libre Caslon Text | 12px | 400 | 18.6px | normal | #39382d |
| `.summary strong` | Alegreya | 22.5px | 700 | 34.875px | normal | #39382d |
| `.peak` | Libre Caslon Text | 16px | 400 | 24.8px | normal | #39382d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 69px | 42.24px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Libre Caslon Text stack, text `#39382d` on `#e9dfc6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 69px | 900 | 74.52px | -2.76px | #39382d |
| `h2` | Alegreya | 45px | 900 | 50.85px | -1.35px | #39382d |
| `p` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `.brand` | Alegreya | 34.5px | 700 | normal | -2.07px | #39382d |
| `.kicker` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `button` | Alegreya | 16px | 400 | 24.8px | normal | #39382d |
| `input` | Libre Caslon Text | 11.25px | 400 | 17.4375px | normal | #39382d |
| `select` | Libre Caslon Text | 11.25px | 400 | normal | normal | #39382d |
| `label` | Libre Caslon Text | 11.25px | 400 | 17.4375px | normal | #39382d |
| `.footer` | Libre Caslon Text | 10.8px | 400 | 16.74px | normal | #39382d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 69px | 42.24px | 37.5px |
| `h2` | 45px | 30.72px | 28.5px |

### Archive

Body: `16px/24.8px` Libre Caslon Text stack, text `#39382d` on `#e9dfc6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 69px | 900 | 74.52px | -2.76px | #39382d |
| `h2` | Libre Caslon Text | 12.75px | 700 | 19.125px | 0.8925px | #39382d |
| `p` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `.brand` | Alegreya | 34.5px | 700 | normal | -2.07px | #39382d |
| `.kicker` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `button` | Alegreya | 16px | 400 | 24.8px | normal | #39382d |
| `input` | Libre Caslon Text | 11.25px | 400 | 17.4375px | normal | #39382d |
| `select` | Libre Caslon Text | 11.25px | 400 | normal | normal | #39382d |
| `label` | Libre Caslon Text | 11.25px | 400 | 17.4375px | normal | #39382d |
| `.footer` | Libre Caslon Text | 10.8px | 400 | 16.74px | normal | #39382d |
| `.notice` | Libre Caslon Text | 12px | 400 | 18.6px | normal | #39382d |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 69px | 42.24px | 37.5px |

### Design System

Body: `16px/24.8px` Libre Caslon Text stack, text `#39382d` on `#e9dfc6`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Alegreya | 72px | 900 | 73.44px | -2.88px | #39382d |
| `h2` | Alegreya | 19.5px | 900 | normal | 1.56px | #39382d |
| `p` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `.kicker` | Libre Caslon Text | 10.2px | 700 | 15.81px | 0.816px | #39382d |
| `button` | Alegreya | 16px | 400 | 24.8px | normal | #39382d |
| `input` | Libre Caslon Text | 16px | 400 | 24px | normal | #39382d |
| `select` | Libre Caslon Text | 16px | 400 | normal | normal | #39382d |
| `table` | Libre Caslon Text | 13.5px | 400 | 20.925px | normal | #39382d |
| `th` | Libre Caslon Text | 13.5px | 700 | 20.925px | normal | #39382d |
| `td` | Libre Caslon Text | 13.5px | 400 | 20.925px | normal | #39382d |
| `.badge` | Libre Caslon Text | 16px | 400 | 24.8px | normal | #39382d |
| `.state` | Libre Caslon Text | 11.7px | 400 | 18.135px | normal | #39382d |
| `summary` | Libre Caslon Text | 16px | 400 | 24.8px | normal | #39382d |
| `label` | Libre Caslon Text | 16px | 400 | 24px | normal | #39382d |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.56px | #7f3425 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `manual` (entry `letterpress` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 6px solid #39382d | flex · padding 12px 0px · bottom 6px solid #39382d | flex · padding 12px 0px · bottom 6px solid #39382d |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a99c7e | flex · padding 9px 0px 0px · top 1px solid #a99c7e | flex · padding 9px 0px 0px · top 1px solid #a99c7e |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 6px solid #39382d | flex · padding 12px 0px · bottom 6px solid #39382d | flex · padding 12px 0px · bottom 6px solid #39382d |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a99c7e | flex · padding 9px 0px 0px · top 1px solid #a99c7e | flex · padding 9px 0px 0px · top 1px solid #a99c7e |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 6px solid #39382d | flex · padding 12px 0px · bottom 6px solid #39382d | flex · padding 12px 0px · bottom 6px solid #39382d |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 2px solid #39382d | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 2px solid #39382d | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 2px solid #39382d |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a99c7e | flex · padding 9px 0px 0px · top 1px solid #a99c7e | flex · padding 9px 0px 0px · top 1px solid #a99c7e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a99c7e · bottom 1px solid #a99c7e | padding 15px · top 1px solid #a99c7e · bottom 1px solid #a99c7e | padding 15px · top 1px solid #a99c7e · bottom 1px solid #a99c7e |
| `.system-grid` | grid · 3 × 348px · gap 32px | grid · 2 × 336px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px 0px · top 6px solid #39382d | padding 24px 22px · top 6px solid #39382d | padding 22px 0px · top 6px solid #39382d |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #a99c7e | flex · padding 14px 0px · bottom 1px solid #a99c7e | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #a99c7e |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-letterpress.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Alegreya 16px · #39382d · border 2px solid #39382d · padding 7.5px 10.5px |
| Actions | `Disabled button` | Alegreya 16px · #39382d · border 2px solid #39382d · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Libre Caslon Text 16px · #39382d on #eee7d6 · border 1px solid #a99c7e · padding 7.5px 10.5px |
| Selection | `Select` | Libre Caslon Text 16px · #39382d on #eee7d6 · border 1px solid #a99c7e · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Libre Caslon Text 16px · #39382d on #eee7d6 · accent-color #7f3425 |
| Navigation | `Nav button` | Alegreya 16px · #ffffff on #7f3425 · border 2px solid #7f3425 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Alegreya 16px · #ffffff on #7f3425 · border 2px solid #7f3425 · padding 7.5px 10.5px |
| Data table | `Table` | Libre Caslon Text 13.5px · #39382d |
| Data table | `Header cell` | Libre Caslon Text 13.5px/700 · #39382d · border bottom 1px solid #a99c7e · padding 10px 6px |
| Data table | `Body cell` | Libre Caslon Text 13.5px · #39382d · border bottom 1px solid #a99c7e · padding 10px 6px |
| Notification | `Alert panel` | Libre Caslon Text 16px · #39382d on #eee7d6 · border 1px solid #a99c7e · padding 15px |
| Modal dialog | `Dialog (opened)` | Libre Caslon Text 16px · #39382d on #eee7d6 · border 2px solid #a99c7e · padding 28px |
| Progress | `Progress bar` | Libre Caslon Text 16px · #39382d · accent-color #7f3425 |
| Progress | `Range input` | Libre Caslon Text 16px · #39382d on #eee7d6 · border 1px solid #a99c7e · accent-color #7f3425 |
| Status indicators | `Badge` | Libre Caslon Text 16px · #39382d · border 1px solid #a99c7e · padding 4.5px 9px |
| Status indicators | `Status indicator` | Libre Caslon Text 11.7px · #39382d |
| Disclosure | `Disclosure` | Libre Caslon Text 16px · #39382d · border bottom 1px solid #a99c7e · padding 12px 0px |
| Disclosure | `Summary` | Libre Caslon Text 16px · #39382d |
| Search | `Search input` | Libre Caslon Text 16px · #39382d on #eee7d6 · border 1px solid #a99c7e · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#7f3425`, text `#ffffff` | bg `#7f3425`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#39382d` | bg `transparent`, text `#39382d`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#39382d` | bg `transparent`, text `#39382d`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#39382d` | bg `transparent`, text `#39382d`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#7f3425`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#7f3425`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#7f3425`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#39382d` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#e9dfc6` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 89 elements transition, 0 animate.
- **The Daily:** 0 of 76 elements transition, 0 animate.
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

Compare the counter of the o in Save story with the stroke around the button. Judge the two at reading size.

## Visual grammar

The illustration starts with a six-pixel red rule. Finer red lines describe the object below it. A two-pixel frame surrounds the save label.

## Interaction

Follow 02 to the journal. Save the story and compare the short new label with the original. Open the headline to read the full text.

## Do and do not

| Do | Do not |
|---|---|
| Keep the counters of small letters open. | Outline the label as heavily as its frame. |
| Separate the illustration from its caption by weight. | Thicken every stroke in the drawing. |
| Leave room for the tick beside Saved. | Depend on a shadow to show a change of state. |

## Application translations

- **Pulse** — A red line runs under the heading of each numbered section.
- **The Daily** — A heavy rule spans the open book illustration above the journal story.
- **Archive** — A dark line closes the entry for Cities in print. The red one marks the inspector.
- **Design System** — Thin rules connect the titles and years in the sortable table.

The Design System page (`showroom/system-letterpress.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A shadow can suggest the edge of a letter on screen. It gives no information about the pressure a printer would need.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-letterpress.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 70 |
| Ornamentation | 60 |
| Information density | 55 |
| Physical materiality | 80 |
| Visual expressiveness | 55 |
| Geometric abstraction | 50 |
| Chromatic richness | 25 |

## Sources

- [Letterpress Commons, Impression](https://letterpresscommons.com/impression/)
- [Library of Congress, The Gutenberg Bible at the Library of Congress, Introduction](https://guides.loc.gov/gutenberg)
- [Leeds Print Workshop, Letterpress, Adana set-up (PDF)](https://leedsprintworkshop.org/wp-content/uploads/2022/04/Letterpress-at-Leeds-Print-Workshop-notes.pdf)
- [Monotype, Typography Terms and Definitions, Counter](https://www.monotype.com/resources/expertise/typography-terms-and-definitions)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
