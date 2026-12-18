# Clinical Futurism

**Classification:** Speculative interpretation · 2013 · Oblivion light table
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-clinical-futurism.html` · `showroom/daily-clinical-futurism.html` · `showroom/archive-clinical-futurism.html` · `showroom/system-clinical-futurism.html` (all twelve component categories on one page) · `showroom/component-clinical-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.clinical-futurism`; canonical composition profile `laboratory` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py clinical-futurism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Sparse scientific displays, precise alignment and restrained status indicators.

A contemporary software interpretation of a light-table terminal: a pale instrument desk around a dark cyan screen, circular humidity scale, coordinate rules and coral travel advisory.

## Design tokens

Resolved custom properties on `body.clinical-futurism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `clinical-futurism.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#c9d7dd` | Page background |
| `--fg` | `#172a31` | Primary text and foreground |
| `--surface` | `#e8eeed` | Panel / raised surface |
| `--edge` | `#31505b` | Borders, rules, separators |
| `--accent` | `#83d6ea` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#102b34` | Text/icon colour on accent fills |
| `--focus` | `#ffffff` | Keyboard focus ring colour |
| `--font` | `"Avenir Next","Segoe UI",Arial,sans-serif` | Body font stack |
| `--font-display` | `"Avenir Next","Segoe UI",Arial,sans-serif` | Display / heading font stack |
| `--font-mono` | `"SFMono-Regular",Consolas,"Liberation Mono",monospace` | Monospace stack |
| `--blue` | `#4da6c0` | Style-specific token |
| `--bright` | `#d9f4f8` | Style-specific token |
| `--cyan` | `#83d6ea` | Style-specific token |
| `--dim` | `#8ba9b2` | Style-specific token |
| `--ink` | `#172a31` | Style-specific token |
| `--line` | `#31505b` | Style-specific token |
| `--mono` | `"SFMono-Regular",Consolas,"Liberation Mono",monospace` | Style-specific token |
| `--paper` | `#e8eeed` | Style-specific token |
| `--red` | `#ff917d` | Style-specific token |
| `--sans` | `"Avenir Next","Segoe UI",Arial,sans-serif` | Style-specific token |
| `--screen` | `#071419` | Style-specific token |

**Palette:** `#e8eeed`, `#071419`, `#83d6ea`, `#ff917d`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `14px/20.3px` Avenir Next stack, text `#172a31` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 30px | 650 | 30px | 6px | #172a31 |
| `h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `h3` | SFMono-Regular | 12px | 600 | 16.8px | 0.9px | #d9f4f8 |
| `p` | SFMono-Regular | 10px | 400 | 14px | normal | #83d6ea |
| `.index` | SFMono-Regular | 10px | 400 | normal | normal | #8ba9b2 |
| `.sectionhead h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `button` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #102b34 |
| `table` | SFMono-Regular | 11px | 400 | normal | normal | #d9f4f8 |
| `th` | SFMono-Regular | 11px | 700 | normal | normal | #d9f4f8 |
| `td` | SFMono-Regular | 11px | 400 | normal | normal | #d9f4f8 |
| `summary` | SFMono-Regular | 10px | 400 | normal | 0.8px | #a8e1ed |
| `.peak` | SFMono-Regular | 10px | 400 | 14.5px | 0.25px | #ffb19b |
| `.reset` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `.notice-toggle` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #ffd2c5 |
| `.edition` | SFMono-Regular | 10px | 600 | 14px | 1.5px | #29434c |
| `.date strong` | SFMono-Regular | 12px | 600 | 20.4px | 1.68px | #172a31 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 30px | 23px |
| `.edition` | 10px | 10px | 9px |
| `.date strong` | 12px | 12px | 9px |

### The Daily

