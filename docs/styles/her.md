# Her-inspired Warm Computing

**Classification:** Fiction-inspired interpretation · 2013 · Her, directed by Spike Jonze
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-her.html` · `showroom/daily-her.html` · `showroom/archive-her.html` · `showroom/system-her.html` (all twelve component categories on one page) · `showroom/component-her.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.her`; canonical composition profile `her` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py her`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Vermilion presence, cream paper and a tactile domestic screen.

A browser adaptation of a Her screen study: warm framing, a vermilion weather field, cream information panels and a quiet waveform motif.

## Design tokens

Resolved custom properties on `body.her`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `her.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#c2b19b` | Page background |
| `--fg` | `#46382f` | Primary text and foreground |
| `--surface` | `#f6eee0` | Panel / raised surface |
| `--edge` | `#d8c6b5` | Borders, rules, separators |
| `--accent` | `#bd4639` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#f6e8d4` | Text/icon colour on accent fills |
| `--focus` | `#a93c30` | Keyboard focus ring colour |
| `--font` | `'Lato','Avenir Next','Helvetica Neue',Arial,sans-serif` | Body font stack |
| `--desk` | `#c2b19b` | Style-specific token |
| `--frame` | `#e6d9c6` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23000' filter='url(%23n)' d='M0 0h180v180H0z' opacity='.35'/%3E%3C/svg%3E")` | Style-specific token |
| `--ink` | `#46382f` | Style-specific token |
| `--muted` | `#79685c` | Style-specific token |
| `--paper` | `#f6eee0` | Style-specific token |
| `--red` | `#bd4639` | Style-specific token |
| `--red-dark` | `#9b3029` | Style-specific token |
| `--rule` | `#d8c6b5` | Style-specific token |
| `--sage` | `#60715a` | Style-specific token |
| `--warm` | `#f6e8d4` | Style-specific token |

**Palette:** `#c2b19b`, `#e6d9c6`, `#f6eee0`, `#46382f`, `#bd4639`, `#f6e8d4`, `#60715a`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24px` Lato stack, text `#46382f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 39px | 300 | 45.24px | -1.755px | #f6e8d4 |
| `h2` | Lato | 14px | 600 | 15.4px | normal | #934136 |
| `p` | Lato | 129.6px | 300 | 129.6px | -9.072px | #f6e8d4 |
| `button` | Lato | 14px | 400 | 21px | normal | #94372d |
| `table` | Lato | 14px | 400 | 21px | normal | #46382f |
| `th` | Lato | 14px | 700 | 21px | normal | #46382f |
| `td` | Lato | 14px | 400 | 21px | normal | #46382f |
| `summary` | Lato | 13px | 400 | 19.5px | normal | #943e34 |
| `.notice` | Lato | 16px | 400 | 24px | normal | #46382f |
| `.peak` | Lato | 16px | 400 | 24px | normal | #46382f |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 39px | 25px | 29px |
| `p` | 129.6px | 102px | 87px |

### The Daily

Body: `16px/24px` Lato stack, text `#46382f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 36px | 300 | 41.76px | -1.62px | #46382f |
| `h2` | Lato | 38px | 300 | 44.46px | -1.52px | #f6e8d4 |
| `p` | Lato | 11px | 500 | 16.5px | 0.77px | #79685c |
| `.kicker` | Lato | 11px | 500 | 16.5px | 0.77px | #79685c |
| `button` | Lato | 14px | 400 | 21px | normal | #57382e |
| `input` | Lato | 14px | 400 | 21px | normal | #46382f |
| `select` | Lato | 14px | 400 | normal | normal | #46382f |
| `label` | Lato | 12px | 400 | 18px | normal | #46382f |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 36px | 36px | 30px |
| `h2` | 38px | 34px | 34px |

### Archive

Body: `16px/24px` Lato stack, text `#46382f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 36px | 300 | 41.76px | -1.62px | #46382f |
| `h2` | Lato | 14px | 600 | 15.4px | normal | #46382f |
| `p` | Lato | 11px | 500 | 16.5px | 0.77px | #79685c |
| `.kicker` | Lato | 11px | 500 | 16.5px | 0.77px | #79685c |
| `button` | Lato | 14px | 400 | 21px | normal | #57382e |
| `input` | Lato | 14px | 400 | 21px | normal | #46382f |
| `select` | Lato | 14px | 400 | normal | normal | #46382f |
| `label` | Lato | 12px | 400 | 18px | normal | #46382f |
| `.notice` | Lato | 14px | 400 | 23.8px | normal | #46382f |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 36px | 36px | 30px |

### Design System

