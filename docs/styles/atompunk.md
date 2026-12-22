# Atompunk

**Classification:** Speculative interpretation · 1951 · Festival of Britain crystal patterns
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-atompunk.html` · `showroom/daily-atompunk.html` · `showroom/archive-atompunk.html` · `showroom/system-atompunk.html` (all twelve component categories on one page) · `showroom/component-atompunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.atompunk`; canonical composition profile `orbital` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py atompunk`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A household console for 1957 with two scales on a single dial.

Cover the figures on a clock and you can still tell the time. Try it on the thermometer in Pulse. The needle points a little to the right of noon. Would you go out in a coat?

## Design tokens

Resolved custom properties on `body.atompunk`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse

Stylesheet order: `fonts.css` → `inline`.

| Token | Value | Role |
|---|---|---|
| `--amber` | `#f3be65` | Style-specific token |
| `--chrome` | `linear-gradient(180deg,#f8f6e8 0%,#a7ada9 8%,#f8f8ee 19%,#d1d1c5 36%,#777f7b 48%,#e0e0d5 51%,#afb2a9 67%,#f8f3df 88%,#81877d 100%)` | Style-specific token |
| `--coral` | `#b84631` | Style-specific token |
| `--cream` | `#f1e5c7` | Style-specific token |
| `--enamel` | `#397f7d` | Style-specific token |
| `--ink` | `#233d3a` | Style-specific token |
| `--muted` | `#52645b` | Style-specific token |
| `--noise` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23808080' filter='url(%23n)' d='M0 0h180v180H0z'/%3E%3C/svg%3E")` | Style-specific token |

### The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `atompunk.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#153a38` | Page background |
| `--fg` | `#233d3a` | Primary text and foreground |
| `--surface` | `#eee2be` | Panel / raised surface |
| `--edge` | `#8a9680` | Borders, rules, separators |
| `--accent` | `#a13c28` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff4d4` | Text/icon colour on accent fills |
| `--focus` | `#183f83` | Keyboard focus ring colour |
| `--font` | `'Arial Narrow','Helvetica Neue',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Arial Narrow','Helvetica Neue',Arial,sans-serif` | Display / heading font stack |
| `--font-mono` | `ui-monospace,Menlo,Consolas,monospace` | Monospace stack |
| `--amber` | `#f3be65` | Style-specific token |
| `--chrome` | `linear-gradient(180deg,#f8f6e8 0%,#a7ada9 8%,#f8f8ee 19%,#d1d1c5 36%,#777f7b 48%,#e0e0d5 51%,#afb2a9 67%,#f8f3df 88%,#81877d 100%)` | Style-specific token |
| `--coral` | `#b84631` | Style-specific token |
| `--cream` | `#f1e5c7` | Style-specific token |
| `--enamel` | `#397f7d` | Style-specific token |
| `--ink` | `#233d3a` | Style-specific token |
| `--muted` | `#52645b` | Style-specific token |
| `--noise` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23808080' filter='url(%23n)' d='M0 0h180v180H0z'/%3E%3C/svg%3E")` | Style-specific token |

**Palette:** `#153a38`, `#f1e5c7`, `#397f7d`, `#b84631`, `#f3be65`, `#233d3a`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/normal` Arial Narrow stack, text `#233d3a` on `#153a38`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial Black | 76px | 900 | 60.8px | -6.08px | #fff4d9 |
| `h2` | Arial Narrow | 12px | 900 | normal | 1.32px | #233d3a |
| `p` | Arial Narrow | 25px | 800 | 27px | -0.625px | #fff4d4 |
| `.brand` | Arial Narrow | 16px | 400 | normal | normal | #fff4d9 |
| `button` | Arial Narrow | 12px | 900 | normal | 0.6px | #fff3d1 |
| `.notice` | Arial Narrow | 16px | 400 | normal | normal | #fff4d4 |
| `.peak` | Arial Narrow | 16px | 400 | normal | normal | #233d3a |
| `.reset` | Arial Narrow | 10px | 900 | normal | 0.5px | #233d3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 76px | 46.848px | 44px |
| `h2` | 12px | 10px | 11px |
| `p` | 25px | 16.128px | 21px |

### The Daily

Body: `15px/22.5px` Arial Narrow stack, text `#233d3a` on `#153a38`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial Black | 65px | 900 | 65px | -5.2px | #fff4d9 |
| `h2` | Arial Narrow | 11px | 700 | 12.1px | 1.1px | #233d3a |
| `p` | Arial Narrow | 10.2px | 700 | 15.3px | 0.816px | #40584c |
| `.brand` | Arial Narrow | 23.25px | 700 | 34.875px | -1.395px | #fff4d9 |
| `.kicker` | Arial Narrow | 10.2px | 700 | 15.3px | 0.816px | #40584c |
| `button` | Arial Narrow | 15px | 700 | 22.5px | normal | #233d3a |
| `input` | Arial Narrow | 11px | 700 | 16.5px | normal | #233d3a |
| `select` | Arial Narrow | 11px | 700 | normal | normal | #233d3a |
| `label` | Arial Narrow | 11px | 700 | 16.5px | 0.66px | #233d3a |
| `.footer` | Arial Narrow | 11px | 400 | 16.5px | normal | #40584c |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 65px | 38.4px | 36px |

