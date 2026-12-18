# Nosedive-inspired Pastel

**Classification:** Fiction-inspired interpretation · 2016 · Black Mirror, Nosedive
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-nosedive.html` · `showroom/daily-nosedive.html` · `showroom/archive-nosedive.html` · `showroom/system-nosedive.html` (all twelve component categories on one page) · `showroom/component-nosedive.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.nosedive`; canonical composition profile `nosedive` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py nosedive`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A peach-to-lilac screen, fine typography and clear personal-information layouts.

An original interpretation of the soft, pristine pastel world of Black Mirror’s “Nosedive”: a continuous peach-to-lilac field, fine rose rules and clear plum text.

## Design tokens

Resolved custom properties on `body.nosedive`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `nosedive.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#edddd9` | Page background |
| `--fg` | `#57424e` | Primary text and foreground |
| `--surface` | `#fff8f4` | Panel / raised surface |
| `--edge` | `#b18a9a65` | Borders, rules, separators |
| `--accent` | `#975d78` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fffaf7` | Text/icon colour on accent fills |
| `--focus` | `#774663` | Keyboard focus ring colour |
| `--font` | `"Helvetica Neue","Clear Sans",Arial,sans-serif` | Body font stack |
| `--font-display` | `"Helvetica Neue","Clear Sans",Arial,sans-serif` | Display / heading font stack |
| `--font-mono` | `ui-monospace,monospace` | Monospace stack |
| `--blue` | `#dcebf0` | Style-specific token |
| `--ink` | `#57424e` | Style-specific token |
| `--light` | `"Helvetica Neue","Clear Sans Thin","Lato Light",Arial,sans-serif` | Style-specific token |
| `--mint` | `#e1ece4` | Style-specific token |
| `--muted` | `#735d68` | Style-specific token |
| `--paper` | `#fff8f4` | Style-specific token |
| `--peach` | `#f1c6b8` | Style-specific token |
| `--pink` | `#edc9cf` | Style-specific token |
| `--rule` | `#b18a9a65` | Style-specific token |
| `--star` | `#ac638c` | Style-specific token |
| `--strong` | `#997386` | Style-specific token |

**Palette:** `#f6e5e8`, `#51484d`, `#935767`, `#fffaf7`, `#dcebf0`, `#e1ece4`, `#f3d9d0`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/22.5px` Helvetica Neue stack, text `#57424e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 36px | 200 | 37.44px | -1.44px | #57424e |
| `h2` | Helvetica Neue | 11px | 500 | 16.5px | 1.65px | #735d68 |
| `p` | Helvetica Neue | 13px | 400 | 19.5px | normal | #735d68 |
| `.brand` | Helvetica Neue | 11px | 400 | 16.5px | 2.42px | #735d68 |
| `.kicker` | Helvetica Neue | 9.6px | 600 | 15.36px | 0.96px | #735d68 |
| `button` | Helvetica Neue | 12px | 600 | 18px | normal | #72465c |
| `table` | Helvetica Neue | 12px | 400 | 18px | normal | #735d68 |
| `th` | Helvetica Neue | 12px | 700 | 18px | normal | #735d68 |
| `td` | Helvetica Neue | 12px | 400 | 18px | normal | #735d68 |
| `summary` | Helvetica Neue | 12px | 400 | 18px | normal | #754d61 |
| `.footer` | Helvetica Neue | 11px | 400 | 16.5px | normal | #735d68 |
| `.summary strong` | Helvetica Neue | 58px | 200 | 55.1px | -3.77px | #57424e |
| `.peak` | Helvetica Neue | 15px | 400 | 22.5px | normal | #735d68 |
| `.chart-note` | Helvetica Neue | 11px | 400 | 16.5px | normal | #735d68 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 36px | 36px | 27px |
| `p` | 13px | 13px | 11px |
| `.summary strong` | 58px | 58px | 50px |

### The Daily

Body: `15px/22.5px` Helvetica Neue stack, text `#57424e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 36px | 200 | 38.88px | -1.44px | #57424e |
| `h2` | Helvetica Neue | 32px | 200 | 35.84px | -1.6px | #57424e |
| `p` | Helvetica Neue | 9.45px | 500 | 17.01px | 0.6615px | #6b5963 |
| `.kicker` | Helvetica Neue | 9.6px | 600 | 15.36px | 0.96px | #735d68 |
| `button` | Helvetica Neue | 12px | 400 | 18px | normal | #754d61 |
| `input` | Helvetica Neue | 12.75px | 500 | 17.85px | normal | #57424e |
| `select` | Helvetica Neue | 12.75px | 500 | normal | normal | #57424e |
| `label` | Helvetica Neue | 10.8px | 500 | 16.2px | normal | #57424e |
| `.footer` | Helvetica Neue | 11px | 400 | 16.5px | normal | #735d68 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h2` | 32px | 32px | 28px |
| `p` | 9.45px | 9.45px | 8.7px |

