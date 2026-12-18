# LCARS-inspired Interfaces

**Classification:** Speculative interpretation · 1987 · The Next Generation display panels
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-lcars.html` · `showroom/daily-lcars.html` · `showroom/archive-lcars.html` · `showroom/system-lcars.html` (all twelve component categories on one page) · `showroom/component-lcars.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.lcars`; canonical composition profile `ribbon` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py lcars`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Continuous coloured navigation structures, labelled functional zones and technical readouts.

A long coloured rail turns the corner of the screen and becomes a row of destinations. This study adapts the graphic logic of Star Trek control panels to ordinary browser navigation.

## Design tokens

Resolved custom properties on `body.lcars`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `lcars.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#080808` | Page background |
| `--fg` | `#ffe4b2` | Primary text and foreground |
| `--surface` | `#080808` | Panel / raised surface |
| `--edge` | `#625477` | Borders, rules, separators |
| `--accent` | `#ffbf69` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#080808` | Text/icon colour on accent fills |
| `--focus` | `#fff` | Keyboard focus ring colour |
| `--font` | `'Antonio','Barlow Condensed','Arial Narrow','Noto Sans Display ExtraCondensed','Liberation Sans Narrow',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Antonio','Barlow Condensed','Arial Narrow','Noto Sans Display ExtraCondensed','Liberation Sans Narrow',Arial,sans-serif` | Display / heading font stack |
| `--amber` | `#ffbf69` | Style-specific token |
| `--black` | `#080808` | Style-specific token |
| `--blue` | `#a4a9ed` | Style-specific token |
| `--body` | `'Arial Narrow','Liberation Sans Narrow',Arial,sans-serif` | Style-specific token |
| `--cond` | `'Antonio','Barlow Condensed','Arial Narrow','Noto Sans Display ExtraCondensed','Liberation Sans Narrow',Arial,sans-serif` | Style-specific token |
| `--cream` | `#ffe4b2` | Style-specific token |
| `--gap` | `6px` | Style-specific token |
| `--lilac` | `#c19bd8` | Style-specific token |
| `--muted` | `#a8a4ac` | Style-specific token |
| `--peach` | `#ffab83` | Style-specific token |
| `--rail` | `148px` | Style-specific token |
| `--red` | `#ef8584` | Style-specific token |

**Palette:** `#10151f`, `#f6e5c7`, `#e9b46b`, `#171d2a`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/21.6px` Antonio stack, text `#ffe4b2` on `#080808`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Antonio | 54px | 700 | 52.92px | -1.62px | #ffbf69 |
| `h2` | Antonio | 21px | 700 | 24.15px | 0.525px | #c19bd8 |
| `h3` | Antonio | 23px | 700 | 25.3px | normal | #ffbf69 |
| `p` | Antonio | 19px | 600 | 25.65px | 0.38px | #ffe4b2 |
| `button` | Antonio | 15px | 700 | 15.75px | normal | #080808 |
| `table` | Arial Narrow | 13px | 400 | normal | normal | #ffe4b2 |
| `th` | Arial Narrow | 13px | 700 | normal | normal | #ffe4b2 |
| `td` | Arial Narrow | 13px | 400 | normal | normal | #ffe4b2 |
| `.state` | Antonio | 13px | 600 | 13px | normal | #080808 |
| `summary` | Antonio | 13px | 600 | 17.55px | 0.325px | #a4a9ed |
| `.footer` | Antonio | 12px | 600 | 16.2px | 0.6px | #a8a4ac |
| `.reset` | Antonio | 15px | 700 | 15.75px | normal | #080808 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 54px | 31.488px | 34px |
| `h2` | 21px | 21px | 16px |
| `button` | 15px | 12px | 12px |
| `.reset` | 15px | 12px | 12px |

### The Daily

Body: `16px/21.6px` Antonio stack, text `#ffe4b2` on `#080808`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Antonio | 54px | 700 | 52.92px | -1.62px | #ffbf69 |
| `h2` | Antonio | 21px | 700 | 24.15px | 0.525px | #c19bd8 |
| `p` | Arial Narrow | 14px | 400 | 21px | normal | #ffe4b2 |
| `button` | Antonio | 14px | 700 | 16.8px | normal | #080808 |
| `input` | Arial Narrow | 14px | 400 | normal | normal | #ffe4b2 |
| `select` | Arial Narrow | 14px | 400 | normal | normal | #ffe4b2 |
| `label` | Antonio | 13px | 600 | 19.5px | normal | #a4a9ed |
| `.footer` | Antonio | 12px | 600 | 16.2px | 0.6px | #a8a4ac |
| `.reset` | Antonio | 14px | 700 | 16.8px | normal | #080808 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 54px | 31.488px | 34px |
| `h2` | 21px | 21px | 16px |

### Archive