### Archive

Body: `15px/22.5px` Arial Narrow stack, text `#233d3a` on `#153a38`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial Black | 65px | 900 | 65px | -5.2px | #fff4d9 |
| `h2` | Arial Narrow | 11px | 700 | 12.1px | 1.1px | #233d3a |
| `p` | Arial Narrow | 10.2px | 700 | 15.3px | 0.816px | #40584c |
| `.brand` | Arial Narrow | 23.25px | 700 | 34.875px | -1.395px | #fff4d9 |
| `.kicker` | Arial Narrow | 10.2px | 700 | 15.3px | 0.816px | #40584c |
| `button` | Arial Narrow | 15px | 700 | 22.5px | normal | #233d3a |
| `input` | Arial Narrow | 11px | 700 | 16.5px | normal | #233d3a |
| `select` | Arial Narrow | 11px | 700 | normal | normal | #233d3a |
| `label` | Arial Narrow | 11px | 700 | 16.5px | 0.66px | #233d3a |
| `.footer` | Arial Narrow | 11px | 400 | 16.5px | normal | #40584c |
| `.notice` | Arial Narrow | 14px | 400 | 21px | normal | #233d3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 65px | 38.4px | 36px |

### Design System

Body: `15px/22.5px` Arial Narrow stack, text `#233d3a` on `#153a38`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Arial Black | 65px | 900 | 65px | -5.2px | #fff4d9 |
| `h2` | Arial Narrow | 11px | 700 | 12.1px | 1.1px | #233d3a |
| `p` | Arial Narrow | 12px | 400 | 18px | normal | #233d3a |
| `.brand` | Arial Narrow | 23.25px | 700 | 34.875px | -1.395px | #fff4d9 |
| `button` | Arial Narrow | 15px | 700 | 22.5px | normal | #233d3a |
| `input` | Arial Narrow | 15px | 400 | 22.5px | normal | #233d3a |
| `select` | Arial Narrow | 15px | 400 | normal | normal | #233d3a |
| `table` | Arial Narrow | 15px | 400 | 22.5px | normal | #233d3a |
| `th` | Arial Narrow | 15px | 700 | 22.5px | normal | #233d3a |
| `td` | Arial Narrow | 15px | 400 | 22.5px | normal | #233d3a |
| `.badge` | Arial Narrow | 15px | 400 | 22.5px | normal | #fff4d4 |
| `.state` | Arial Narrow | 11.7px | 400 | 17.55px | normal | #233d3a |
| `summary` | Arial Narrow | 15px | 400 | 22.5px | normal | #233d3a |
| `label` | Arial Narrow | 15px | 400 | 22.5px | normal | #233d3a |
| `.component-number` | Arial Narrow | 11px | 700 | 12.1px | 1.1px | #233d3a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 65px | 38.4px | 36px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `orbital` (entry `atompunk` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