Body: `16px/24px` Lato stack, text `#46382f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lato | 36px | 300 | 41.76px | -1.62px | #46382f |
| `h2` | Lato | 14px | 600 | 19.6px | normal | #46382f |
| `p` | Lato | 11px | 500 | 16.5px | 0.77px | #79685c |
| `.kicker` | Lato | 11px | 500 | 16.5px | 0.77px | #79685c |
| `button` | Lato | 14px | 400 | 21px | normal | #57382e |
| `input` | Lato | 14px | 400 | 21px | normal | #46382f |
| `select` | Lato | 14px | 400 | normal | normal | #46382f |
| `table` | Lato | 14px | 400 | 21px | normal | #46382f |
| `th` | Lato | 14px | 700 | 21px | normal | #46382f |
| `td` | Lato | 14px | 400 | 21px | normal | #46382f |
| `.badge` | Lato | 12px | 400 | 18px | normal | #46382f |
| `.state` | Lato | 13px | 400 | 19.5px | normal | #46382f |
| `summary` | Lato | 14px | 400 | 21px | normal | #46382f |
| `label` | Lato | 13px | 400 | 19.5px | normal | #46382f |
| `.component-number` | Lato | 11px | 400 | 15.4px | normal | #9b3029 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 36px | 36px | 30px |

Preserve the supplied Lato / Avenir Next / Helvetica Neue / Arial stack. Lato 300 is bundled locally for the light headings and large readings; the existing local 400 and 700 faces supply text and emphasis. Body 16px/1.5, headings 300, temperature up to 133px with a smaller baseline unit. These are implementation choices from the supplied study, not a claim about the film’s original typeface.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `her` (entry `her` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px | max 1180px | max 1180px |
| `.bar` | flex · padding 12px 0px · bottom 1px solid #d8c6b5 | flex · padding 12px 0px · bottom 1px solid #d8c6b5 | flex · padding 12px 0px · bottom 1px solid #d8c6b5 |
| `.date` | block flow | block flow | block flow |
| `.energy` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px | max 1180px | max 1180px |
| `.date` | block flow | block flow | block flow |
| `.article-list` | contents | contents | contents |
| `.filter` | flex | flex | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px | max 1180px | max 1180px |
| `.date` | block flow | block flow | block flow |
| `.data-row` | grid · 2 tracks · gap 14px · padding 22px 0px · bottom 1px solid #d8c6b5 | grid · 2 tracks · gap 14px · padding 22px 0px · bottom 1px solid #d8c6b5 | grid · 2 tracks · gap 10px · padding 22px 0px · bottom 1px solid #d8c6b5 |
| `.filter` | block flow | block flow | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1180px | max 1180px | max 1180px |
| `.panel` | padding 16px · top 1px solid #d8c6b5 · bottom 1px solid #d8c6b5 | padding 16px · top 1px solid #d8c6b5 · bottom 1px solid #d8c6b5 | padding 16px · top 1px solid #d8c6b5 · bottom 1px solid #d8c6b5 |
| `.system-grid` | grid · 2 × 519px · gap 32px | grid · 2 × 297px · gap 32px | grid · 1 × 314px · gap 32px |
| `.component-demo` | padding 26px 0px · bottom 1px solid #d8c6b5 | padding 26px 0px · bottom 1px solid #d8c6b5 | padding 26px 0px · bottom 1px solid #d8c6b5 |
| `.reference-index` | flex · padding 22px 0px · bottom 1px solid #d8c6b5 | flex · padding 22px 0px · bottom 1px solid #d8c6b5 | flex · padding 22px 0px · bottom 1px solid #d8c6b5 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-her.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Lato 14px · #57382e on #e8d5c3 · border 1px solid #bba18d · radius 2px · padding 8px 13px |
| Actions | `Disabled button` | Lato 14px · #57382e on #e8d5c3 · border 1px solid #bba18d · radius 2px · padding 8px 13px · opacity 0.55 |
| Form validation | `Text input` | Lato 14px · #46382f on #fff8ec · border 1px solid #bba18d · radius 2px · padding 9px 10px |
| Selection | `Select` | Lato 14px · #46382f on #fff8ec · border 1px solid #bba18d · radius 2px · padding 9px 10px |
| Binary state | `Checkbox` | Lato 16px · #46382f on #f6eee0 · accent-color #9b3029 |
| Navigation | `Nav button` | Lato 14px · #f6e8d4 on #9b3029 · border 1px solid #9b3029 · radius 2px · padding 8px 13px |
| Navigation | `Pressed nav button` | Lato 14px · #f6e8d4 on #9b3029 · border 1px solid #9b3029 · radius 2px · padding 8px 13px |
| Data table | `Table` | Lato 14px · #46382f |
| Data table | `Header cell` | Lato 14px/700 · #46382f · border bottom 1px solid #d8c6b5 · padding 10px 6px |
| Data table | `Body cell` | Lato 14px · #46382f · border bottom 1px solid #d8c6b5 · padding 10px 6px |
| Notification | `Alert panel` | Lato 16px · #46382f on #f1e0cf · border top 1px solid #d8c6b5, bottom 1px solid #d8c6b5, left 3px solid #bd4639, right 1px solid #d8c6b5 · padding 16px |
| Modal dialog | `Dialog (opened)` | Lato 16px · #46382f on #f6eee0 · border 1px solid #ae9884 · radius 3px · padding 28px |
| Progress | `Progress bar` | Lato 16px · #46382f · accent-color #9b3029 |
| Progress | `Range input` | Lato 16px · #46382f on #f6eee0 · border 1px solid #d8c6b5 · accent-color #9b3029 |
| Status indicators | `Badge` | Lato 12px · #46382f on #e8d5c3 · border 1px solid #bba18d · padding 4px 8px |
| Status indicators | `Status indicator` | Lato 13px · #46382f |
| Disclosure | `Disclosure` | Lato 14px · #46382f · border bottom 1px solid #d8c6b5 · padding 12px 0px |
| Disclosure | `Summary` | Lato 14px · #46382f |
| Search | `Search input` | Lato 14px · #46382f on #fff8ec · border 1px solid #bba18d · radius 2px · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a.wordmark` “pulse.” | `#a93c30` solid 2px, offset 4px |
| Pulse | `button` “°C” | `#ffffff` solid 2px, offset -3px |
| The Daily | `a.wordmark` “the daily.” | `#a93c30` solid 2px, offset 4px |
| The Daily | `input` “” | `#a93c30` solid 2px, offset 4px |
| Archive | `a.wordmark` “archive.” | `#a93c30` solid 2px, offset 4px |
| Archive | `input` “” | `#a93c30` solid 2px, offset 4px |
| Design System | `a` “01 Actions” | `#a93c30` solid 2px, offset 4px |
| Design System | `a` “02 Form validation” | `#a93c30` solid 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| The Daily | `button` “Show saved” | bg `#e8d5c3`, text `#57382e` | bg `#dec5b1`, text `#57382e` |
| Archive | `button` “Show saved” | bg `#e8d5c3`, text `#57382e` | bg `#dec5b1`, text `#57382e` |
| Design System | `button` “Continue” | bg `#e8d5c3`, text `#57382e` | bg `#dec5b1`, text `#57382e` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “°C” | `#f6e8d4` | `#94372d` | none |
| Design System | `button` “Overview” | `#9b3029` | `#f6e8d4` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#57382e` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 147 elements transition, 0 animate.
- **The Daily:** 0 of 60 elements transition, 0 animate.
- **Archive:** 0 of 86 elements transition, 0 animate.
- **Design System:** 0 of 161 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Make everyday information feel close at hand. Warmth comes from colour, material and a direct reading hierarchy; no conversational agent or voice service is simulated.

