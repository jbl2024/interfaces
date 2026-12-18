# Typographic Computing

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-typographic-computing.html` · `showroom/daily-typographic-computing.html` · `showroom/archive-typographic-computing.html` · `showroom/system-typographic-computing.html` (all twelve component categories on one page) · `showroom/component-typographic-computing.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.typographic-computing`; canonical composition profile `typewall` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py typographic-computing`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Original study using text, scale and typographic alignment as primary interface elements.

A title can name a document and open it. This original Interfaces study asks how scale, alignment and wording can make both roles clear.

## Design tokens

Resolved custom properties on `body.typographic-computing`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f2eee2` | Page background |
| `--fg` | `#1e2827` | Primary text and foreground |
| `--surface` | `#f2eee2` | Panel / raised surface |
| `--edge` | `#8f9c95` | Borders, rules, separators |
| `--accent` | `#8b2f24` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Newsreader', Georgia, 'Times New Roman', serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#f2eee2`, `#1e2827`, `#8b2f24`, `#f2eee2`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#1e2827` on `#f2eee2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 90px | 400 | 91.8px | -4.5px | #1e2827 |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 1.944px | #1e2827 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `.brand` | Newsreader | 42px | 700 | 65.1px | -3.36px | #1e2827 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `.metric` | IBM Plex Sans | 180px | 500 | 180px | -14.4px | #1e2827 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #1e2827 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #1e2827 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #1e2827 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #1e2827 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #1e2827 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `.metric` | 180px | 130.56px | 89.7px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#1e2827` on `#f2eee2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 90px | 400 | 91.8px | -4.5px | #1e2827 |
| `h2` | Newsreader | 60px | 400 | 63px | -2.4px | #1e2827 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `.brand` | Newsreader | 42px | 700 | 65.1px | -3.36px | #1e2827 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #1e2827 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #1e2827 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #1e2827 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #1e2827 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #1e2827 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `h2` | 60px | 38.4px | 37.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#1e2827` on `#f2eee2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 90px | 400 | 91.8px | -4.5px | #1e2827 |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 1.944px | #1e2827 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `.brand` | Newsreader | 42px | 700 | 65.1px | -3.36px | #1e2827 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #1e2827 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #1e2827 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #1e2827 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #1e2827 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #1e2827 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #1e2827 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#1e2827` on `#f2eee2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Newsreader | 72px | 700 | 73.44px | -2.88px | #1e2827 |
| `h2` | Newsreader | 39px | 400 | 40.95px | -1.56px | #1e2827 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #1e2827 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #1e2827 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #1e2827 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #1e2827 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #1e2827 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #1e2827 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #1e2827 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #1e2827 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #1e2827 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #1e2827 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #1e2827 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | -1.56px | #8b2f24 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `h2` | 39px | 27px | 27px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `typewall` (entry `typographic-computing` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 3px solid #1e2827 | flex · padding 12px 0px · bottom 3px solid #1e2827 | flex · padding 12px 0px · bottom 3px solid #1e2827 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #8f9c95 | flex · padding 9px 0px 0px · top 1px solid #8f9c95 | flex · padding 9px 0px 0px · top 1px solid #8f9c95 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 3px solid #1e2827 | flex · padding 12px 0px · bottom 3px solid #1e2827 | flex · padding 12px 0px · bottom 3px solid #1e2827 |
| `.article-list` | grid · 2 tracks · gap 32px | grid · 2 tracks · gap 32px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #8f9c95 | flex · padding 9px 0px 0px · top 1px solid #8f9c95 | flex · padding 9px 0px 0px · top 1px solid #8f9c95 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 3px solid #1e2827 | flex · padding 12px 0px · bottom 3px solid #1e2827 | flex · padding 12px 0px · bottom 3px solid #1e2827 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 26px 0px · top 2px solid #1e2827 · bottom 1px solid #8f9c95 | grid · 2 tracks · gap 16px · padding 26px 0px · top 2px solid #1e2827 · bottom 1px solid #8f9c95 | grid · 1 × 358px · gap 16px · padding 22px 0px · top 2px solid #1e2827 · bottom 1px solid #8f9c95 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #8f9c95 | flex · padding 9px 0px 0px · top 1px solid #8f9c95 | flex · padding 9px 0px 0px · top 1px solid #8f9c95 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #8f9c95 · bottom 1px solid #8f9c95 | padding 15px · top 1px solid #8f9c95 · bottom 1px solid #8f9c95 | padding 15px · top 1px solid #8f9c95 · bottom 1px solid #8f9c95 |
| `.system-grid` | block flow | block flow | grid · 1 × 358px · gap 28px |
| `.component-demo` | grid · 2 tracks · gap 36px · padding 28px 0px · top 2px solid #1e2827 | grid · 1 × 656px · gap 36px · padding 28px 22px · top 2px solid #1e2827 | padding 22px 0px · top 2px solid #1e2827 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #8f9c95 | flex · padding 14px 0px · bottom 1px solid #8f9c95 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #8f9c95 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-typographic-computing.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #1e2827 · border bottom 2px solid #8b2f24 · padding 9px 1.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #1e2827 · border bottom 2px solid #8b2f24 · padding 9px 1.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · border 1px solid #8f9c95 · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · border 1px solid #8f9c95 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · accent-color #8b2f24 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #8b2f24 · border bottom 2px solid #8b2f24 · padding 9px 1.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #8b2f24 · border bottom 2px solid #8b2f24 · padding 9px 1.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #1e2827 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #1e2827 · border bottom 1px solid #8f9c95 · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #1e2827 · border bottom 1px solid #8f9c95 · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · border 1px solid #8f9c95 · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · border 2px solid #8f9c95 · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #1e2827 · accent-color #8b2f24 |
| Progress | `Range input` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · border 1px solid #8f9c95 · accent-color #8b2f24 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #1e2827 · border 1px solid #8f9c95 · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #1e2827 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #1e2827 · border bottom 1px solid #8f9c95 · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #1e2827 |
| Search | `Search input` | IBM Plex Sans 16px · #1e2827 on #f2eee2 · border 1px solid #8f9c95 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#902f20` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#902f20` solid 3px, offset 4px |
| The Daily | `input` “” | `#902f20` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#902f20` solid 3px, offset 4px |
| Archive | `input` “” | `#902f20` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#902f20` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#902f20` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#8b2f24`, text `#ffffff` | bg `#8b2f24`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#1e2827` | bg `transparent`, text `#1e2827`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#1e2827` | bg `transparent`, text `#1e2827`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#1e2827` | bg `transparent`, text `#1e2827`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#8b2f24`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#8b2f24`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#8b2f24`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#1e2827` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f2eee2` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
- **Archive:** 0 of 78 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Let the words a reader recognises in the index become the control that opens the document. Preserve the full title when it wraps.

## Visual grammar

Large actionable titles and aligned textual readouts establish hierarchy without pictorial widgets.

## Interaction

Links and buttons retain visible focus and recognisable action labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give each text scale a functional role. | Make interactive titles indistinguishable from passive headings. |
| Links and buttons retain visible focus and recognisable action labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse contrasts a dominant typographic reading with secondary text fields. Archive puts inspection and query in opposing columns. The Daily builds hierarchy from headline scale.

The Design System page (`showroom/system-typographic-computing.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Expressive text must wrap naturally and preserve readable paragraphs.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-typographic-computing.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 50 |
| Ornamentation | 55 |
| Information density | 95 |
| Physical materiality | 5 |
| Visual expressiveness | 95 |
| Geometric abstraction | 65 |
| Chromatic richness | 35 |

## Sources

- [Home Office Design Manual — Operable, guidance on link text](https://design.homeoffice.gov.uk/accessibility/standard/operable)
- [GOV.UK Design System — Headings and type hierarchy](https://design-system.service.gov.uk/styles/headings/)
- [Wikipedia — Typography (reference context)](https://en.wikipedia.org/wiki/Typography)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