Probe root: `main.console` — this page does not use `#app`; every probe for this application is scoped to that root.

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | inline | inline | inline |
| `.date` | block flow | block flow | block flow |
| `.lower` | grid · 2 tracks · gap 17px | grid · 2 tracks · gap 11px | grid · 1 × 308px · gap 12px |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | none · padding 12px 0px · top 6px solid #274735 · bottom 2px solid #274735 | none · padding 12px 0px · top 6px solid #274735 · bottom 2px solid #274735 | none · padding 12px 0px · top 6px solid #274735 · bottom 2px solid #274735 |
| `.date` | block flow | block flow | block flow |
| `.article-list` | grid · 2 tracks · gap 24px | grid · 2 tracks · gap 24px | grid · 1 × 280px · gap 24px |
| `.footer` | flex · padding 16px 0px 0px · top 1px solid #aaa88e | flex · padding 16px 0px 0px · top 1px solid #aaa88e | flex · padding 16px 0px 0px · top 1px solid #aaa88e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | none · padding 12px 0px · top 6px solid #274735 · bottom 2px solid #274735 | none · padding 12px 0px · top 6px solid #274735 · bottom 2px solid #274735 | none · padding 12px 0px · top 6px solid #274735 · bottom 2px solid #274735 |
| `.date` | block flow | block flow | block flow |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #9a9e85 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #9a9e85 | grid · 1 × 282px · gap 16px · padding 16px 0px · bottom 1px solid #9a9e85 |
| `.footer` | flex · padding 16px 0px 0px · top 1px solid #aaa88e | flex · padding 16px 0px 0px · top 1px solid #aaa88e | flex · padding 16px 0px 0px · top 1px solid #aaa88e |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | block flow | block flow | block flow |
| `.panel` | padding 15px · top 1px solid #8a9680 · bottom 1px solid #8a9680 | padding 15px · top 1px solid #8a9680 · bottom 1px solid #8a9680 | padding 15px · top 1px solid #8a9680 · bottom 1px solid #8a9680 |
| `.system-grid` | grid · 3 tracks · gap 18px | grid · 2 × 320px · gap 18px | grid · 1 × 308px · gap 18px |
| `.component-demo` | padding 18px · top 1px solid #829284 · bottom 1px solid #829284 | padding 18px · top 1px solid #829284 · bottom 1px solid #829284 | padding 12px · top 1px solid #829284 · bottom 1px solid #829284 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-atompunk.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Arial Narrow 15px/700 · #233d3a · image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196, 179, 140)) · border 1px solid #6f7868 · radius 6px · padding 8px 13px · shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69, 60, 0.267) 0px 4px 4px 0px |
| Actions | `Disabled button` | Arial Narrow 15px/700 · #233d3a · image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196, 179, 140)) · border 1px solid #6f7868 · radius 6px · padding 8px 13px · opacity 0.55 |
| Form validation | `Text input` | Arial Narrow 15px · #233d3a on #faf0d3 · border 2px solid #657a6c · radius 4px · padding 7.5px 10.5px · shadow rgba(61, 81, 67, 0.17) 0px 2px 4px 0px inset |
| Selection | `Select` | Arial Narrow 15px · #233d3a on #faf0d3 · border 2px solid #657a6c · radius 4px · padding 7.5px 10.5px · shadow rgba(61, 81, 67, 0.17) 0px 2px 4px 0px inset |
| Binary state | `Checkbox` | Arial Narrow 15px · #233d3a on #faf0d3 · accent-color #a13c28 |
| Navigation | `Nav button` | Arial Narrow 15px/700 · #fff4d4 · image linear-gradient(rgb(187, 88, 59), rgb(148, 55, 36)) · border 1px solid #a13c28 · radius 6px · padding 8px 13px · shadow rgba(94, 41, 30, 0.533) 0px 2px 4px 0px inset, #704333 0px 1px 0px 0px |
| Navigation | `Pressed nav button` | Arial Narrow 15px/700 · #fff4d4 · image linear-gradient(rgb(187, 88, 59), rgb(148, 55, 36)) · border 1px solid #a13c28 · radius 6px · padding 8px 13px · shadow rgba(94, 41, 30, 0.533) 0px 2px 4px 0px inset, #704333 0px 1px 0px 0px |
| Data table | `Table` | Arial Narrow 15px · #233d3a |
| Data table | `Header cell` | Arial Narrow 15px/700 · #233d3a · border bottom 1px solid #8a9680 · padding 7.5px |
| Data table | `Body cell` | Arial Narrow 15px · #233d3a · border bottom 1px solid #8a9680 · padding 7.5px |
| Notification | `Alert panel` | Arial Narrow 15px · #233d3a · border 1px solid #8a9680 · padding 15px |
| Modal dialog | `Dialog (opened)` | Arial Narrow 15px · #233d3a on #f1e5c7 · border 7px double #657a6c · radius 10px · padding 28px |
| Progress | `Progress bar` | Arial Narrow 15px · #233d3a · accent-color #a13c28 |
| Progress | `Range input` | Arial Narrow 15px · #233d3a on #faf0d3 · border 2px solid #657a6c · radius 4px · shadow rgba(61, 81, 67, 0.17) 0px 2px 4px 0px inset · accent-color #a13c28 |
| Status indicators | `Badge` | Arial Narrow 15px · #fff4d4 on #233d3a · border 1px solid #233d3a · padding 4.5px 9px |
| Status indicators | `Status indicator` | Arial Narrow 11.7px · #233d3a |
| Disclosure | `Disclosure` | Arial Narrow 15px · #233d3a · border bottom 1px solid #8a9680 · padding 12px 0px |
| Disclosure | `Summary` | Arial Narrow 15px · #233d3a |
| Search | `Search input` | Arial Narrow 15px · #233d3a on #faf0d3 · border 2px solid #657a6c · radius 4px · padding 7.5px 10.5px · shadow rgba(61, 81, 67, 0.17) 0px 2px 4px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.key` “°C” | `#183f83` solid 3px, offset 5px |
| Pulse | `button.key` “°F” | `#183f83` solid 3px, offset 5px |
| The Daily | `input` “” | `#183f83` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#183f83` solid 3px, offset 4px |
| Archive | `input` “” | `#183f83` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#183f83` solid 3px, offset 4px |
| Design System | `button` “Continue” | `#183f83` solid 3px, offset 4px |
| Design System | `input` “” | `#183f83` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.key` “°C” | bg `transparent`, text `#fff3d1`, shadow rgba(94, 41, 30, 0.533) 0px 2px 4px 0px inset, #704333 0px 1px 0px 0px, image linear-gradient(rgb(214, 122, 86), rgb(182, 76, 51) 57%, rgb(149, 5…, transform matrix(1, 0, 0, 1, 0, 2) | bg `transparent`, text `#fff3d1`, shadow rgba(94, 41, 30, 0.533) 0px 2px 4px 0px inset, #704333 0px 1px 0px 0px, image linear-gradient(rgb(214, 122, 86), rgb(182, 76, 51) 57%, rgb(149, 5…, transform matrix(1, 0, 0, 1, 0, 2), filter brightness(1.045) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#233d3a`, shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69…, image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196… | bg `transparent`, text `#233d3a`, shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69…, image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196…, filter brightness(1.05) |
| Archive | `button` “Show saved” | bg `transparent`, text `#233d3a`, shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69…, image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196… | bg `transparent`, text `#233d3a`, shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69…, image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196…, filter brightness(1.05) |
| Design System | `button` “Continue” | bg `transparent`, text `#233d3a`, shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69…, image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196… | bg `transparent`, text `#233d3a`, shadow #fffcea 0px 1px 1px 0px inset, #807d69 0px 3px 0px 0px, rgba(48, 69…, image linear-gradient(rgb(255, 243, 213), rgb(232, 217, 178) 53%, rgb(196…, filter brightness(1.05) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.key` “°C” | bg `transparent`, text `#fff3d1`, shadow rgba(94, 41, 30, 0.533) 0px 2px 4px 0px inset, #704333 0px 1px 0px 0px, image linear-gradient(rgb(214, 122, 86), rgb(182, 76, 51) 57%, rgb(149, 5…, marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#fff4d4`, shadow rgba(94, 41, 30, 0.533) 0px 2px 4px 0px inset, #704333 0px 1px 0px 0px, image linear-gradient(rgb(187, 88, 59), rgb(148, 55, 36)), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#233d3a` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `#153a38` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 18 of 234 elements transition, 0 animate.
- **The Daily:** 0 of 78 elements transition, 0 animate.
- **Archive:** 0 of 102 elements transition, 0 animate.
- **Design System:** 0 of 151 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The atom identifies the appliance range. A tick on the thermometer represents an interval the reader can count.