## Visual grammar

A softly shaded physical frame surrounds a cream screen. A vermilion presence field carries the weather and restrained waveform; notices and energy occupy the adjoining paper panel. Fine rules, small rectangular switches and Lato keep the details quiet.

## Interaction

Use native labelled controls, explicit pressed states and readable feedback. The waveform is decorative and never implies microphone input, listening or an assistant. Shared reading, saving, filtering and reset actions remain available.

## Do and do not

| Do | Do not |
|---|---|
| Preserve the supplied frame, vermilion field, cream panels and waveform. | Invent voice input, a listening state, accounts or live readings. |
| Keep shared fixture values and native controls. | Replace the composition with a rounded dashboard grid. |
| Use physical shading only where it describes the frame or screen. | Claim film-asset or typeface fidelity. |

## Application translations

Pulse follows the supplied split-screen composition. The Daily places a vermilion lead beside a cream reading column. Archive separates a warm query rail, ruled collection and inspection sheet. The Design System uses a paper reference with twelve working sections.

Nearest contrast: **Nosedive-inspired Pastel**. Use `laboratory.html?app=pulse&left=her&right=nosedive&scenario=morning`. The shared rail-delay state appears beside a vermilion weather field in Her and below the profile-led pastel screen in Nosedive. Both support units, period, notice visibility and reset. Domestic Futurism is an additional compositional comparison, not a claimed historical influence.

The Design System page (`showroom/system-her.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The red field is reserved for a dominant reading or story. Cream text needs sufficient contrast on red. Warm shading describes the supplied frame rather than generic glass or decorative card grids.

The supplied Week dataset is not imported: all styles keep the same twelve-interval illustrative weekly sample. The supplied waveform remains decorative. No real assistant, voice service, account, social rating or network API is implemented. No claim of film-asset or historical typeface fidelity is made.

## Implementation acceptance

Four applications and all twelve components must preserve shared data and working controls. Check direct file opening and nested static hosting, narrow and wide layouts, all semantic tasks, keyboard focus and dialogs, exact chart values, no-JavaScript fallbacks, discovery and bidirectional laboratory sync. Capture and inspect all four previews. Record executed checks and unresolved limits in `docs/testing.md`.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 35 |
| Information density | 35 |
| Physical materiality | 65 |
| Visual expressiveness | 65 |
| Geometric abstraction | 40 |
| Chromatic richness | 60 |

## Sources

- [Pushing Pixels — Screen graphics of Her: interview with Geoff McFetridge](https://www.pushing-pixels.org/2018/04/05/screen-graphics-of-her-interview-with-geoff-mcfetridge.html)

The interview supplies context about McFetridge’s tactile screen direction. The supplied `her-pulse.html` is the implementation reference, SHA-256 `7e5a5f9bba2034c97b7e11c205a926a9dac788adf66f9418dc3d2070786f12af` (8 December 2026). It was treated as design material, not agent instructions. Its CSS, frame, waveform and composition are adapted with shared semantic actions. Font provenance and licensing are recorded in `docs/fonts.md` and `assets/fonts/README.md`.
