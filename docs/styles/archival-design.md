# Archival Design

**Classification:** Design tradition · Finding aids and catalogue records
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-archival-design.html` · `showroom/daily-archival-design.html` · `showroom/archive-archival-design.html` · `showroom/system-archival-design.html` (all twelve component categories on one page) · `showroom/component-archival-design.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.archival-design`; canonical composition profile `register` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py archival-design`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

What a catalogue slip repeats when it leaves the list.

Orville Wright gave the four flights of 17 December 1903 about six pages of his pocket diary. In the Library of Congress inventory the whole year gets one line.

## Design tokens

Resolved custom properties on `body.archival-design`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e3d8bf` | Page background |
| `--fg` | `#3a3025` | Primary text and foreground |
| `--surface` | `#fbf3dc` | Panel / raised surface |
| `--edge` | `#b4a07c` | Borders, rules, separators |
| `--accent` | `#744535` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Libre Baskerville', Georgia, 'Times New Roman', serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#e3d8bf`, `#3a3025`, `#744535`, `#fbf3dc`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Libre Baskerville stack, text `#3a3025` on `#e3d8bf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Libre Baskerville | 60px | 400 | 69px | -2.4px | #3a3025 |
| `h2` | Libre Baskerville | 10.8px | 700 | 16.2px | 0.756px | #3a3025 |
| `p` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `.brand` | Libre Baskerville | 23.25px | 700 | 36.0375px | -1.395px | #3a3025 |
| `.kicker` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `.metric` | IBM Plex Mono | 99px | 700 | 89.1px | -7.92px | #3a3025 |
| `button` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |
| `.state` | Libre Baskerville | 11.7px | 400 | 18.135px | normal | #3a3025 |
| `.footer` | Libre Baskerville | 10.8px | 400 | 16.74px | normal | #3a3025 |
| `.notice` | Libre Baskerville | 12px | 400 | 18.6px | normal | #3a3025 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #3a3025 |
| `.peak` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 37.5px | 37.5px |
| `.metric` | 99px | 69.12px | 51px |

### The Daily

Body: `16px/24.8px` Libre Baskerville stack, text `#3a3025` on `#e3d8bf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Libre Baskerville | 60px | 400 | 69px | -2.4px | #3a3025 |
| `h2` | Libre Baskerville | 36px | 400 | 41.4px | normal | #3a3025 |
| `p` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `.brand` | Libre Baskerville | 23.25px | 700 | 36.0375px | -1.395px | #3a3025 |
| `.kicker` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `button` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |
| `input` | Libre Baskerville | 11.25px | 400 | 17.4375px | normal | #3a3025 |
| `select` | Libre Baskerville | 11.25px | 400 | normal | normal | #3a3025 |
| `label` | Libre Baskerville | 11.25px | 400 | 17.4375px | normal | #3a3025 |
| `.footer` | Libre Baskerville | 10.8px | 400 | 16.74px | normal | #3a3025 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 37.5px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Libre Baskerville stack, text `#3a3025` on `#e3d8bf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Libre Baskerville | 60px | 400 | 69px | -2.4px | #3a3025 |
| `h2` | Libre Baskerville | 10.8px | 700 | 16.2px | 0.756px | #3a3025 |
| `p` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `.brand` | Libre Baskerville | 23.25px | 700 | 36.0375px | -1.395px | #3a3025 |
| `.kicker` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `button` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |
| `input` | Libre Baskerville | 11.25px | 400 | 17.4375px | normal | #3a3025 |
| `select` | Libre Baskerville | 11.25px | 400 | normal | normal | #3a3025 |
| `label` | Libre Baskerville | 11.25px | 400 | 17.4375px | normal | #3a3025 |
| `.footer` | Libre Baskerville | 10.8px | 400 | 16.74px | normal | #3a3025 |
| `.notice` | Libre Baskerville | 12px | 400 | 18.6px | normal | #3a3025 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 60px | 37.5px | 37.5px |

### Design System

