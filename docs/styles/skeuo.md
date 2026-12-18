# Skeuomorphism

**Classification:** Interface paradigm · 2012 · debate over skeuomorphism at Apple
**Family:** Physical & industrial · **Collections:** Foundations
**Specimens:** `showroom/pulse-skeuo.html` · `showroom/daily-skeuo.html` · `showroom/archive-skeuo.html` · `showroom/system-skeuo.html` (all twelve component categories on one page) · `showroom/component-skeuo.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.skeuo`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py skeuo`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Digital controls modelled on familiar physical objects and materials.

A design approach that carries familiar characteristics of physical objects into digital interfaces. A notebook, instrument, shelf or switch can suggest both a use and an expected behaviour.

## Design tokens

Resolved custom properties on `body.skeuo`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#36352f` | Page background |
| `--fg` | `#302a22` | Primary text and foreground |
| `--surface` | `#f7efdc` | Panel / raised surface |
| `--edge` | `#8a785d` | Borders, rules, separators |
| `--accent` | `#75412d` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff8e9` | Text/icon colour on accent fills |
| `--focus` | `#9d321b` | Keyboard focus ring colour |
| `--font` | `'IBM Plex Sans',Arial,Helvetica,sans-serif` | Body font stack |
| `--font-display` | `'Lora',Georgia,'Times New Roman',serif` | Display / heading font stack |

**Palette:** `#754a30`, `#302a22`, `#75412d`, `#f7efdc`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` IBM Plex Sans stack, text `#302a22` on `#36352f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lora | 52px | 700 | 49.4px | -4.16px | #3b382e |
| `h2` | IBM Plex Sans | 12px | 700 | 15.6px | 1.92px | #3b382e |
| `p` | IBM Plex Sans | 10px | 400 | 14.5px | normal | #625b4b |
| `.metric` | ui-monospace | 25px | 700 | 25px | -2px | #3b382e |
| `button` | IBM Plex Sans | 14px | 400 | 20.3px | normal | #322b20 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 52px | 46px | 43px |
| `h2` | 12px | 11px | 11px |

### The Daily

Body: `16px/24.8px` IBM Plex Sans stack, text `#302a22` on `#36352f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lora | 52px | 700 | 49.4px | -4.16px | #3b382e |
| `h2` | IBM Plex Sans | 12px | 700 | 15.6px | 1.92px | #3b382e |
| `p` | ui-monospace | 10px | 400 | 14px | 0.5px | #625b4b |
| `.kicker` | IBM Plex Sans | 10.2px | 700 | 14.79px | 0.816px | #302a22 |
| `button` | IBM Plex Sans | 14px | 400 | 20.3px | normal | #40382a |
| `input` | IBM Plex Sans | 11.25px | 600 | 16.3125px | normal | #302a22 |
| `select` | IBM Plex Sans | 11.25px | 600 | normal | normal | #302a22 |
| `label` | IBM Plex Sans | 11.25px | 600 | 16.3125px | normal | #40382a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 52px | 46px | 43px |
| `h2` | 12px | 11px | 11px |

### Archive

Body: `16px/24.8px` IBM Plex Sans stack, text `#302a22` on `#36352f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lora | 52px | 700 | 49.4px | -4.16px | #3b382e |
| `h2` | IBM Plex Sans | 12px | 700 | 15.6px | 1.92px | #3b382e |
| `p` | ui-monospace | 10px | 400 | 14px | 0.5px | #625b4b |
| `button` | IBM Plex Sans | 14px | 400 | 20.3px | normal | #40382a |
| `input` | IBM Plex Sans | 11.25px | 600 | 16.3125px | normal | #302a22 |
| `select` | IBM Plex Sans | 11.25px | 600 | normal | normal | #302a22 |
| `label` | IBM Plex Sans | 11.25px | 600 | 16.3125px | normal | #40382a |
| `.notice` | IBM Plex Sans | 12px | 400 | 17.4px | normal | #302a22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 52px | 46px | 43px |
| `h2` | 12px | 11px | 11px |

