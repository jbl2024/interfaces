# Scientific Publishing

**Classification:** Design tradition · 1665 · Philosophical Transactions
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-scientific-publishing.html` · `showroom/daily-scientific-publishing.html` · `showroom/archive-scientific-publishing.html` · `showroom/system-scientific-publishing.html` (all twelve component categories on one page) · `showroom/component-scientific-publishing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.scientific-publishing`; canonical composition profile `laboratory` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py scientific-publishing`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Why a higher electricity reading makes a shorter bar.

The blue bar gets shorter. The reading goes up. Switch from Today to Week on Pulse and watch the top number on the vertical axis.

## Design tokens

Resolved custom properties on `body.scientific-publishing`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f8f9f2` | Page background |
| `--fg` | `#243542` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#a5b1b8` | Borders, rules, separators |
| `--accent` | `#245675` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'STIX Two Text', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#f8f9f2`, `#243542`, `#245675`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#243542` on `#f8f9f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | STIX Two Text | 60px | 400 | 69px | normal | #243542 |
| `h2` | STIX Two Text | 12.75px | 700 | normal | normal | #243542 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `.brand` | STIX Two Text | 23.25px | 700 | 36.0375px | -1.395px | #243542 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `.metric` | IBM Plex Mono | 54px | 700 | 48.6px | -4.32px | #243542 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | STIX Two Text | 11.7px | 400 | 18.135px | normal | #243542 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #243542 |
| `.notice` | STIX Two Text | 12px | 400 | 18.6px | normal | #243542 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #243542 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #243542 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#243542` on `#f8f9f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | STIX Two Text | 60px | 400 | 69px | normal | #243542 |
| `h2` | STIX Two Text | 42px | 400 | 50.4px | normal | #243542 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `.brand` | STIX Two Text | 23.25px | 700 | 36.0375px | -1.395px | #243542 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #243542 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #243542 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #243542 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #243542 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #243542 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |
| `h2` | 42px | 29.184px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#243542` on `#f8f9f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | STIX Two Text | 60px | 400 | 69px | normal | #243542 |
| `h2` | STIX Two Text | 12.75px | 700 | normal | normal | #243542 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `.brand` | STIX Two Text | 23.25px | 700 | 36.0375px | -1.395px | #243542 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #243542 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #243542 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #243542 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #243542 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #243542 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #243542 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 39px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#243542` on `#f8f9f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | STIX Two Text | 72px | 400 | 73.44px | -2.88px | #243542 |
| `h2` | STIX Two Text | 18px | 400 | normal | 1.44px | #243542 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #243542 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #243542 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #243542 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #243542 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #243542 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #243542 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #243542 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #243542 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #243542 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #243542 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #243542 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.44px | #243542 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `laboratory` (entry `scientific-publishing` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 3px double #243542 | flex · padding 12px 0px · bottom 3px double #243542 | flex · padding 12px 0px · bottom 3px double #243542 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | padding 12px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 | padding 12px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 | padding 12px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 3px double #243542 | flex · padding 12px 0px · bottom 3px double #243542 | flex · padding 12px 0px · bottom 3px double #243542 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 3px double #243542 | flex · padding 12px 0px · bottom 3px double #243542 | flex · padding 12px 0px · bottom 3px double #243542 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #a5b1b8 | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #a5b1b8 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #a5b1b8 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 | flex · padding 9px 0px 0px · top 1px solid #a5b1b8 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 | padding 15px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 | padding 15px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 |
| `.system-grid` | block flow | block flow | grid · 1 × 358px · gap 28px |
| `.component-demo` | grid · 2 tracks · gap 35px · padding 28px 0px · top 1px solid #a5b1b8 | grid · 1 × 636px · gap 35px · padding 28px 22px · top 1px solid #a5b1b8 | padding 22px 0px · top 1px solid #a5b1b8 |
| `.reference-index` | padding 18px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 | padding 18px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #a5b1b8 · bottom 1px solid #a5b1b8 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-scientific-publishing.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #243542 on #ffffff · accent-color #245675 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #245675 · border 1px solid #245675 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #245675 · border 1px solid #245675 · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #243542 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #243542 · border bottom 1px solid #a5b1b8 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #243542 · border bottom 1px solid #a5b1b8 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #243542 on #ffffff · border 2px solid #a5b1b8 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #243542 · accent-color #245675 |
| Progress | `Range input` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · accent-color #245675 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #243542 · border 1px solid #a5b1b8 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #243542 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #243542 · border bottom 1px solid #a5b1b8 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #243542 |
| Search | `Search input` | IBM Plex Sans 16px · #243542 on #ffffff · border 1px solid #a5b1b8 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Today” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “Week” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Today” | bg `#245675`, text `#ffffff` | bg `#245675`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#243542` | bg `#ffffff`, text `#243542`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#243542` | bg `#ffffff`, text `#243542`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#243542` | bg `#ffffff`, text `#243542`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “Today” | bg `#245675`, text `#ffffff`, marker none |
| Pulse | `button` “°C” | bg `#245675`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#245675`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#243542` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f8f9f2` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 83 elements transition, 0 animate.
- **The Daily:** 0 of 56 elements transition, 0 animate.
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

Read the vertical scale and both horizontal endpoints after each change of period. Distinguish the sum for the sample from an individual bar.

## Visual grammar

Fine rules enclose the plot with its unit and separate it from the observations to the right. Blue picks out the peak among grey bars.

## Interaction

Choose Week and compare the sixth bar with the tenth in Today. The upper limit rises from 0.6 to 1.0 kWh per interval.

## Do and do not

| Do | Do not |
|---|---|
| Put the unit inside the chart boundary. | Let a cropped chart lose its units. |
| Give the duration of a sampling interval. | Read energy per interval as power. |
| Keep figure references stable as values change. | Refer to a study by its current percentage. |

## Application translations

- **Pulse** — The peak changes from interval ten to interval six and the vertical scale changes with it.
- **The Daily** — The author’s name appears in the small line above each headline.
- **Archive** — Author and year appear together below the title and again in the inspector.
- **Design System** — The index points to 09 Progress whatever value the slider shows.

The Design System page (`showroom/system-scientific-publishing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The Week view does not specify the interval duration. A peak in kWh per interval cannot establish the average power over that interval on its own.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-scientific-publishing.html`) render and reset without errors.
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
| Ornamentation | 5 |
| Information density | 85 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [Royal Society, Images from the archive, interview with Louisiane Ferlier](https://royalsociety.org/blog/2017/02/images-from-the-archive)
- [PLOS One, Figures, captions and in-text citations](https://journals.plos.org/plosone/s/figures)
- [Office for National Statistics, Axes and gridlines](https://service-manual.ons.gov.uk/data-visualisation/guidance/axes-and-gridlines)
- [Royal Society, Philosophical Transactions, 350 Years of Publishing at the Royal Society, 1665–2015 (PDF)](https://royalsociety.org/-/media/journals/publishing/publishing-350-exhibition-catalogue.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