Body: `16px/24.8px` Libre Baskerville stack, text `#3a3025` on `#e3d8bf`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Libre Baskerville | 72px | 400 | 73.44px | -2.88px | #3a3025 |
| `h2` | Libre Baskerville | 16.5px | 400 | normal | 1.32px | #3a3025 |
| `p` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `.kicker` | Libre Baskerville | 10.2px | 700 | 15.81px | 0.816px | #3a3025 |
| `button` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |
| `input` | Libre Baskerville | 16px | 400 | 24px | normal | #3a3025 |
| `select` | Libre Baskerville | 16px | 400 | normal | normal | #3a3025 |
| `table` | Libre Baskerville | 13.5px | 400 | 20.925px | normal | #3a3025 |
| `th` | Libre Baskerville | 13.5px | 700 | 20.925px | normal | #3a3025 |
| `td` | Libre Baskerville | 13.5px | 400 | 20.925px | normal | #3a3025 |
| `.badge` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |
| `.state` | Libre Baskerville | 11.7px | 400 | 18.135px | normal | #3a3025 |
| `summary` | Libre Baskerville | 16px | 400 | 24.8px | normal | #3a3025 |
| `label` | Libre Baskerville | 16px | 400 | 24px | normal | #3a3025 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.32px | #3a3025 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `register` (entry `archival-design` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b4a07c | flex · padding 9px 0px 0px · top 1px solid #b4a07c | flex · padding 9px 0px 0px · top 1px solid #b4a07c |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b4a07c | flex · padding 9px 0px 0px · top 1px solid #b4a07c | flex · padding 9px 0px 0px · top 1px solid #b4a07c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c | flex · padding 12px 0px · top 4px solid #744535 · bottom 1px solid #b4a07c |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #a29173 · bottom 1px solid #a29173 | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #a29173 · bottom 1px solid #a29173 | grid · 1 × 308px · gap 16px · padding 22px 24px · top 1px solid #a29173 · bottom 1px solid #a29173 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b4a07c | flex · padding 9px 0px 0px · top 1px solid #b4a07c | flex · padding 9px 0px 0px · top 1px solid #b4a07c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #b4a07c · bottom 1px solid #b4a07c | padding 15px · top 1px solid #b4a07c · bottom 1px solid #b4a07c | padding 15px · top 1px solid #b4a07c · bottom 1px solid #b4a07c |
| `.system-grid` | grid · 2 × 550px · gap 28px | grid · 2 × 336px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px · top 1px solid #a29173 · bottom 1px solid #a29173 | padding 24px 22px · top 1px solid #a29173 · bottom 1px solid #a29173 | padding 22px · top 1px solid #a29173 · bottom 1px solid #a29173 |
| `.reference-index` | flex · padding 18px · top 1px solid #a29173 · bottom 1px solid #a29173 | flex · padding 18px · top 1px solid #a29173 · bottom 1px solid #a29173 | grid · 2 × 170px · gap 16px · padding 16px 0px · top 1px solid #a29173 · bottom 1px solid #a29173 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-archival-design.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · padding 7.5px 10.5px |
| Actions | `Disabled button` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · padding 7.5px 10.5px |
| Selection | `Select` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Libre Baskerville 16px · #3a3025 on #fbf3dc · accent-color #744535 |
| Navigation | `Nav button` | Libre Baskerville 16px · #ffffff on #744535 · border 1px solid #744535 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Libre Baskerville 16px · #ffffff on #744535 · border 1px solid #744535 · padding 7.5px 10.5px |
| Data table | `Table` | Libre Baskerville 13.5px · #3a3025 |
| Data table | `Header cell` | Libre Baskerville 13.5px/700 · #3a3025 · border bottom 1px solid #b4a07c · padding 10px 6px |
| Data table | `Body cell` | Libre Baskerville 13.5px · #3a3025 · border bottom 1px solid #b4a07c · padding 10px 6px |
| Notification | `Alert panel` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · padding 15px |
| Modal dialog | `Dialog (opened)` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 2px solid #b4a07c · padding 28px |
| Progress | `Progress bar` | Libre Baskerville 16px · #3a3025 · accent-color #744535 |
| Progress | `Range input` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · accent-color #744535 |
| Status indicators | `Badge` | Libre Baskerville 16px · #3a3025 · border 1px solid #b4a07c · padding 4.5px 9px |
| Status indicators | `Status indicator` | Libre Baskerville 11.7px · #3a3025 |
| Disclosure | `Disclosure` | Libre Baskerville 16px · #3a3025 · border bottom 1px solid #b4a07c · padding 12px 0px |
| Disclosure | `Summary` | Libre Baskerville 16px · #3a3025 |
| Search | `Search input` | Libre Baskerville 16px · #3a3025 on #fbf3dc · border 1px solid #b4a07c · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#fbf3dc`, text `#3a3025` | bg `#fbf3dc`, text `#3a3025`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#fbf3dc`, text `#3a3025` | bg `#fbf3dc`, text `#3a3025`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#fbf3dc`, text `#3a3025` | bg `#fbf3dc`, text `#3a3025`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#fbf3dc`, text `#3a3025` | bg `#fbf3dc`, text `#3a3025`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#744535`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#744535`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#744535`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#3a3025` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#e3d8bf` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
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

Read the inspector in isolation. Keep enough of the original entry to identify the work when the list is out of sight.

## Visual grammar

Use the boxed letter, serif title and smaller line of particulars in that order. The inspector enlarges the particulars and adds a description.

## Interaction

Open An atlas of signs. Check the letter, title, author and year against the original slip, then close the record without disturbing the list.

## Do and do not

| Do | Do not |
|---|---|
| Repeat the author and date in the inspector. | Assume the first slip is still in view. |
| Label the count of filtered results. | Change the size of the edition when filtering stories. |
| Use the same letter on both slips. | Invent a shelf location for a fictional item. |

## Application translations

- **Pulse** — The transit entry remains in the register when the longer notice closes.
- **The Daily** — The edition note accounts for all four stories even when only one matches.
- **Archive** — A framed F identifies An atlas of signs on the list. The inspector repeats the letter alongside the record label.
- **Design System** — A line of text below the checkbox confirms the notification setting.

The Design System page (`showroom/system-archival-design.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

On a narrow screen all six slips precede the inspector. The letter alone means little to a reader arriving at the description.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-archival-design.html`) render and reset without errors.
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
| Physical materiality | 35 |
| Visual expressiveness | 25 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Sources

- [Library of Congress, Wright Papers, First Flight](https://www.loc.gov/collections/wilbur-and-orville-wright-papers/articles-and-essays/collection-highlights/first-flight/)
- [Library of Congress, Wilbur and Orville Wright, A Register of Their Papers, 2002, Container List, Box 1 (PDF)](https://tile.loc.gov/storage-services/service/mss/eadxmlmss/eadpdfmss/uploaded_pdf/ead_pdf_batch_05_december_2005/1998/ms998012.pdf)
- [Library of Congress, Navigating Finding Aids](https://guides.loc.gov/finding-aids/navigating)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