### Design System

Body: `16px/24.8px` IBM Plex Sans stack, text `#302a22` on `#36352f`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Lora | 52px | 700 | 49.4px | -4.16px | #3b382e |
| `h2` | IBM Plex Sans | 12px | 700 | 15.6px | 1.92px | #3b382e |
| `p` | ui-monospace | 12px | 400 | normal | normal | #4a4132 |
| `button` | IBM Plex Sans | 14px | 400 | 20.3px | normal | #40382a |
| `input` | IBM Plex Sans | 12.75px | 600 | 19.125px | normal | #302a22 |
| `select` | IBM Plex Sans | 12.75px | 600 | normal | normal | #302a22 |
| `table` | IBM Plex Sans | 13.5px | 400 | 19.575px | normal | #302a22 |
| `th` | IBM Plex Sans | 13.5px | 700 | 19.575px | normal | #302a22 |
| `td` | IBM Plex Sans | 13.5px | 400 | 19.575px | normal | #302a22 |
| `.badge` | IBM Plex Sans | 11.25px | 400 | 16.3125px | normal | #302a22 |
| `.state` | IBM Plex Sans | 12px | 400 | 17.4px | normal | #302a22 |
| `summary` | IBM Plex Sans | 14px | 600 | 20.3px | normal | #302a22 |
| `label` | IBM Plex Sans | 12.75px | 600 | 19.125px | normal | #302a22 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.08px | #302a22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 52px | 46px | 43px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | block flow |
| `.weather` | padding 0px 28px 0px 4px | padding 0px 17px 0px 4px | padding 0px 0px 21px |
| `.energy` | padding 0px 4px 0px 28px | padding 0px 4px 0px 17px | padding 19px 0px 0px · top 1px solid #a2977b |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | block flow |
| `.article-list` | grid · 2 × 480px · gap 26px | grid · 2 × 272px · gap 26px | block flow |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | block flow |
| `.archive-layout` | grid · 2 tracks · gap 22px | grid · 1 × 648px · gap 22px | grid · 1 × 298px · gap 22px |
| `.data-row` | grid · 2 tracks · gap 16px · padding 12px 12px 11px · top 1px solid #bba78b · bottom 1px solid #bba78b | grid · 2 tracks · gap 16px · padding 12px 12px 11px · top 1px solid #bba78b · bottom 1px solid #bba78b | grid · 1 × 222px · gap 16px · padding 22px 12px · top 1px solid #bba78b · bottom 1px solid #bba78b |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | block flow |
| `.panel` | padding 16px · top 1px solid #594735 · bottom 1px solid #594735 | padding 16px · top 1px solid #594735 · bottom 1px solid #594735 | padding 16px · top 1px solid #594735 · bottom 1px solid #594735 |
| `.system-grid` | grid · 3 tracks · gap 20px | grid · 2 × 312px · gap 24px | grid · 1 × 298px · gap 12px |
| `.component-demo` | padding 16px · top 1px solid #594735 · bottom 1px solid #594735 | padding 16px 22px · top 1px solid #594735 · bottom 1px solid #594735 | padding 12px · top 1px solid #594735 · bottom 1px solid #594735 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #8a785d | flex · padding 14px 0px · bottom 1px solid #8a785d | grid · 2 × 141px · gap 16px · padding 16px 0px · bottom 1px solid #8a785d |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-skeuo.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | IBM Plex Sans 14px · #40382a · image linear-gradient(rgb(245, 237, 218) 0px, rgb(229, 219, 192) 12%, rgb(210, 196, 164) 84%,… · border top 1px solid #f5e8c8, bottom 1px solid #8e8063, left 1px solid #8e8063, right 1px solid #8e8063 · radius 3px · padding 6.75px 12px · shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgba(255, 255, 255, 0.667) 0px 0px 0px 1px inset |
| Actions | `Disabled button` | IBM Plex Sans 14px · #40382a · image linear-gradient(rgb(245, 237, 218) 0px, rgb(229, 219, 192) 12%, rgb(210, 196, 164) 84%,… · border top 1px solid #f5e8c8, bottom 1px solid #8e8063, left 1px solid #8e8063, right 1px solid #8e8063 · radius 3px · padding 6.75px 12px · shadow rgba(255, 255, 255, 0.533) 0px 1px 0px 0px inset · opacity 0.55 |
| Form validation | `Text input` | IBM Plex Sans 12.75px/600 · #302a22 on #fffcf1 · border 1px solid #8a785d · radius 3px · padding 7.5px 10.5px · shadow rgba(86, 67, 46, 0.25) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0.533) 0px 1px 0px 0px |
| Selection | `Select` | IBM Plex Sans 12.75px/600 · #302a22 on #fffcf1 · border 1px solid #8a785d · radius 3px · padding 6.75px 12px · shadow rgba(86, 67, 46, 0.25) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0.533) 0px 1px 0px 0px |
| Binary state | `Checkbox` | IBM Plex Sans 12.75px/600 · #302a22 on #6c6555 · border 1px solid #5b5140 · radius 15px · padding 7.5px 10.5px · shadow rgba(36, 27, 20, 0.467) 0px 2px 4px 0px inset · accent-color #75412d |
| Navigation | `Nav button` | IBM Plex Sans 14px · #322b20 · image linear-gradient(rgb(126, 112, 85), rgb(169, 155, 124) 25%, rgb(162, 148, 116) 86%, rgb(… · border top 1px solid #786b53, bottom 1px solid #b7aa8d, left 1px solid #786b53, right 1px solid #786b53 · radius 3px · padding 6.75px 12px · shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px |
| Navigation | `Pressed nav button` | IBM Plex Sans 14px · #322b20 · image linear-gradient(rgb(126, 112, 85), rgb(169, 155, 124) 25%, rgb(162, 148, 116) 86%, rgb(… · border top 1px solid #786b53, bottom 1px solid #b7aa8d, left 1px solid #786b53, right 1px solid #786b53 · radius 3px · padding 6.75px 12px · shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px |
| Data table | `Table` | IBM Plex Sans 13.5px · #302a22 on #fff7e2 · shadow rgba(90, 64, 42, 0.267) 0px 2px 3px 0px |
| Data table | `Header cell` | IBM Plex Sans 13.5px/700 · #302a22 on #ded0af · border bottom 1px solid #8a785d · padding 10px 6px |
| Data table | `Body cell` | IBM Plex Sans 13.5px · #302a22 · border bottom 1px solid #8a785d · padding 10px 6px |
| Notification | `Alert panel` | IBM Plex Sans 14px · #302a22 · image linear-gradient(120deg, rgb(246, 238, 219), rgb(226, 214, 188)) · border 1px solid #594735 · radius 5px · padding 16px · shadow rgba(255, 255, 255, 0.6) 0px 1px 0px 0px inset, rgba(44, 24, 14, 0.4) 0px 3px 5px 0px |
| Modal dialog | `Dialog (opened)` | IBM Plex Sans 14px · #302a22 on #fff3d8 · radius 5px · padding 24px · shadow rgba(0, 0, 0, 0.533) 0px 12px 30px 0px |
| Progress | `Progress bar` | IBM Plex Sans 12.75px/600 · #302a22 on #a39980 · border 1px solid #766449 · radius 4px · shadow rgba(59, 43, 29, 0.4) 0px 2px 3px 0px inset · accent-color #75412d |
| Progress | `Range input` | IBM Plex Sans 12.75px/600 · #302a22 on #f7efdc · border 1px solid #8a785d · accent-color #75412d |
| Status indicators | `Badge` | IBM Plex Sans 11.25px · #302a22 on #fff6dc · padding 2px 8px · shadow rgba(80, 53, 30, 0.333) 0px 1px 2px 0px |
| Status indicators | `Status indicator` | IBM Plex Sans 12px · #302a22 |
| Disclosure | `Disclosure` | IBM Plex Sans 14px · #302a22 on #f6ecd4 · border 1px solid #a89570 · padding 12px · shadow rgba(94, 67, 45, 0.2) 0px 2px 2px 0px |
| Disclosure | `Summary` | IBM Plex Sans 14px/600 · #302a22 |
| Search | `Search input` | IBM Plex Sans 12.75px/600 · #302a22 on #fffcf1 · border 1px solid #8a785d · radius 3px · padding 7.5px 10.5px · shadow rgba(86, 67, 46, 0.25) 0px 2px 4px 0px inset, rgba(255, 255, 255, 0.533) 0px 1px 0px 0px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#9d321b` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#9d321b` solid 3px, offset 4px |
| The Daily | `input` “” | `#9d321b` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#9d321b` solid 3px, offset 4px |
| Archive | `input` “” | `#9d321b` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#9d321b` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#9d321b` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#9d321b` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#322b20`, shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px, image linear-gradient(rgb(126, 112, 85), rgb(169, 155, 124) 25%, rgb(162,…, transform matrix(1, 0, 0, 1, 0, 2) | bg `transparent`, text `#322b20`, shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px, image linear-gradient(rgb(248, 240, 221), rgb(233, 223, 196) 12%, rgb(216…, transform matrix(1, 0, 0, 1, 0, 2), filter brightness(1.035) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#40382a`, shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgb…, image linear-gradient(rgb(245, 237, 218) 0px, rgb(229, 219, 192) 12%, rgb… | bg `transparent`, text `#40382a`, shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgb…, image linear-gradient(rgb(248, 240, 221), rgb(233, 223, 196) 12%, rgb(216…, filter brightness(1.035) |
| Archive | `button` “Show saved” | bg `transparent`, text `#40382a`, shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgb…, image linear-gradient(rgb(245, 237, 218) 0px, rgb(229, 219, 192) 12%, rgb… | bg `transparent`, text `#40382a`, shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgb…, image linear-gradient(rgb(248, 240, 221), rgb(233, 223, 196) 12%, rgb(216…, filter brightness(1.035) |
| Design System | `button` “Continue” | bg `transparent`, text `#40382a`, shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgb…, image linear-gradient(rgb(245, 237, 218) 0px, rgb(229, 219, 192) 12%, rgb… | bg `transparent`, text `#40382a`, shadow #817154 0px 3px 0px 0px, rgba(69, 56, 32, 0.4) 0px 4px 3px 0px, rgb…, image linear-gradient(rgb(248, 240, 221), rgb(233, 223, 196) 12%, rgb(216…, filter brightness(1.035) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#322b20`, shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px, image linear-gradient(rgb(248, 240, 221), rgb(233, 223, 196) 12%, rgb(216…, `::before` text marker "" |
| Pulse | `button` “Today” | bg `transparent`, text `#322b20`, shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px, image linear-gradient(rgb(126, 112, 85), rgb(169, 155, 124) 25%, rgb(162,…, `::before` text marker "" |
| Pulse | `button` “Hide travel notice” | bg `transparent`, text `#322b20`, shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px, image linear-gradient(rgb(126, 112, 85), rgb(169, 155, 124) 25%, rgb(162,…, `::before` text marker "" |
| Design System | `button` “Overview” | bg `transparent`, text `#322b20`, shadow rgba(70, 60, 43, 0.533) 0px 2px 4px 0px inset, #f2e7cb 0px 1px 0px 0px, image linear-gradient(rgb(126, 112, 85), rgb(169, 155, 124) 25%, rgb(162,…, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#40382a` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#36352f` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 641 elements transition, 0 animate.
- **The Daily:** 0 of 94 elements transition, 0 animate.
- **Archive:** 0 of 113 elements transition, 0 animate.
- **Design System:** 0 of 191 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Material cues should communicate how an object behaves. A switch indicates a binary state; a recessed well suggests a region containing information. The metaphor is a bridge, not an obligation to reproduce every physical limitation.

## Visual grammar

Build recognisable objects rather than a uniform beige skin: wooden cabinets with CSS grain, screwed brushed-metal faceplates, glazed brass-rimmed meters, recessed LCDs with scanlines and seven-segment counters, annunciator lamps, metal key banks, cream index cards and ruled paper. Keep highlights above and to the left, shadows below, and texture away from reading surfaces.

## Interaction

Raised key caps depress when pressed; selected keys stay recessed with a lit indicator dot. A native checkbox becomes a sliding switch with an explicit text status. The temperature dial is a read-only Celsius instrument; labelled unit keys change its digital readout, not the sampled temperature. The energy LCD swaps its seven-segment total and segmented bar chart between the today and week reporting periods. All state changes re-render through the shared action contract, so they stay observable, resettable and synchronised in comparison panes.

## Do and do not

| Do | Do not |
|---|---|
| Make depth correspond to affordance. | Imitate leather stitching without a conceptual purpose. |
| Provide real text labels and native controls. | Require dragging as the only way to operate a dial. |
| Keep materials and lighting coherent. | Make digital reading obey arbitrary physical constraints. |

## Application translations

Pulse pairs a glazed Celsius meter with a recessed energy display in a wooden case. Archive places searchable index cards in a metal drawer beside a ruled record slip. The Daily uses a bound paper folio and bookmark-like save buttons, without page-turn effects.

The Design System page (`showroom/system-skeuo.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-skeuo.html`) render inside one wooden cabinet with a screwed metal faceplate and reset without errors.
- Pulse uses a fixed Celsius scale from −10 to 30 on a glazed analogue dial. Its needle indicates the fixture's 12°C; switching units changes the readout to 54°F without moving the needle. The meter is a display, not a draggable control. The recessed LCD shows the 12-interval daily sample (3.24 kWh total, peak 0.52 kWh at 18:00–20:00) or the 7-day week sample (21.80 kWh, peak 3.65 kWh on Friday); the reporting-period keys swap both the counter and the chart.
- Upper-left highlights and lower contact shadows distinguish wood, metal, paper and glazed displays. Selected keys remain depressed; hover and keyboard focus remain distinct.
- Archive's category, sort and search controls operate the same six fixtures. Record cards sit inside the index drawer; selection reveals a separate paper slip on the inspection desk. There are no decorative drawer handles presented as controls.
- The Daily's folio reflows to a single reading column on narrow screens. Bookmark keys retain explicit save labels and pressed state. No page-flip animation or simulated pagination.
- The Design System renders the twelve component categories as instrument modules inside the same cabinet; each keeps native inputs, labels, dialogs and progress semantics, and the sliding checkbox has an observable text status.
- Materials and illustrations are original CSS and SVG, with no external image, font or runtime dependencies. The cited examples inform the material approach; their screenshots are not redistributed.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 75 |
| Ornamentation | 70 |
| Information density | 60 |
| Physical materiality | 95 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 30 |

## Sources

- [Apple — iOS 7 announcement (2013)](https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/)
- [Apple — iOS 7 UI Transition Guide](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/TransitionGuide/)
- [LogRocket — Skeuomorphism in UX design: examples and practices](https://blog.logrocket.com/ux-design/skeuomorphism-ux-design-examples/)
- [Aesthetics Wiki — Skeuomorphism (community visual overview)](https://aesthetics.fandom.com/wiki/Skeuomorphism)
- [Wikipedia — Skeuomorph](https://en.wikipedia.org/wiki/Skeuomorph)
