# Cyberpunk

**Classification:** Speculative interpretation · 1984 · Neuromancer
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-cyberpunk.html` · `showroom/daily-cyberpunk.html` · `showroom/archive-cyberpunk.html` · `showroom/system-cyberpunk.html` (all twelve component categories on one page) · `showroom/component-cyberpunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.cyberpunk`; canonical composition profile `dispatch` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py cyberpunk`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Dense technical information, sharp contrasts and strongly marked alert states.

A travel warning competes with a dense field of readings. The question for this fictional console is which signal can cut through the noise.

## Design tokens

Resolved custom properties on `body.cyberpunk`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#171d24` | Page background |
| `--fg` | `#e3f0d7` | Primary text and foreground |
| `--surface` | `#222b31` | Panel / raised surface |
| `--edge` | `#5c7e72` | Borders, rules, separators |
| `--accent` | `#e6f071` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Rajdhani', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Oxanium', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#171d24`, `#e3f0d7`, `#e6f071`, `#222b31`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Rajdhani stack, text `#e3f0d7` on `#171d24`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Oxanium | 90px | 600 | 85.5px | -2.25px | #e3f0d7 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #e6f071 |
| `p` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `.brand` | Oxanium | 23.25px | 700 | 36.0375px | -1.395px | #e3f0d7 |
| `.kicker` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `.metric` | IBM Plex Mono | 120px | 700 | 108px | -7.2px | #e6f071 |
| `button` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |
| `.state` | Rajdhani | 11.7px | 400 | 18.135px | normal | #e3f0d7 |
| `.footer` | Rajdhani | 10.8px | 400 | 16.74px | normal | #e3f0d7 |
| `.notice` | Rajdhani | 12px | 400 | 18.6px | normal | #e3f0d7 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #e3f0d7 |
| `.peak` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `.metric` | 120px | 69.12px | 67.5px |

### The Daily

Body: `16px/24.8px` Rajdhani stack, text `#e3f0d7` on `#171d24`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Oxanium | 90px | 600 | 85.5px | -2.25px | #e3f0d7 |
| `h2` | Oxanium | 60px | 700 | 69px | normal | #e3f0d7 |
| `p` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `.brand` | Oxanium | 23.25px | 700 | 36.0375px | -1.395px | #e3f0d7 |
| `.kicker` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `button` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |
| `input` | Rajdhani | 11.25px | 400 | 17.4375px | normal | #e3f0d7 |
| `select` | Rajdhani | 11.25px | 400 | normal | normal | #e3f0d7 |
| `label` | Rajdhani | 11.25px | 400 | 17.4375px | normal | #e3f0d7 |
| `.footer` | Rajdhani | 10.8px | 400 | 16.74px | normal | #e3f0d7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |
| `h2` | 60px | 38.4px | 37.5px |

### Archive

Body: `16px/24.8px` Rajdhani stack, text `#e3f0d7` on `#171d24`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Oxanium | 90px | 600 | 85.5px | -2.25px | #e3f0d7 |
| `h2` | IBM Plex Mono | 10.8px | 700 | 16.2px | 0.756px | #e6f071 |
| `p` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `.brand` | Oxanium | 23.25px | 700 | 36.0375px | -1.395px | #e3f0d7 |
| `.kicker` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `button` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |
| `input` | Rajdhani | 11.25px | 400 | 17.4375px | normal | #e3f0d7 |
| `select` | Rajdhani | 11.25px | 400 | normal | normal | #e3f0d7 |
| `label` | Rajdhani | 11.25px | 400 | 17.4375px | normal | #e3f0d7 |
| `.footer` | Rajdhani | 10.8px | 400 | 16.74px | normal | #e3f0d7 |
| `.notice` | Rajdhani | 12px | 400 | 18.6px | normal | #e3f0d7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 90px | 53.76px | 37.5px |

### Design System