## Visual grammar

Frame a cream scale in teal enamel and chrome. Set the exact temperature below the needle and the consumption figure on a dark drum counter.

## Interaction

The unit keys relabel five major ticks and the reading beneath the hub. Keep 32°F in the same position as 0°C.

## Do and do not

| Do | Do not |
|---|---|
| Keep the needle fixed when converting the reading. | Animate a rise in temperature when the unit changes. |
| Print the exact temperature beneath the hub. | Expect readers to estimate tenths from the dial. |
| Keep a record’s letter beside its title. | Renumber a catalogue record when the list is sorted. |

## Application translations

- **Pulse** — Switch to Fahrenheit to see the scale change around a stationary needle.
- **The Daily** — The receiver numbers stories in the order they appear in the filtered edition.
- **Archive** — Pick a title to see its letter repeated in the record inspector.
- **Design System** — The S-57 case holds twelve groups of controls.

The Design System page (`showroom/system-atompunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

One gap on the Fahrenheit dial stands for 1.8 degrees. The supplied console also has its own seven-day electricity series. Use the temperature for comparisons with other instruments.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-atompunk.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 55 |
| Information density | 45 |
| Physical materiality | 95 |
| Visual expressiveness | 75 |
| Geometric abstraction | 85 |
| Chromatic richness | 50 |

## Sources

- [Cooper Hewitt, Smithsonian Design Museum — New Designs for the Atomic Age, 2019](https://www.cooperhewitt.org/2019/03/05/new-designs-for-the-atomic-age/)
- [Science Museum Group — Robert Sevant, Insulin 8.25 wallpaper, 1951](https://collection.sciencemuseumgroup.org.uk/objects/co8084443/festival-pattern-group-wallpaper-1951)
- [The Henry Ford — Pretzel wall clock, Howard Miller Clock Company, design attributed to George Nelson](https://www.thehenryford.org/collections/explore/artifact/257021)
- [National Institute of Standards and Technology — SI Units, Temperature](https://www.nist.gov/pml/owm/si-units-temperature)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
