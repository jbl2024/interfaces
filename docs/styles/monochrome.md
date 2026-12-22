# Monochrome UI

**Classification:** Contemporary aesthetic · Single-colour display systems
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-monochrome.html` · `showroom/daily-monochrome.html` · `showroom/archive-monochrome.html` · `showroom/system-monochrome.html` (all twelve component categories on one page) · `showroom/component-monochrome.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.monochrome`; canonical composition profile `register` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py monochrome`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Two dark rectangles mark a book’s identity and its saved state.

Save The domestic machine in Archive. You now have a dark rectangle at each end of the entry. Only one of them tells you anything has changed.

## Design tokens

Resolved custom properties on `body.monochrome`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f5f5ee` | Page background |
| `--fg` | `#171717` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#76766f` | Borders, rules, separators |
| `--accent` | `#333333` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Geist', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#f5f5ee`, `#171717`, `#333333`, `#ffffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Geist stack, text `#171717` on `#f5f5ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 75px | 500 | 78px | -3.75px | #171717 |
| `h2` | Geist | 10.8px | 700 | 16.2px | 0.756px | #ffffff |
| `p` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.brand` | Geist | 23.25px | 700 | 36.0375px | -1.395px | #171717 |
| `.kicker` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.metric` | IBM Plex Mono | 120px | 500 | 108px | -7.8px | #171717 |
| `button` | Geist | 16px | 700 | 24.8px | normal | #171717 |
| `.state` | Geist | 11.7px | 400 | 18.135px | normal | #ffffff |
| `.footer` | Geist | 10.8px | 400 | 16.74px | normal | #171717 |
| `.notice` | Geist | 12px | 400 | 18.6px | normal | #ffffff |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #171717 |
| `.peak` | Geist | 16px | 400 | 24.8px | normal | #171717 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 45px | 37.5px |
| `.metric` | 120px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Geist stack, text `#171717` on `#f5f5ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 75px | 500 | 78px | -3.75px | #171717 |
| `h2` | Geist | 36px | 700 | 41.4px | normal | #171717 |
| `p` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.brand` | Geist | 23.25px | 700 | 36.0375px | -1.395px | #171717 |
| `.kicker` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `button` | Geist | 16px | 700 | 24.8px | normal | #171717 |
| `input` | Geist | 11.25px | 400 | 17.4375px | normal | #171717 |
| `select` | Geist | 11.25px | 400 | normal | normal | #171717 |
| `label` | Geist | 11.25px | 400 | 17.4375px | normal | #171717 |
| `.footer` | Geist | 10.8px | 400 | 16.74px | normal | #171717 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 45px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Geist stack, text `#171717` on `#f5f5ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 75px | 500 | 78px | -3.75px | #171717 |
| `h2` | Geist | 10.8px | 700 | 16.2px | 0.756px | #171717 |
| `p` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.brand` | Geist | 23.25px | 700 | 36.0375px | -1.395px | #171717 |
| `.kicker` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `button` | Geist | 16px | 700 | 24.8px | normal | #171717 |
| `input` | Geist | 11.25px | 400 | 17.4375px | normal | #171717 |
| `select` | Geist | 11.25px | 400 | normal | normal | #171717 |
| `label` | Geist | 11.25px | 400 | 17.4375px | normal | #171717 |
| `.footer` | Geist | 10.8px | 400 | 16.74px | normal | #171717 |
| `.notice` | Geist | 12px | 400 | 18.6px | normal | #171717 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 45px | 37.5px |

### Design System

Body: `16px/24.8px` Geist stack, text `#171717` on `#f5f5ee`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Geist | 72px | 700 | 73.44px | -2.88px | #171717 |
| `h2` | Geist | 15px | 600 | 19.5px | 1.2px | #171717 |
| `p` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `.kicker` | Geist | 10.2px | 700 | 15.81px | 0.816px | #171717 |
| `button` | Geist | 16px | 700 | 24.8px | normal | #171717 |
| `input` | Geist | 16px | 400 | 24px | normal | #171717 |
| `select` | Geist | 16px | 400 | normal | normal | #171717 |
| `table` | Geist | 13.5px | 400 | 20.925px | normal | #171717 |
| `th` | Geist | 13.5px | 700 | 20.925px | normal | #171717 |
| `td` | Geist | 13.5px | 400 | 20.925px | normal | #171717 |
| `.badge` | Geist | 16px | 400 | 24.8px | normal | #171717 |
| `.state` | Geist | 11.7px | 400 | 18.135px | normal | #171717 |
| `summary` | Geist | 16px | 400 | 24.8px | normal | #171717 |
| `label` | Geist | 16px | 400 | 24px | normal | #171717 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.2px | #171717 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `register` (entry `monochrome` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #76766f | flex · padding 9px 0px 0px · top 1px solid #76766f | flex · padding 9px 0px 0px · top 1px solid #76766f |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #76766f | flex · padding 9px 0px 0px · top 1px solid #76766f | flex · padding 9px 0px 0px · top 1px solid #76766f |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 | flex · padding 12px 0px · top 8px solid #171717 · bottom 2px solid #171717 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 26px 0px · bottom 2px solid #171717 | grid · 2 tracks · gap 16px · padding 26px 0px · bottom 2px solid #171717 | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 2px solid #171717 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #76766f | flex · padding 9px 0px 0px · top 1px solid #76766f | flex · padding 9px 0px 0px · top 1px solid #76766f |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #76766f · bottom 1px solid #76766f | padding 15px · top 1px solid #76766f · bottom 1px solid #76766f | padding 15px · top 1px solid #76766f · bottom 1px solid #76766f |
| `.system-grid` | grid · 3 tracks · top 2px solid #171717 · bottom 2px solid #171717 | grid · 2 × 336px · gap 24px · top 2px solid #171717 · bottom 2px solid #171717 | grid · 1 × 356px · gap 28px · top 2px solid #171717 · bottom 2px solid #171717 |
| `.component-demo` | padding 26px · top 1px solid #171717 · bottom 1px solid #171717 | padding 26px 22px · top 1px solid #171717 · bottom 1px solid #171717 | padding 22px · top 1px solid #171717 · bottom 1px solid #171717 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #76766f | flex · padding 14px 0px · bottom 1px solid #76766f | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #76766f |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-monochrome.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Geist 16px/700 · #171717 on #ffffff · border 2px solid #000000 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Geist 16px/700 · #171717 on #ffffff · border 2px solid #000000 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Geist 16px · #171717 on #ffffff · border 1px solid #76766f · padding 7.5px 10.5px |
| Selection | `Select` | Geist 16px · #171717 on #ffffff · border 1px solid #76766f · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Geist 16px · #171717 on #ffffff · accent-color #333333 |
| Navigation | `Nav button` | Geist 16px/700 · #ffffff on #333333 · border 2px solid #333333 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Geist 16px/700 · #ffffff on #333333 · border 2px solid #333333 · padding 7.5px 10.5px |
| Data table | `Table` | Geist 13.5px · #171717 |
| Data table | `Header cell` | Geist 13.5px/700 · #171717 · border bottom 1px solid #76766f · padding 10px 6px |
| Data table | `Body cell` | Geist 13.5px · #171717 · border bottom 1px solid #76766f · padding 10px 6px |
| Notification | `Alert panel` | Geist 16px · #171717 on #ffffff · border 1px solid #76766f · padding 15px |
| Modal dialog | `Dialog (opened)` | Geist 16px · #171717 on #ffffff · border 2px solid #76766f · padding 28px |
| Progress | `Progress bar` | Geist 16px · #171717 · accent-color #333333 |
| Progress | `Range input` | Geist 16px · #171717 on #ffffff · border 1px solid #76766f · accent-color #333333 |
| Status indicators | `Badge` | Geist 16px · #171717 · border 1px solid #76766f · padding 4.5px 9px |
| Status indicators | `Status indicator` | Geist 11.7px · #171717 |
| Disclosure | `Disclosure` | Geist 16px · #171717 · border bottom 1px solid #76766f · padding 12px 0px |
| Disclosure | `Summary` | Geist 16px · #171717 |
| Search | `Search input` | Geist 16px · #171717 on #ffffff · border 1px solid #76766f · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#ffffff`, text `#171717` | bg `#ffffff`, text `#171717`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#333333`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#333333`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#333333`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#171717` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f5f5ee` (light background) — Pulse · The Daily · Archive · Design System.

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

