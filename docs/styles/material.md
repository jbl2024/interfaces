# Material Design

**Classification:** Contemporary aesthetic · 2014 · Google introduces Material Design
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-material.html` · `showroom/daily-material.html` · `showroom/archive-material.html` · `showroom/system-material.html` (all twelve component categories on one page) · `showroom/component-material.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.material`; canonical composition profile `sheets` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py material`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Layered surfaces, consistent component roles and explicit interaction states.

The shadows on Google’s early Material icons began with a pair of very ordinary design tools, paper and light. The team made paper models of the icons to see where one piece would cast a shadow on another. You can still see the folds in the study for the mail icon.

## Design tokens

Resolved custom properties on `body.material`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#faf8ff` | Page background |
| `--fg` | `#1c1b22` | Primary text and foreground |
| `--surface` | `#ffffff` | Panel / raised surface |
| `--edge` | `#e1e3f8` | Borders, rules, separators |
| `--accent` | `#4c5daa` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#4c5daa` | Keyboard focus ring colour |
| `--font` | `'Roboto', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Roboto', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--tonal` | `#e1e3f8` | Style-specific token |

**Palette:** `#faf8ff`, `#1c1b22`, `#4c5daa`, `#e1e3f8`

## Typography

Element rows describe the first matching element inside `#app` at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Roboto stack, text `#1c1b22` on `#faf8ff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Roboto | 67.5px | 400 | 70.2px | -2.7px | #1c1b22 |
| `h2` | Roboto | 15.75px | 500 | 23.625px | normal | #1c1b22 |
| `p` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `.brand` | Roboto | 20.25px | 500 | 31.3875px | normal | #1c1b22 |
| `.kicker` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `.metric` | Roboto | 112.5px | 400 | 101.25px | -3.375px | #1c1b22 |
| `button` | Roboto | 16px | 500 | 24.8px | normal | #ffffff |
| `.state` | Roboto | 11.7px | 400 | 18.135px | normal | #1c1b22 |
| `.footer` | Roboto | 10.8px | 400 | 16.74px | normal | #1c1b22 |
| `.notice` | Roboto | 12px | 400 | 18.6px | normal | #1c1b22 |
| `.summary strong` | Roboto | 22.5px | 700 | 34.875px | normal | #1c1b22 |
| `.peak` | Roboto | 16px | 400 | 24.8px | normal | #1c1b22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `.metric` | 112.5px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Roboto stack, text `#1c1b22` on `#faf8ff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Roboto | 67.5px | 400 | 70.2px | -2.7px | #1c1b22 |
| `h2` | Roboto | 51px | 700 | 58.65px | normal | #1c1b22 |
| `p` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `.brand` | Roboto | 20.25px | 500 | 31.3875px | normal | #1c1b22 |
| `.kicker` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `button` | Roboto | 16px | 500 | 24.8px | normal | #1c1b22 |
| `input` | Roboto | 11.25px | 400 | 17.4375px | normal | #1c1b22 |
| `select` | Roboto | 11.25px | 400 | normal | normal | #1c1b22 |
| `label` | Roboto | 11.25px | 400 | 17.4375px | normal | #1c1b22 |
| `.footer` | Roboto | 10.8px | 400 | 16.74px | normal | #1c1b22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |
| `h2` | 51px | 34.56px | 30px |

### Archive