Body: `14px/20.3px` Avenir Next stack, text `#172a31` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 30px | 650 | 30px | 3.6px | #172a31 |
| `h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `p` | SFMono-Regular | 10px | 400 | 15px | 1px | #8ba9b2 |
| `.index` | SFMono-Regular | 10px | 400 | normal | normal | #8ba9b2 |
| `.sectionhead h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `button` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `input` | SFMono-Regular | 12px | 400 | normal | normal | #d9f4f8 |
| `select` | SFMono-Regular | 12px | 400 | normal | normal | #d9f4f8 |
| `label` | SFMono-Regular | 11px | 400 | 17.6px | 0.22px | #a6d8e6 |
| `.reset` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `.edition` | SFMono-Regular | 10px | 600 | 14px | 1.5px | #29434c |
| `.date strong` | SFMono-Regular | 12px | 600 | 20.4px | 1.68px | #172a31 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 20px | 20px |
| `.edition` | 10px | 10px | 9px |
| `.date strong` | 12px | 12px | 9px |

### Archive

Body: `14px/20.3px` Avenir Next stack, text `#172a31` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 30px | 650 | 30px | 3.6px | #172a31 |
| `h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `p` | SFMono-Regular | 10px | 400 | 15px | 0.7px | #8ba9b2 |
| `.kicker` | SFMono-Regular | 10px | 400 | 15px | 0.7px | #8ba9b2 |
| `.index` | SFMono-Regular | 10px | 400 | normal | normal | #8ba9b2 |
| `.sectionhead h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `button` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `input` | SFMono-Regular | 12px | 400 | normal | normal | #d9f4f8 |
| `select` | SFMono-Regular | 12px | 400 | normal | normal | #d9f4f8 |
| `label` | SFMono-Regular | 11px | 400 | 17.6px | 0.22px | #a6d8e6 |
| `.notice` | Avenir Next | 12px | 400 | 17.4px | normal | #b4d7e0 |
| `.reset` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `.edition` | SFMono-Regular | 10px | 600 | 14px | 1.5px | #29434c |
| `.date strong` | SFMono-Regular | 12px | 600 | 20.4px | 1.68px | #172a31 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 20px | 20px |
| `.edition` | 10px | 10px | 9px |
| `.date strong` | 12px | 12px | 9px |

### Design System