Compare the saved and unsaved rows from a distance, then read the button at normal size. The fill and the label do different jobs.

## Visual grammar

Keep the small letter tab fixed above the title. Give the button at the far edge enough room for both the past tense and the tick.

## Interaction

Save a book without opening it. Then open the underlined title and check that the saved mark is still visible.

## Do and do not

| Do | Do not |
|---|---|
| Pair the change of fill with a word or mark. | Leave the reader to interpret a grey patch. |
| Keep the Save buttons aligned. | Hide a change of state inside a long summary. |
| Print the status beside the symbol. | Assume a diamond means a delay to every reader. |

## Application translations

- **Pulse** — A white diamond picks out the transit delay on a black field.
- **The Daily** — The save button shares its left edge with the headline and summary.
- **Archive** — The letter tab stays black when Save turns charcoal and gains a tick.
- **Design System** — A square and a diamond accompany Operational and Delayed.

The Design System page (`showroom/system-monochrome.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Shapes need a key or a word. Text and background contrast still require measurement in a black and white design.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-monochrome.html`) render and reset without errors.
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

- [Merl K. Miller and Mary A. Myers, Presenting the Macintosh, 1984, pp. 43–44, fig. 3.25 (PDF)](https://vintageapple.org/macbooks/pdf/Presenting_the_Macintosh_1984.pdf)
- [W3C, Understanding WCAG 2.2, Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- [W3C, Understanding WCAG 2.2, Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