### Archive

Body: `15px/22.5px` Helvetica Neue stack, text `#57424e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 36px | 200 | 38.88px | -1.44px | #57424e |
| `h2` | Helvetica Neue | 15px | 400 | 21px | -0.225px | #57424e |
| `p` | Helvetica Neue | 9.45px | 500 | 17.01px | 0.6615px | #6b5963 |
| `.kicker` | Helvetica Neue | 9.6px | 600 | 15.36px | 0.96px | #735d68 |
| `button` | Helvetica Neue | 12px | 400 | 18px | normal | #754d61 |
| `input` | Helvetica Neue | 12.75px | 500 | 17.85px | normal | #57424e |
| `select` | Helvetica Neue | 12.75px | 500 | normal | normal | #57424e |
| `label` | Helvetica Neue | 10.8px | 500 | 16.2px | normal | #57424e |
| `.footer` | Helvetica Neue | 11px | 400 | 16.5px | normal | #735d68 |
| `.notice` | Helvetica Neue | 12px | 400 | 18.6px | normal | #57424e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `p` | 9.45px | 9.45px | 8.7px |

### Design System

Body: `15px/22.5px` Helvetica Neue stack, text `#57424e` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 36px | 200 | 38.88px | -1.44px | #57424e |
| `h2` | Helvetica Neue | 12px | 400 | 16.8px | 0.48px | #57424e |
| `p` | Helvetica Neue | 9.6px | 600 | 15.36px | 0.96px | #735d68 |
| `.kicker` | Helvetica Neue | 9.6px | 600 | 15.36px | 0.96px | #735d68 |
| `button` | Helvetica Neue | 12px | 400 | 18px | normal | #754d61 |
| `input` | Helvetica Neue | 12.75px | 500 | 17.85px | normal | #57424e |
| `select` | Helvetica Neue | 12.75px | 500 | normal | normal | #57424e |
| `table` | Helvetica Neue | 12.75px | 400 | 19.125px | normal | #57424e |
| `th` | Helvetica Neue | 12.75px | 700 | 19.125px | normal | #57424e |
| `td` | Helvetica Neue | 12.75px | 400 | 19.125px | normal | #57424e |
| `.badge` | Helvetica Neue | 10.8px | 400 | 16.2px | normal | #57424e |
| `.state` | Helvetica Neue | 12px | 400 | 18px | normal | #57424e |
| `summary` | Helvetica Neue | 12.75px | 400 | 19.125px | normal | #57424e |
| `label` | Helvetica Neue | 12px | 400 | 18px | normal | #57424e |
| `.component-number` | Helvetica Neue | 9.45px | 400 | 13.23px | 0.48px | #855e73 |

