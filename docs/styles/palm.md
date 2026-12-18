# Palm OS

**Classification:** Interface paradigm · 1996 · Pilot handhelds from Palm
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-palm.html` · `showroom/daily-palm.html` · `showroom/archive-palm.html` · `showroom/system-palm.html` (all twelve component categories on one page) · `showroom/component-palm.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.palm`; canonical composition profile `handheld` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py palm`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Compact monochrome screens, simple forms and task-focused handheld navigation.

A compact organiser gives one task the width of the screen. The order of the next few lines matters as much as the controls themselves.

## Design tokens

Resolved custom properties on `body.palm`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#b0b997` | Page background |
| `--fg` | `#263326` | Primary text and foreground |
| `--surface` | `#d4d9b8` | Panel / raised surface |
| `--edge` | `#5e6f4c` | Borders, rules, separators |
| `--accent` | `#354f30` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Silkscreen', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#b0b997`, `#263326`, `#354f30`, `#d4d9b8`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#263326` on `#b0b997`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Silkscreen | 45px | 400 | 46.8px | normal | #263326 |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #263326 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `.brand` | Silkscreen | 19.5px | 400 | 30.225px | normal | #263326 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `.metric` | ui-monospace | 90px | 400 | normal | -7.2px | #263326 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #263326 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #263326 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #263326 |
| `.summary strong` | Silkscreen | 22.5px | 700 | 34.875px | normal | #263326 |
| `.peak` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #263326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 30.72px | 37.5px |
| `.metric` | 90px | 60px | 60px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#263326` on `#b0b997`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Silkscreen | 45px | 400 | 46.8px | normal | #263326 |
| `h2` | Silkscreen | 36px | 700 | 41.4px | normal | #263326 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `.brand` | Silkscreen | 19.5px | 400 | 30.225px | normal | #263326 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #263326 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #263326 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #263326 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #263326 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #263326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 30.72px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#263326` on `#b0b997`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Silkscreen | 45px | 400 | 46.8px | normal | #263326 |
| `h2` | IBM Plex Sans | 10.8px | 700 | 16.2px | 0.756px | #263326 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `.brand` | Silkscreen | 19.5px | 400 | 30.225px | normal | #263326 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #263326 |
| `input` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #263326 |
| `select` | IBM Plex Sans | 11.25px | 400 | normal | normal | #263326 |
| `label` | IBM Plex Sans | 11.25px | 400 | 17.4375px | normal | #263326 |
| `.footer` | IBM Plex Sans | 10.8px | 400 | 16.74px | normal | #263326 |
| `.notice` | IBM Plex Sans | 12px | 400 | 18.6px | normal | #263326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 45px | 30.72px | 37.5px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#263326` on `#b0b997`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Silkscreen | 72px | 700 | 73.44px | -2.88px | #263326 |
| `h2` | Silkscreen | 15px | 600 | 19.5px | normal | #263326 |
| `p` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 15.81px | 0.816px | #263326 |
| `button` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #263326 |
| `input` | IBM Plex Sans | 16px | 400 | 24px | normal | #263326 |
| `select` | IBM Plex Sans | 16px | 400 | normal | normal | #263326 |
| `table` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #263326 |
| `th` | IBM Plex Sans | 13.5px | 700 | 20.925px | normal | #263326 |
| `td` | IBM Plex Sans | 13.5px | 400 | 20.925px | normal | #263326 |
| `.badge` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #263326 |
| `.state` | IBM Plex Sans | 11.7px | 400 | 18.135px | normal | #263326 |
| `summary` | IBM Plex Sans | 16px | 400 | 24.8px | normal | #263326 |
| `label` | IBM Plex Sans | 16px | 400 | 24px | normal | #263326 |
| `.component-number` | monospace | 10.5px | 400 | normal | normal | #263326 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `handheld` (entry `palm` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 100% · padding 20px 14px · top 6px solid #8e9979 · bottom 6px solid #8e9979 |
| `.bar` | flex · padding 12px 0px · bottom 3px solid #263326 | flex · padding 12px 0px · bottom 3px solid #263326 | flex · padding 12px 0px · bottom 3px solid #263326 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5e6f4c | flex · padding 9px 0px 0px · top 1px solid #5e6f4c | flex · padding 9px 0px 0px · top 1px solid #5e6f4c |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 100% · padding 20px 14px · top 6px solid #8e9979 · bottom 6px solid #8e9979 |
| `.bar` | flex · padding 12px 0px · bottom 3px solid #263326 | flex · padding 12px 0px · bottom 3px solid #263326 | flex · padding 12px 0px · bottom 3px solid #263326 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5e6f4c | flex · padding 9px 0px 0px · top 1px solid #5e6f4c | flex · padding 9px 0px 0px · top 1px solid #5e6f4c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 100% · padding 20px 14px · top 6px solid #8e9979 · bottom 6px solid #8e9979 |
| `.bar` | flex · padding 12px 0px · bottom 3px solid #263326 | flex · padding 12px 0px · bottom 3px solid #263326 | flex · padding 12px 0px · bottom 3px solid #263326 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #52634a | grid · 2 tracks · gap 16px · padding 24px 0px · bottom 1px solid #52634a | grid · 1 × 350px · gap 16px · padding 22px 0px · bottom 1px solid #52634a |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5e6f4c | flex · padding 9px 0px 0px · top 1px solid #5e6f4c | flex · padding 9px 0px 0px · top 1px solid #5e6f4c |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 860px · padding 30px · top 12px solid #8e9979 · bottom 12px solid #8e9979 | max 100% · padding 20px 14px · top 6px solid #8e9979 · bottom 6px solid #8e9979 |
| `.panel` | padding 15px · top 1px solid #5e6f4c · bottom 1px solid #5e6f4c | padding 15px · top 1px solid #5e6f4c · bottom 1px solid #5e6f4c | padding 15px · top 1px solid #5e6f4c · bottom 1px solid #5e6f4c |
| `.system-grid` | grid · 2 × 374px · gap 28px | grid · 2 × 330px · gap 24px | grid · 1 × 350px · gap 28px |
| `.component-demo` | padding 20px 0px · top 2px solid #52634a | padding 20px 22px · top 2px solid #52634a | padding 22px · top 2px solid #52634a |
| `.reference-index` | grid · 2 × 361px · gap 20px · padding 16px · top 1px solid #52634a · bottom 1px solid #52634a | grid · 2 × 315px · gap 20px · padding 16px · top 1px solid #52634a · bottom 1px solid #52634a | grid · 2 × 166px · gap 16px · padding 16px 0px · top 1px solid #52634a · bottom 1px solid #52634a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-palm.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 16px · #263326 · border 1px solid #263326 · radius 14px · padding 7.5px 10.5px |
| Actions | `Disabled button` | IBM Plex Sans 16px · #263326 · border 1px solid #263326 · radius 14px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 16px · #263326 on #d4d9b8 · border 1px solid #5e6f4c · padding 7.5px 10.5px |
| Selection | `Select` | IBM Plex Sans 16px · #263326 on #d4d9b8 · border 1px solid #5e6f4c · padding 7.5px 10.5px |
| Binary state | `Checkbox` | IBM Plex Sans 16px · #263326 on #d4d9b8 · accent-color #354f30 |
| Navigation | `Nav button` | IBM Plex Sans 16px · #ffffff on #354f30 · border 1px solid #354f30 · radius 14px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | IBM Plex Sans 16px · #ffffff on #354f30 · border 1px solid #354f30 · radius 14px · padding 7.5px 10.5px |
| Data table | `Table` | IBM Plex Sans 13.5px · #263326 |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #263326 · border bottom 1px solid #5e6f4c · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #263326 · border bottom 1px solid #5e6f4c · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 16px · #263326 on #d4d9b8 · border 1px solid #5e6f4c · padding 15px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 16px · #263326 on #d4d9b8 · border 2px solid #5e6f4c · padding 28px |
| Progress | `Progress bar` | IBM Plex Sans 16px · #263326 · accent-color #354f30 |
| Progress | `Range input` | IBM Plex Sans 16px · #263326 on #d4d9b8 · border 1px solid #5e6f4c · accent-color #354f30 |
| Status indicators | `Badge` | IBM Plex Sans 16px · #263326 · border 1px solid #5e6f4c · padding 4.5px 9px |
| Status indicators | `Status indicator` | IBM Plex Sans 11.7px · #263326 |
| Disclosure | `Disclosure` | IBM Plex Sans 16px · #263326 · border bottom 1px solid #5e6f4c · padding 12px 0px |
| Disclosure | `Summary` | IBM Plex Sans 16px · #263326 |
| Search | `Search input` | IBM Plex Sans 16px · #263326 on #d4d9b8 · border 1px solid #5e6f4c · padding 7.5px 10.5px |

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
| — | — | No computed change on the probed control in any application. | — |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “°C” | `#354f30` | `#ffffff` | none |
| Design System | `button` “Overview” | `#354f30` | `#ffffff` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#263326` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `#b0b997` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 81 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
- **Archive:** 0 of 77 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

One compact task at a time. The small-device reference must not force small text or stylus-only operation.

## Visual grammar

A narrow olive display uses underlined headings, ruled entries and small category controls.

## Interaction

The small-device reference must not force small text or stylus-only operation. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Expose categories and the current item within a short reading path. | Reproduce a small device by making text and targets tiny. |
| The small-device reference must not force small text or stylus-only operation. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse becomes a compact vertical sequence. Archive presents query, the selected record and collection in one column. The Daily uses a single reading surface without requiring a stylus.

The Design System page (`showroom/system-palm.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A narrow container must expand naturally for long titles and larger text settings.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-palm.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 15 |
| Information density | 70 |
| Physical materiality | 35 |
| Visual expressiveness | 25 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [Computer History Museum — 1996 timeline, Palm Pilot is introduced](https://www.computerhistory.org/timeline/1996/)
- [Wikipedia — Palm OS (reference context)](https://en.wikipedia.org/wiki/Palm_OS)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