Body: `16px/21.6px` Antonio stack, text `#ffe4b2` on `#080808`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Antonio | 54px | 700 | 52.92px | -1.62px | #ffbf69 |
| `h2` | Antonio | 21px | 700 | 24.15px | 0.525px | #c19bd8 |
| `p` | Antonio | 12px | 600 | 18px | 0.48px | #a4a9ed |
| `.kicker` | Antonio | 12px | 600 | 18px | 0.48px | #a4a9ed |
| `button` | Antonio | 14px | 700 | 16.8px | normal | #080808 |
| `input` | Arial Narrow | 14px | 400 | normal | normal | #ffe4b2 |
| `select` | Arial Narrow | 14px | 400 | normal | normal | #ffe4b2 |
| `label` | Antonio | 13px | 600 | 19.5px | normal | #a4a9ed |
| `.footer` | Antonio | 12px | 600 | 16.2px | 0.6px | #a8a4ac |
| `.notice` | Arial Narrow | 15px | 400 | 22.5px | normal | #ffe4b2 |
| `.reset` | Antonio | 14px | 700 | 16.8px | normal | #080808 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 54px | 31.488px | 34px |
| `h2` | 21px | 21px | 16px |

### Design System

Body: `16px/21.6px` Antonio stack, text `#ffe4b2` on `#080808`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Antonio | 54px | 700 | 52.92px | -1.62px | #ffbf69 |
| `h2` | Antonio | 21px | 700 | 24.15px | 0.525px | #c19bd8 |
| `p` | Antonio | 13px | 600 | 19.5px | normal | #a4a9ed |
| `button` | Antonio | 13px | 700 | 15.6px | normal | #080808 |
| `input` | Arial Narrow | 14px | 400 | normal | normal | #ffe4b2 |
| `select` | Arial Narrow | 14px | 400 | normal | normal | #ffe4b2 |
| `table` | Arial Narrow | 13px | 400 | 19.5px | normal | #ffe4b2 |
| `th` | Arial Narrow | 13px | 700 | 19.5px | normal | #ffe4b2 |
| `td` | Arial Narrow | 13px | 400 | 19.5px | normal | #ffe4b2 |
| `.badge` | Antonio | 13px | 600 | normal | normal | #080808 |
| `.state` | Antonio | 13px | 600 | 13px | normal | #080808 |
| `summary` | Antonio | 13px | 600 | 17.55px | 0.325px | #a4a9ed |
| `label` | Arial Narrow | 14px | 400 | 21px | normal | #ffe4b2 |
| `.footer` | Antonio | 12px | 600 | 16.2px | 0.6px | #a8a4ac |
| `.reset` | Antonio | 13px | 700 | 15.6px | normal | #080808 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 54px | 31.488px | 34px |
| `h2` | 21px | 21px | 16px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `ribbon` (entry `lcars` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 10px | flex · padding 0px 0px 10px | flex · padding 0px 0px 7px |
| `.date` | block flow | block flow | block flow |
| `.weather` | block flow | block flow | block flow |
| `.energy` | block flow | block flow | block flow |
| `.lower` | grid · 2 tracks · gap 30px · padding 18px 0px 0px | grid · 1 × 598px · gap 24px · padding 18px 0px 0px | grid · 1 × 366px · gap 23px · padding 18px 0px 0px |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 10px | flex · padding 0px 0px 10px | flex · padding 0px 0px 7px |
| `.date` | block flow | block flow | max 105px |
| `.footer` | flex | flex | flex |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 10px | flex · padding 0px 0px 10px | flex · padding 0px 0px 7px |
| `.date` | block flow | block flow | max 105px |
| `.data-row` | flex · padding 20px 0px · bottom 1px solid #453b50 | flex · padding 20px 0px · bottom 1px solid #453b50 | flex · padding 20px 0px · bottom 1px solid #453b50 |
| `.footer` | flex | flex | flex |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 10px | flex · padding 0px 0px 10px | flex · padding 0px 0px 7px |
| `.date` | block flow | block flow | max 105px |
| `.panel` | block flow | block flow | block flow |
| `.footer` | flex | flex | flex |
| `.component-demo` | padding 22px 0px · bottom 12px solid #c19bd8 | padding 22px 0px · bottom 12px solid #c19bd8 | padding 22px 0px · bottom 12px solid #c19bd8 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-lcars.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Antonio 14px/700 · #080808 on #c19bd8 · radius 0px 22px 22px 0px · padding 10px 14px |
| Actions | `Disabled button` | Antonio 14px/700 · #080808 on #c19bd8 · radius 0px 22px 22px 0px · padding 10px 14px · opacity 0.55 |
| Form validation | `Text input` | Arial Narrow 14px · #ffe4b2 on #11101a · border 1px solid #a4a9ed · padding 9px 10px |
| Selection | `Select` | Arial Narrow 14px · #ffe4b2 on #11101a · border 1px solid #a4a9ed · padding 9px 10px |
| Binary state | `Checkbox` | Arial Narrow 14px · #ffe4b2 on #080808 · accent-color #ffbf69 |
| Navigation | `Nav button` | Antonio 14px/700 · #080808 on #ffe4b2 · radius 0px 22px 22px 0px · padding 10px 14px · shadow #c88d48 0px -4px 0px 0px inset |
| Navigation | `Pressed nav button` | Antonio 14px/700 · #080808 on #ffe4b2 · radius 0px 22px 22px 0px · padding 10px 14px · shadow #c88d48 0px -4px 0px 0px inset |
| Data table | `Table` | Arial Narrow 13px · #ffe4b2 |
| Data table | `Header cell` | Arial Narrow 13px/700 · #ffe4b2 · border bottom 1px solid #403a48 · padding 9px 5px |
| Data table | `Body cell` | Arial Narrow 13px · #ffe4b2 · border bottom 1px solid #403a48 · padding 9px 5px |
| Notification | `Alert panel` | Antonio 16px/600 · #ffe4b2 |
| Modal dialog | `Dialog (opened)` | Antonio 16px/600 · #ffe4b2 on #080808 · border top 16px solid #c19bd8, bottom 4px solid #c19bd8, left 4px solid #c19bd8, right 4px solid #c19bd8 · radius 0px 24px 24px 0px · padding 24px |
| Progress | `Progress bar` | Arial Narrow 14px · #ffe4b2 · accent-color #ffbf69 |
| Progress | `Range input` | Arial Narrow 14px · #ffe4b2 on #080808 · border 1px solid #625477 · accent-color #ffbf69 |
| Status indicators | `Badge` | Antonio 13px/600 · #080808 on #a4a9ed · padding 7px 10px |
| Status indicators | `Status indicator` | Antonio 13px/600 · #080808 on #a4a9ed · padding 7px 10px |
| Disclosure | `Disclosure` | Antonio 16px/600 · #ffe4b2 · border bottom 1px solid #625477 · padding 12px 0px |
| Disclosure | `Summary` | Antonio 13px/600 · #a4a9ed |
| Search | `Search input` | Arial Narrow 14px · #ffe4b2 on #11101a · border 1px solid #a4a9ed · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `a.key` “00Overview” | `#ffffff` solid 3px, offset 3px |
| Pulse | `a.key` “01Atmosphere” | `#ffffff` solid 3px, offset 3px |
| The Daily | `a.key` “01Selection” | `#ffffff` solid 3px, offset 3px |
| The Daily | `a.key` “02Bulletin” | `#ffffff` solid 3px, offset 3px |
| Archive | `a.key` “01Query” | `#ffffff` solid 3px, offset 3px |
| Archive | `a.key` “02Collection” | `#ffffff` solid 3px, offset 3px |
| Design System | `a.key` “01Actions” | `#ffffff` solid 3px, offset 3px |
| Design System | `a.key` “02Form validation” | `#ffffff` solid 3px, offset 3px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.key reset` “04Reset” | bg `#ffab83`, text `#080808` | bg `#ffab83`, text `#080808`, filter brightness(1.16) |
| The Daily | `button.key reset` “00Reset” | bg `#ffab83`, text `#080808` | bg `#ffab83`, text `#080808`, filter brightness(1.16) |
| Archive | `button.key reset` “00Reset” | bg `#ffab83`, text `#080808` | bg `#ffab83`, text `#080808`, filter brightness(1.16) |
| Design System | `button.key reset` “00Reset components” | bg `#ffab83`, text `#080808` | bg `#ffab83`, text `#080808`, filter brightness(1.16) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.key` “Celsius” | bg `#ffe4b2`, text `#080808`, shadow #c88d48 0px -4px 0px 0px inset, `::before` text marker "●" |
| Pulse | `button.key` “Today” | bg `#ffe4b2`, text `#080808`, shadow #c88d48 0px -4px 0px 0px inset, `::before` text marker "●" |
| Design System | `button` “Overview” | bg `#ffe4b2`, text `#080808`, shadow #c88d48 0px -4px 0px 0px inset, `::before` text marker "●" |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#080808` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: dark`, background `#080808` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 238 elements transition, 0 animate.
- **The Daily:** 0 of 95 elements transition, 0 animate.
- **Archive:** 0 of 116 elements transition, 0 animate.
- **Design System:** 0 of 193 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Navigation is a continuous structure. Rail segments are real labelled anchors, not decorative numerical buttons.

## Visual grammar

Broad coloured elbows and a continuous side rail connect the available tasks.

## Interaction

Rail segments are real labelled anchors, not decorative numerical buttons. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make each navigation segment lead to a real section. | Fill the rail with decorative numbers that resemble buttons. |
| Rail segments are real labelled anchors, not decorative numerical buttons. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse connects atmosphere, energy, systems and transit advisory to a continuous labelled rail. Archive connects query, collection and inspection zones. The Daily pairs selection and reading-list controls with a bulletin register. Design System links its twelve working studies from the same rail.

The Design System page (`showroom/system-lcars.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Wide bands compete with content on small screens and must become shorter horizontal routes.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-lcars.html`) render and reset without errors.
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
| Ornamentation | 55 |
| Information density | 80 |
| Physical materiality | 20 |
| Visual expressiveness | 80 |
| Geometric abstraction | 95 |
| Chromatic richness | 65 |

## Sources

- [Ars Technica — Chris Foresman interviews Michael Okuda and the Star Trek production team](https://arstechnica.com/gadgets/2016/09/how-star-trek-artists-imagined-the-ipad-23-years-ago/)
- [Wikipedia — LCARS (reference context)](https://en.wikipedia.org/wiki/LCARS)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