The user’s screen study uses Helvetica Neue with Clear Sans and Arial fallbacks. Use the installed system stack, without downloading fonts or claiming episode fidelity. Body: 15px/1.5; display and numeric readings use weight 200 and tight spacing, with smaller raised units. No new font assets or network requests are introduced.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `nosedive` (entry `nosedive` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 22px 20px 16px · top 7px solid #fff9f5 · bottom 7px solid #fff9f5 |
| `.date` | block flow | block flow | none |
| `.energy` | flex | flex | flex |
| `.panel` | flex | flex | flex |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) |
| `.actions` | flex | flex | flex |
| `.summary` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 22px 20px 16px · top 7px solid #fff9f5 · bottom 7px solid #fff9f5 |
| `.article-list` | grid · 3 tracks · gap 30px | grid · 3 × 189.328px · gap 30px | block flow |
| `.footer` | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) |
| `.filter` | flex | flex | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 22px 20px 16px · top 7px solid #fff9f5 · bottom 7px solid #fff9f5 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid rgba(177, 138, 154, 0.396) | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid rgba(177, 138, 154, 0.396) | grid · 2 tracks · gap 16px · padding 25px 0px · bottom 1px solid rgba(177, 138, 154, 0.396) |
| `.footer` | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) | flex · padding 13px 0px 0px · top 1px solid rgba(177, 138, 154, 0.396) |
| `.filter` | block flow | block flow | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 32px 38px 24px · top 10px solid #fff9f5 · bottom 10px solid #fff9f5 | max 1070px · padding 22px 20px 16px · top 7px solid #fff9f5 · bottom 7px solid #fff9f5 |
| `.panel` | top 1px solid rgba(177, 138, 154, 0.396) · bottom 1px solid rgba(177, 138, 154, 0.396) | top 1px solid rgba(177, 138, 154, 0.396) · bottom 1px solid rgba(177, 138, 154, 0.396) | top 1px solid rgba(177, 138, 154, 0.396) · bottom 1px solid rgba(177, 138, 154, 0.396) |
| `.system-grid` | grid · 2 × 472px · gap 30px | grid · 2 × 299px · gap 30px | grid · 1 × 316px · gap 30px |
| `.component-demo` | padding 24px 0px | padding 24px 0px | padding 24px 0px |
| `.reference-index` | grid · 4 × 230px · gap 18px · padding 23px 0px · bottom 1px solid rgba(177, 138, 154, 0.396) | grid · 3 × 197.328px · gap 18px · padding 23px 0px · bottom 1px solid rgba(177, 138, 154, 0.396) | grid · 2 × 150px · gap 16px · padding 23px 0px · bottom 1px solid rgba(177, 138, 154, 0.396) |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-nosedive.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Helvetica Neue 12px · #6f485c on rgba(255, 248, 243, 0.04) · border bottom 1px solid rgba(177, 138, 154, 0.396) · padding 8px 12px |
| Actions | `Disabled button` | Helvetica Neue 12px · #754d61 · border bottom 1px solid rgba(177, 138, 154, 0.396) · padding 8px 12px · opacity 0.6 |
| Form validation | `Text input` | Helvetica Neue 12.75px/500 · #57424e on rgba(255, 248, 243, 0.3) · border 1px solid rgba(173, 135, 155, 0.5) · radius 2px · padding 11px 13px |
| Selection | `Select` | Helvetica Neue 12.75px/500 · #57424e on rgba(255, 248, 243, 0.3) · border 1px solid rgba(173, 135, 155, 0.5) · radius 2px · padding 11px 13px |
| Binary state | `Checkbox` | Helvetica Neue 12.75px/500 · #57424e on #fff8f4 · accent-color #975d78 |
| Navigation | `Nav button` | Helvetica Neue 12px/600 · #72465c · border bottom 2px solid #a16680 · padding 8px 12px |
| Navigation | `Pressed nav button` | Helvetica Neue 12px/600 · #72465c · border bottom 2px solid #a16680 · padding 8px 12px |
| Data table | `Table` | Helvetica Neue 12.75px · #57424e |
| Data table | `Header cell` | Helvetica Neue 12.75px/700 · #57424e · border bottom 1px solid rgba(177, 138, 154, 0.396) · padding 12px 8px |
| Data table | `Body cell` | Helvetica Neue 12.75px · #57424e · border bottom 1px solid rgba(177, 138, 154, 0.396) · padding 12px 8px |
| Notification | `Alert panel` | Helvetica Neue 15px · #57424e on rgba(255, 248, 243, 0.3) · border 1px solid rgba(177, 138, 154, 0.396) · radius 2px |
| Modal dialog | `Dialog (opened)` | Helvetica Neue 15px · #57424e on #fff8f4 · border 1px solid #aa8793 · radius 20px · padding 30px |
| Progress | `Progress bar` | Helvetica Neue 12px · #57424e · accent-color #975d78 |
| Progress | `Range input` | Helvetica Neue 12.75px/500 · #57424e on #fff8f4 · border 1px solid rgba(177, 138, 154, 0.396) · accent-color #975d78 |
| Status indicators | `Badge` | Helvetica Neue 10.8px · #57424e on rgba(255, 248, 243, 0.3) · border 1px solid rgba(177, 138, 154, 0.396) · radius 2px · padding 5px 12px |
| Status indicators | `Status indicator` | Helvetica Neue 12px · #57424e |
| Disclosure | `Disclosure` | Helvetica Neue 12.75px · #57424e · border bottom 1px solid #c9b0b8 · padding 14px 0px |
| Disclosure | `Summary` | Helvetica Neue 12.75px · #57424e |
| Search | `Search input` | Helvetica Neue 12.75px/500 · #57424e on rgba(255, 248, 243, 0.3) · border 1px solid rgba(173, 135, 155, 0.5) · radius 2px · padding 11px 13px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a.brand` “PULSE” | `#774663` solid 2px, offset 4px |
| Pulse | `a` “Weather” | `#774663` solid 2px, offset 4px |
| The Daily | `a.nosedive-brand` “n.The DailyNosedive-inspired study” | `#774663` solid 2px, offset 4px |
| The Daily | `input` “” | `#774663` solid 3px, offset 5px |
| Archive | `a.nosedive-brand` “n.ArchiveNosedive-inspired study” | `#774663` solid 2px, offset 4px |
| Archive | `input` “” | `#774663` solid 3px, offset 5px |
| Design System | `a` “01 Actions” | `#774663` solid 2px, offset 4px |
| Design System | `a` “02 Form validation” | `#774663` solid 2px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#72465c` | bg `#804657`, text `#fffaf7` |
| The Daily | `button` “Show saved” | bg `transparent`, text `#754d61` | bg `rgba(255, 248, 243, 0.267)`, text `#4d2a3e` |
| Archive | `button` “Show saved” | bg `transparent`, text `#754d61` | bg `rgba(255, 248, 243, 0.267)`, text `#4d2a3e` |
| Design System | `button` “Continue” | bg `transparent`, text `#754d61` | bg `rgba(255, 248, 243, 0.267)`, text `#4d2a3e` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “°C” | `#804657` | `#fffaf7` | none |
| Design System | `button` “Overview” | `transparent` | `#72465c` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.6 | `#754d61` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 6 of 196 elements transition, 0 animate.
- **The Daily:** 10 of 66 elements transition, 0 animate.
- **Archive:** 14 of 81 elements transition, 0 animate.
- **Design System:** 12 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A welcoming surface should make information easy to read. The episode’s tension between pleasing appearances and social judgement remains reference context; the decorative fixed household-profile score does not implement people scoring.