Body: `16px/24.8px` Roboto stack, text `#1c1b22` on `#faf8ff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Roboto | 67.5px | 400 | 70.2px | -2.7px | #1c1b22 |
| `h2` | Roboto | 15.75px | 500 | 23.625px | normal | #1c1b22 |
| `p` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `.brand` | Roboto | 20.25px | 500 | 31.3875px | normal | #1c1b22 |
| `.kicker` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `button` | Roboto | 16px | 500 | 24.8px | normal | #1c1b22 |
| `input` | Roboto | 11.25px | 400 | 17.4375px | normal | #1c1b22 |
| `select` | Roboto | 11.25px | 400 | normal | normal | #1c1b22 |
| `label` | Roboto | 11.25px | 400 | 17.4375px | normal | #1c1b22 |
| `.footer` | Roboto | 10.8px | 400 | 16.74px | normal | #1c1b22 |
| `.notice` | Roboto | 12px | 400 | 18.6px | normal | #1c1b22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 67.5px | 42px | 37.5px |

### Design System

Body: `16px/24.8px` Roboto stack, text `#1c1b22` on `#faf8ff`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Roboto | 72px | 700 | 73.44px | -2.88px | #1c1b22 |
| `h2` | Roboto | 15.75px | 500 | 20.475px | 1.26px | #1c1b22 |
| `p` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `.kicker` | Roboto | 10.2px | 700 | 15.81px | 0.816px | #1c1b22 |
| `button` | Roboto | 16px | 500 | 24.8px | normal | #1c1b22 |
| `input` | Roboto | 16px | 400 | 24px | normal | #1c1b22 |
| `select` | Roboto | 16px | 400 | normal | normal | #1c1b22 |
| `table` | Roboto | 13.5px | 400 | 20.925px | normal | #1c1b22 |
| `th` | Roboto | 13.5px | 700 | 20.925px | normal | #1c1b22 |
| `td` | Roboto | 13.5px | 400 | 20.925px | normal | #1c1b22 |
| `.badge` | Roboto | 16px | 400 | 24.8px | normal | #1c1b22 |
| `.state` | Roboto | 11.7px | 400 | 18.135px | normal | #1c1b22 |
| `summary` | Roboto | 16px | 400 | 24.8px | normal | #1c1b22 |
| `label` | Roboto | 16px | 400 | 24px | normal | #1c1b22 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.26px | #1c1b22 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `sheets` (entry `material` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1280px · padding 28px | max 1280px · padding 28px | max 100% · padding 20px 16px |
| `.bar` | flex · padding 14px 20px · bottom 1px solid #e1e3f8 | flex · padding 14px 20px · bottom 1px solid #e1e3f8 | flex · padding 14px 20px · bottom 1px solid #e1e3f8 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1280px · padding 28px | max 1280px · padding 28px | max 100% · padding 20px 16px |
| `.bar` | flex · padding 14px 20px · bottom 1px solid #e1e3f8 | flex · padding 14px 20px · bottom 1px solid #e1e3f8 | flex · padding 14px 20px · bottom 1px solid #e1e3f8 |
| `.article-list` | grid · 2 tracks · gap 28px | grid · 2 tracks · gap 28px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1280px · padding 28px | max 1280px · padding 28px | max 100% · padding 20px 16px |
| `.bar` | flex · padding 14px 20px · bottom 1px solid #e1e3f8 | flex · padding 14px 20px · bottom 1px solid #e1e3f8 | flex · padding 14px 20px · bottom 1px solid #e1e3f8 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #e1e3f8 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #e1e3f8 | grid · 1 × 266px · gap 16px · padding 22px 0px · bottom 1px solid #e1e3f8 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 | flex · padding 9px 0px 0px · top 1px solid #e1e3f8 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.wrap` | max 1280px · padding 28px | max 1280px · padding 28px | max 100% · padding 20px 16px |
| `.panel` | padding 15px · top 1px solid #e1e3f8 · bottom 1px solid #e1e3f8 | padding 15px · top 1px solid #e1e3f8 · bottom 1px solid #e1e3f8 | padding 15px · top 1px solid #e1e3f8 · bottom 1px solid #e1e3f8 |
| `.system-grid` | grid · 3 × 392px · gap 24px | grid · 2 × 344px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px | padding 26px 22px | padding 22px |
| `.reference-index` | flex · padding 20px | flex · padding 20px | grid · 2 × 171px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-material.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Roboto 16px/500 · #1c1b22 on #e1e3f8 · radius 999px · padding 9.3px 19.5px |
| Actions | `Disabled button` | Roboto 16px/500 · #1c1b22 on #e1e3f8 · radius 999px · padding 9.3px 19.5px · opacity 0.55 |
| Form validation | `Text input` | Roboto 16px · #1c1b22 on #f7f7fd · border 1px solid #e1e3f8 · radius 12px · padding 9px 12px |
| Selection | `Select` | Roboto 16px · #1c1b22 on #f7f7fd · border 1px solid #e1e3f8 · radius 12px · padding 9px 12px |
| Binary state | `Checkbox` | Roboto 16px · #1c1b22 on #ffffff · accent-color #4c5daa |
| Navigation | `Nav button` | Roboto 16px/500 · #ffffff on #4c5daa · radius 999px · padding 9.3px 19.5px |
| Navigation | `Pressed nav button` | Roboto 16px/500 · #ffffff on #4c5daa · radius 999px · padding 9.3px 19.5px |
| Data table | `Table` | Roboto 13.5px · #1c1b22 |
| Data table | `Header cell` | Roboto 13.5px/700 · #1c1b22 · border bottom 1px solid #e1e3f8 · padding 10px 6px |
| Data table | `Body cell` | Roboto 13.5px · #1c1b22 · border bottom 1px solid #e1e3f8 · padding 10px 6px |
| Notification | `Alert panel` | Roboto 16px · #1c1b22 on #ffffff · border 1px solid #e1e3f8 · padding 15px |
| Modal dialog | `Dialog (opened)` | Roboto 16px · #1c1b22 on #ffffff · border 2px solid #e1e3f8 · padding 28px |
| Progress | `Progress bar` | Roboto 16px · #1c1b22 · accent-color #4c5daa |
| Progress | `Range input` | Roboto 16px · #1c1b22 on #ffffff · border 1px solid #e1e3f8 · accent-color #4c5daa |
| Status indicators | `Badge` | Roboto 16px · #1c1b22 · border 1px solid #e1e3f8 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Roboto 11.7px · #1c1b22 |
| Disclosure | `Disclosure` | Roboto 16px · #1c1b22 · border bottom 1px solid #e1e3f8 · padding 12px 0px |
| Disclosure | `Summary` | Roboto 16px · #1c1b22 |
| Search | `Search input` | Roboto 16px · #1c1b22 on #f7f7fd · border 1px solid #e1e3f8 · radius 12px · padding 9px 12px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a` “01 Weather” | `#4c5daa` solid 3px, offset 4px |
| Pulse | `a` “02 Energy” | `#4c5daa` solid 3px, offset 4px |
| The Daily | `input` “” | `#4c5daa` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#4c5daa` solid 3px, offset 4px |
| Archive | `input` “” | `#4c5daa` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#4c5daa` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#4c5daa` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#4c5daa` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| The Daily | `button` “Show saved” | bg `#e1e3f8`, text `#1c1b22` | bg `#d6d9f3`, text `#1c1b22` |
| Archive | `button` “Show saved” | bg `#e1e3f8`, text `#1c1b22` | bg `#d6d9f3`, text `#1c1b22` |
| Design System | `button` “Continue” | bg `#e1e3f8`, text `#1c1b22` | bg `#d6d9f3`, text `#1c1b22` |