Body: `16px/24.8px` Rajdhani stack, text `#e3f0d7` on `#171d24`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Oxanium | 72px | 900 | 73.44px | -2.88px | #e3f0d7 |
| `h2` | Oxanium | 17.25px | 600 | normal | 1.38px | #e3f0d7 |
| `p` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `.kicker` | Rajdhani | 10.2px | 700 | 15.81px | 0.816px | #e3f0d7 |
| `button` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |
| `input` | Rajdhani | 16px | 400 | 24px | normal | #e3f0d7 |
| `select` | Rajdhani | 16px | 400 | normal | normal | #e3f0d7 |
| `table` | Rajdhani | 13.5px | 400 | 20.925px | normal | #e3f0d7 |
| `th` | Rajdhani | 13.5px | 700 | 20.925px | normal | #e3f0d7 |
| `td` | Rajdhani | 13.5px | 400 | 20.925px | normal | #e3f0d7 |
| `.badge` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |
| `.state` | Rajdhani | 11.7px | 400 | 18.135px | normal | #e3f0d7 |
| `summary` | Rajdhani | 16px | 400 | 24.8px | normal | #e3f0d7 |
| `label` | Rajdhani | 16px | 400 | 24px | normal | #e3f0d7 |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.38px | #e3f0d7 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `dispatch` (entry `cyberpunk` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5c7e72 | flex · padding 9px 0px 0px · top 1px solid #5c7e72 | flex · padding 9px 0px 0px · top 1px solid #5c7e72 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 |
| `.article-list` | grid · 2 tracks · gap 32px | grid · 2 tracks · gap 32px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5c7e72 | flex · padding 9px 0px 0px · top 1px solid #5c7e72 | flex · padding 9px 0px 0px · top 1px solid #5c7e72 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 | flex · padding 12px 10px 12px 0px · bottom 8px solid #e6f071 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 22px · bottom 1px solid #5c7e72 | grid · 2 tracks · gap 16px · padding 22px · bottom 1px solid #5c7e72 | grid · 1 × 310px · gap 16px · padding 22px · bottom 1px solid #5c7e72 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #5c7e72 | flex · padding 9px 0px 0px · top 1px solid #5c7e72 | flex · padding 9px 0px 0px · top 1px solid #5c7e72 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #5c7e72 · bottom 1px solid #5c7e72 | padding 15px · top 1px solid #5c7e72 · bottom 1px solid #5c7e72 | padding 15px · top 1px solid #5c7e72 · bottom 1px solid #5c7e72 |
| `.system-grid` | grid · 3 tracks · gap 24px | grid · 2 × 340px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px · top 6px solid #e6f071 · bottom 1px solid #859559 | padding 24px 22px · top 6px solid #e6f071 · bottom 1px solid #859559 | padding 22px · top 6px solid #e6f071 · bottom 1px solid #859559 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #5c7e72 | flex · padding 14px 0px · bottom 1px solid #5c7e72 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #5c7e72 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-cyberpunk.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Rajdhani 16px · #e3f0d7 on #253539 · border 1px solid #e6f071 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Rajdhani 16px · #e3f0d7 on #253539 · border 1px solid #e6f071 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Rajdhani 16px · #e3f0d7 on #222b31 · border 1px solid #5c7e72 · padding 7.5px 10.5px |
| Selection | `Select` | Rajdhani 16px · #e3f0d7 on #222b31 · border 1px solid #5c7e72 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Rajdhani 16px · #e3f0d7 on #222b31 · accent-color #e6f071 |
| Navigation | `Nav button` | Rajdhani 16px · #111820 on #e6f071 · border 1px solid #e6f071 · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Rajdhani 16px · #111820 on #e6f071 · border 1px solid #e6f071 · padding 7.5px 10.5px |
| Data table | `Table` | Rajdhani 13.5px · #e3f0d7 |
| Data table | `Header cell` | Rajdhani 13.5px/700 · #e3f0d7 · border bottom 1px solid #5c7e72 · padding 10px 6px |
| Data table | `Body cell` | Rajdhani 13.5px · #e3f0d7 · border bottom 1px solid #5c7e72 · padding 10px 6px |
| Notification | `Alert panel` | Rajdhani 16px · #e3f0d7 on #222b31 · border 1px solid #5c7e72 · padding 15px |
| Modal dialog | `Dialog (opened)` | Rajdhani 16px · #e3f0d7 on #222b31 · border 2px solid #5c7e72 · padding 28px |
| Progress | `Progress bar` | Rajdhani 16px · #e3f0d7 · accent-color #e6f071 |
| Progress | `Range input` | Rajdhani 16px · #e3f0d7 on #222b31 · border 1px solid #5c7e72 · accent-color #e6f071 |
| Status indicators | `Badge` | Rajdhani 16px · #e3f0d7 · border 1px solid #5c7e72 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Rajdhani 11.7px · #e3f0d7 |
| Disclosure | `Disclosure` | Rajdhani 16px · #e3f0d7 · border bottom 1px solid #5c7e72 · padding 12px 0px |
| Disclosure | `Summary` | Rajdhani 16px · #e3f0d7 |
| Search | `Search input` | Rajdhani 16px · #e3f0d7 on #222b31 · border 1px solid #5c7e72 · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “Hide travel notice” | `#e5c779` solid 3px, offset 4px |
| Pulse | `button` “°C” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “Hide travel notice” | bg `#253539`, text `#e3f0d7` | bg `#253539`, text `#e3f0d7`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#253539`, text `#e3f0d7` | bg `#253539`, text `#e3f0d7`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#253539`, text `#e3f0d7` | bg `#253539`, text `#e3f0d7`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#253539`, text `#e3f0d7` | bg `#253539`, text `#e3f0d7`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#e6f071`, text `#111820`, marker none |
| Pulse | `button` “Today” | bg `#e6f071`, text `#111820`, marker none |
| Design System | `button` “Overview” | bg `#e6f071`, text `#111820`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#e3f0d7` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#171d24` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 83 elements transition, 0 animate.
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

The urgent channel cuts through noise. Density must not conceal labels, focus or the source of a warning.

## Visual grammar

Asymmetric dark panes, acid rules and compact data fragments privilege the active task.

## Interaction

Density must not conceal labels, focus or the source of a warning. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Establish one clear lead channel within the dense field. | Make every item blink or look like an emergency. |
| Density must not conceal labels, focus or the source of a warning. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse leads with system conditions rather than the largest number. Archive places the inspection brief beside the query and list. The Daily favours a lead story with secondary dispatches.

The Design System page (`showroom/system-cyberpunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

High visual pressure can fatigue reading unless secondary information stays subordinate.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-cyberpunk.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 30 |
| Information density | 85 |
| Physical materiality | 10 |
| Visual expressiveness | 85 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [The Encyclopedia of Science Fiction — William Gibson](https://sf-encyclopedia.com/entry/gibson_william)
- [Penguin Random House — William Gibson, Neuromancer](https://www.penguinrandomhouse.com/books/538861/neuromancer-by-william-gibson/)
- [Wikipedia — Cyberpunk (reference context)](https://en.wikipedia.org/wiki/Cyberpunk)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