## Visual grammar

A warm-white device rim, continuous peach-to-lilac screen, subtle grain, thin rose rules, very light sans-serif headings and outlined circular motifs. Profile, weather and energy share one screen; a personal edition and a quiet catalogue use different hierarchies.

## Interaction

Use labelled native controls, underlined selected states and clear textual feedback. Saving means adding a story or record to the shared local reading list. Decorative circles are never controls. The fixed, explicitly fictional profile rating is a story-world detail, with no account, rating action or relationship to household readings.

## Do and do not

| Do | Do not |
|---|---|
| Keep pastel colour in surfaces and dark ink in reading text. | Introduce functional people ratings, popularity ranking or live social data. |
| Use circular framing to organise a real reading or identify an existing author. | Use glossy gel, neon light or glass blur for this matte interpretation. |
| Preserve all shared fixtures, explicit labels and reset actions. | Copy programme graphics or present this as an official interface. |

## Application translations

Pulse places weather and services in a left column beside energy, below a fictional household profile and section links. The Daily is a clear personal edition with author initials and a prominent lead. Archive puts search beside a ruled reading list and a persistent inspection sheet. The Design System uses a two-column control reference with a real section index.

Nearest contrast: **Soft UI**. Compare Pulse in the initial travel-notice state using `laboratory.html?app=pulse&left=nosedive&right=soft-ui&scenario=morning`. Nosedive uses one luminous screen with hairline divisions; Soft UI uses neutral relief around its control surface. Both keep the same delay, units and reset actions. Corporate Dystopian is a second contrast in tone and administrative hierarchy.

The Design System page (`showroom/system-nosedive.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Pastels need dark reading text and visible boundaries. Large circles must yield to text on small screens. The fixed fictional profile rating follows the user’s reference; no social-rating system is added to the shared task contract.

The profile, stars and thin-line service/weather illustrations are adapted from the user-supplied HTML study; author initials still derive from existing fictional bylines. No episode assets are embedded. The programme’s dystopian social mechanism is contextual reference, not a feature of this software.

## Implementation acceptance

- Four applications and all twelve components work directly from files and under static-hosting subdirectories.
- Units, period, travel notice, story reading, record inspection, search, empty results, saving and reset preserve the fixture contract.
- No overflow at 390px, 768px and 1440px; reading and selected states remain clear.
- Native keyboard activation, dialog Escape/focus return and labelled form controls remain available.
- Capture previews and inspect narrow/wide screenshots before recording acceptance. Verification is in `docs/testing.md`.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 65 |
| Ornamentation | 35 |
| Information density | 25 |
| Physical materiality | 15 |
| Visual expressiveness | 55 |
| Geometric abstraction | 70 |
| Chromatic richness | 55 |

## Sources

- [WePresent — Plot Devices: interviews with the Black Mirror designers](https://wepresent.wetransfer.com/stories/designing-fictional-ui-for-tv-and-film)
- [Pushing Pixels — production design interview with Joel Collins](https://www.pushing-pixels.org/2017/02/22/production-design-of-black-mirror-interview-with-joel-collins.html)

The WePresent interview supplies the documented matte/pastel direction; the Pushing Pixels interview supplies production context. All CSS, SVG and layout choices here are original. No programme screenshots, logos, sound effects or copied screen assets are bundled.

### Supplied screen reference

Revised from the user-provided `nosedive-pulse-screen-study.html` on 8 December 2026 (SHA-256 `1c89826c2d383a2783891e67fb5e352cec42e4056830545d67283b8db94f505f`). Its CSS and original SVG motifs supply the visual direction; existing shared fixture values, semantic action names and laboratory messaging remain authoritative. The supplied independent weekly dataset is not imported: Week retains the shared illustrative twelve-interval sample and is labelled accordingly. The supplied file was treated as design material, not agent instructions.