### Pressed (`[aria-pressed=true]`)

| App | Control | Background | Text | Marker |
|---|---|---|---|---|
| Pulse | `button` “°C” | `#4c5daa` | `#ffffff` | none |
| Design System | `button` “Overview” | `#4c5daa` | `#ffffff` | none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#1c1b22` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `light` colour scheme, background `#faf8ff` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside `#app`):

- **Pulse:** 0 of 90 elements transition, 0 animate.
- **The Daily:** 0 of 53 elements transition, 0 animate.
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

Surfaces express task ownership. This is an interpretation, not a complete implementation of Google's system.

## Visual grammar

A navigation rail and raised content sheets distinguish controls, results and inspection.

## Interaction

This is an interpretation, not a complete implementation of Google's system. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use elevation only where it explains ownership or separation. | Apply a floating card and shadow to every piece of text. |
| This is an interpretation, not a complete implementation of Google's system. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily puts controls beside its reading sheet.

The Design System page (`showroom/system-material.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Too many raised surfaces flatten the intended hierarchy into a uniform grid.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-material.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 35 |
| Information density | 65 |
| Physical materiality | 45 |
| Visual expressiveness | 55 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [Google — Material Design 1, Buttons](https://m1.material.io/components/buttons.html)
- [Wikipedia — Material Design (reference context)](https://en.wikipedia.org/wiki/Material_Design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