Body: `14px/20.3px` Avenir Next stack, text `#172a31` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 30px | 650 | 30px | 3.6px | #172a31 |
| `h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `p` | SFMono-Regular | 11px | 400 | 16.5px | normal | #a6d8e6 |
| `.index` | SFMono-Regular | 10px | 400 | normal | normal | #8ba9b2 |
| `.sectionhead h2` | SFMono-Regular | 12px | 600 | 16.8px | 1.02px | #b1e6f0 |
| `button` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `input` | SFMono-Regular | 12px | 400 | normal | normal | #d9f4f8 |
| `select` | SFMono-Regular | 12px | 400 | normal | normal | #d9f4f8 |
| `table` | SFMono-Regular | 11px | 400 | normal | normal | #d9f4f8 |
| `th` | SFMono-Regular | 11px | 700 | normal | normal | #d9f4f8 |
| `td` | SFMono-Regular | 11px | 400 | normal | normal | #d9f4f8 |
| `.badge` | SFMono-Regular | 10px | 400 | normal | normal | #a6d8e6 |
| `.state` | SFMono-Regular | 10px | 400 | normal | normal | #a6d8e6 |
| `summary` | SFMono-Regular | 12px | 400 | normal | normal | #a6d8e6 |
| `label` | SFMono-Regular | 11px | 400 | 17.6px | 0.22px | #a6d8e6 |
| `.reset` | SFMono-Regular | 11px | 600 | 13.75px | 0.66px | #a6d8e6 |
| `.edition` | SFMono-Regular | 10px | 600 | 14px | 1.5px | #29434c |
| `.date strong` | SFMono-Regular | 12px | 600 | 20.4px | 1.68px | #172a31 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 30px | 20px | 20px |
| `.edition` | 10px | 10px | 9px |
| `.date strong` | 12px | 12px | 9px |

The supplied system stacks use Avenir Next, Segoe UI and Arial for readings/body; SFMono-Regular, Consolas and Liberation Mono for labels/registers. Installed fonts determine rendering. No specimen font preloads or external font requests are needed. Large lightweight measures contrast with compact monospaced annotations.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `laboratory` (entry `clinical-futurism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | flex |
| `.date` | block flow | block flow | block flow |
| `.weather` | padding 16px 16px 14px 0px | padding 16px 16px 14px 0px | padding 14px 0px · bottom 1px solid #36535b |
| `.energy` | padding 16px 16px 14px | padding 16px 0px 14px 16px | padding 14px 0px · bottom 1px solid #36535b |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | flex |
| `.date` | block flow | block flow | block flow |
| `.filter` | flex | flex | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | flex |
| `.date` | block flow | block flow | block flow |
| `.data-row` | flex · padding 17px 0px · bottom 1px solid #31505b | flex · padding 17px 0px · bottom 1px solid #31505b | flex · padding 17px 0px · bottom 1px solid #31505b |
| `.filter` | block flow | block flow | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.identity` | flex | flex | flex |
| `.date` | block flow | block flow | block flow |
| `.panel` | padding 12px · top 1px solid #456a77 · bottom 1px solid #456a77 | padding 12px · top 1px solid #456a77 · bottom 1px solid #456a77 | padding 12px · top 1px solid #456a77 · bottom 1px solid #456a77 |
| `.component-demo` | block flow | block flow | block flow |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-clinical-futurism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | SFMono-Regular 11px/600 · #a6d8e6 on #0d222a · border 1px solid #456a77 · padding 8px 12px |
| Actions | `Disabled button` | SFMono-Regular 11px/600 · #a6d8e6 on #0d222a · border 1px solid #456a77 · padding 8px 12px · opacity 0.45 |
| Form validation | `Text input` | SFMono-Regular 12px · #d9f4f8 on #0d222a · border 1px solid #456a77 · padding 8px |
| Selection | `Select` | SFMono-Regular 12px · #d9f4f8 on #0d222a · border 1px solid #456a77 · padding 8px |
| Binary state | `Checkbox` | SFMono-Regular 11px · #d9f4f8 on #0d222a · accent-color #83d6ea |
| Navigation | `Nav button` | SFMono-Regular 11px/600 · #102b34 on #a6e6f0 · border 1px solid #a6e6f0 · padding 8px 12px |
| Navigation | `Pressed nav button` | SFMono-Regular 11px/600 · #102b34 on #a6e6f0 · border 1px solid #a6e6f0 · padding 8px 12px |
| Data table | `Table` | SFMono-Regular 11px · #d9f4f8 |
| Data table | `Header cell` | SFMono-Regular 11px/700 · #d9f4f8 · border bottom 1px solid #243b44 · padding 6px 4px |
| Data table | `Body cell` | SFMono-Regular 11px · #d9f4f8 · border bottom 1px solid #243b44 · padding 6px 4px |
| Notification | `Alert panel` | Avenir Next 14px · #ffd2c5 on #221c1e · border top 1px solid #456a77, bottom 1px solid #456a77, left 3px solid #ff917d, right 1px solid #456a77 · padding 12px |
| Modal dialog | `Dialog (opened)` | Avenir Next 14px · #d9f4f8 on #071419 · border 1px solid #83d6ea · padding 24px · shadow rgba(0, 0, 0, 0.533) 0px 12px 40px 0px |
| Progress | `Progress bar` | SFMono-Regular 11px · #a6d8e6 · accent-color #83d6ea |
| Progress | `Range input` | SFMono-Regular 11px · #d9f4f8 on #0d222a · border 1px solid #456a77 · accent-color #83d6ea |
| Status indicators | `Badge` | SFMono-Regular 10px · #a6d8e6 on #0d222a · border 1px solid #456a77 · padding 4px 8px |
| Status indicators | `Status indicator` | SFMono-Regular 10px · #a6d8e6 · padding 6px 0px |
| Disclosure | `Disclosure` | Avenir Next 14px · #d9f4f8 · border bottom 1px solid #31505b · padding 12px 0px |
| Disclosure | `Summary` | SFMono-Regular 12px · #a6d8e6 · padding 12px 0px |
| Search | `Search input` | SFMono-Regular 12px · #d9f4f8 on #0d222a · border 1px solid #456a77 · padding 8px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#102b34` none 0px, offset 3px |
| Pulse | `button` “°F” | `#a6d8e6` none 0px, offset 3px |
| The Daily | `input` “” | `#ffffff` solid 2px, offset 3px |
| The Daily | `select` “AllDesignCultureTechnology” | `#ffffff` solid 2px, offset 3px |
| Archive | `input` “” | `#ffffff` solid 2px, offset 3px |
| Archive | `select` “AllDesignTechnologyCulture” | `#ffffff` solid 2px, offset 3px |
| Design System | `a` “01Actions” | `#ffffff` solid 2px, offset 3px |
| Design System | `a` “02Form validation” | `#ffffff` solid 2px, offset 3px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#a6e6f0`, text `#102b34` | bg `#a6e6f0`, text `#102b34`, filter brightness(1.17) |
| The Daily | `button` “Show saved” | bg `#0d222a`, text `#a6d8e6` | bg `#0d222a`, text `#a6d8e6`, filter brightness(1.17) |
| Archive | `button` “Show saved” | bg `#0d222a`, text `#a6d8e6` | bg `#0d222a`, text `#a6d8e6`, filter brightness(1.17) |
| Design System | `button` “Continue” | bg `#0d222a`, text `#a6d8e6` | bg `#0d222a`, text `#a6d8e6`, filter brightness(1.17) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#a6e6f0`, text `#102b34`, `::before` text marker "" |
| Pulse | `button` “Today” | bg `#a6e6f0`, text `#102b34`, `::before` text marker "" |
| Design System | `button` “Overview” | bg `#a6e6f0`, text `#102b34`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.45 | `#a6d8e6` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 6 of 454 elements transition, 0 animate.
- **The Daily:** 1 of 88 elements transition, 0 animate.
- **Archive:** 1 of 114 elements transition, 0 animate.
- **Design System:** 1 of 199 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Precision is the visual atmosphere. State the sample's units and avoid invented diagnostic conclusions.

## Visual grammar

A pale layered chassis encloses a dark dotted display. Fine cyan rules separate instruments, sample registers and diagnostic symbols; coral marks the peak and delayed rail service.

## Interaction

State the sample's units and avoid invented diagnostic conclusions. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Show units and fixture limits beside each reading. | Imply that the display provides medical or diagnostic information. |
| State the sample's units and avoid invented diagnostic conclusions. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse places atmosphere, consumption and service diagnostics in three instrument regions. Archive separates query controls, the collection register and record inspection. The Daily pairs a lead reading field with secondary dispatches. Design System places a numbered index beside twelve working control studies.

The Design System page (`showroom/system-clinical-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Sparse data still requires context; empty space is not evidence of accuracy.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-clinical-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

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

- [GMUNK — Oblivion GFX / Light Table UI](https://gmunk.com/Oblivion-GFX)
- [Territory Studio — The Martian](https://territorystudio.com/project/the-martian/)
- [Production Designers Collective — Connecting the Dots: 2001: A Space Odyssey](https://www.productiondesignerscollective.org/Connecting-The-Dots-2001-A-Space-Odyssey/)

- [Wikipedia — Scientific visualization (reference context)](https://en.wikipedia.org/wiki/Scientific_visualization)

Supplied inline SVG/CSS provenance is recorded in `assets/clinical-futurism/provenance.json`. References supply context; no external fonts or historical screen assets are required.
