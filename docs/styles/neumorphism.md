# Neumorphism

**Classification:** Contemporary aesthetic · 2019 · revival of soft relief in UI design
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-neumorphism.html` · `showroom/daily-neumorphism.html` · `showroom/archive-neumorphism.html` · `showroom/system-neumorphism.html` (all twelve component categories on one page) · `showroom/component-neumorphism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.neumorphism`; canonical composition profile `capsule` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py neumorphism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Raised and inset controls modelled with subtle surface shadows.

A button and the panel around it are painted exactly the same colour. Two shadows separate them. Take the shadows away and the word on the button is still there. Would you know where to press?

## Design tokens

Resolved custom properties on `body.neumorphism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#d9dedb` | Page background |
| `--fg` | `#263c37` | Primary text and foreground |
| `--surface` | `#e2e7e4` | Panel / raised surface |
| `--edge` | `#839b91` | Borders, rules, separators |
| `--accent` | `#235f53` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Manrope', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'DM Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#d9dedb`, `#263c37`, `#235f53`, `#e2e7e4`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Manrope stack, text `#263c37` on `#d9dedb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 63px | 500 | 65.52px | -3.15px | #263c37 |
| `h2` | Manrope | 10.8px | 700 | 16.2px | 0.756px | #263c37 |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `.brand` | DM Sans | 23.25px | 700 | 36.0375px | -1.395px | #263c37 |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `.metric` | DM Sans | 105px | 500 | 94.5px | -6.825px | #263c37 |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |
| `.state` | Manrope | 11.7px | 400 | 18.135px | normal | #263c37 |
| `.footer` | Manrope | 10.8px | 400 | 16.74px | normal | #263c37 |
| `.notice` | Manrope | 12px | 400 | 18.6px | normal | #263c37 |
| `.summary strong` | DM Sans | 22.5px | 700 | 34.875px | normal | #263c37 |
| `.peak` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 40.5px | 37.5px |
| `.metric` | 105px | 67.5px | 67.5px |

### The Daily

Body: `16px/24.8px` Manrope stack, text `#263c37` on `#d9dedb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 63px | 500 | 65.52px | -3.15px | #263c37 |
| `h2` | DM Sans | 36px | 700 | 41.4px | normal | #263c37 |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `.brand` | DM Sans | 23.25px | 700 | 36.0375px | -1.395px | #263c37 |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |
| `input` | Manrope | 11.25px | 400 | 17.4375px | normal | #263c37 |
| `select` | Manrope | 11.25px | 400 | normal | normal | #263c37 |
| `label` | Manrope | 11.25px | 400 | 17.4375px | normal | #263c37 |
| `.footer` | Manrope | 10.8px | 400 | 16.74px | normal | #263c37 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 40.5px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Manrope stack, text `#263c37` on `#d9dedb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 63px | 500 | 65.52px | -3.15px | #263c37 |
| `h2` | Manrope | 10.8px | 700 | 16.2px | 0.756px | #263c37 |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `.brand` | DM Sans | 23.25px | 700 | 36.0375px | -1.395px | #263c37 |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |
| `input` | Manrope | 11.25px | 400 | 17.4375px | normal | #263c37 |
| `select` | Manrope | 11.25px | 400 | normal | normal | #263c37 |
| `label` | Manrope | 11.25px | 400 | 17.4375px | normal | #263c37 |
| `.footer` | Manrope | 10.8px | 400 | 16.74px | normal | #263c37 |
| `.notice` | Manrope | 12px | 400 | 18.6px | normal | #263c37 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 40.5px | 37.5px |

### Design System

Body: `16px/24.8px` Manrope stack, text `#263c37` on `#d9dedb`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | DM Sans | 72px | 700 | 73.44px | -2.88px | #263c37 |
| `h2` | DM Sans | 14.25px | 500 | 18.525px | 1.14px | #263c37 |
| `p` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `.kicker` | Manrope | 10.2px | 700 | 15.81px | 0.816px | #263c37 |
| `button` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |
| `input` | Manrope | 16px | 400 | 24px | normal | #263c37 |
| `select` | Manrope | 16px | 400 | normal | normal | #263c37 |
| `table` | Manrope | 13.5px | 400 | 20.925px | normal | #263c37 |
| `th` | Manrope | 13.5px | 700 | 20.925px | normal | #263c37 |
| `td` | Manrope | 13.5px | 400 | 20.925px | normal | #263c37 |
| `.badge` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |
| `.state` | Manrope | 11.7px | 400 | 18.135px | normal | #263c37 |
| `summary` | Manrope | 16px | 400 | 24.8px | normal | #263c37 |
| `label` | Manrope | 16px | 400 | 24px | normal | #263c37 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.14px | #263c37 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `capsule` (entry `neumorphism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #839b91 | flex · padding 12px 0px · bottom 1px solid #839b91 | flex · padding 12px 0px · bottom 1px solid #839b91 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #839b91 | flex · padding 9px 0px 0px · top 1px solid #839b91 | flex · padding 9px 0px 0px · top 1px solid #839b91 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #839b91 | flex · padding 12px 0px · bottom 1px solid #839b91 | flex · padding 12px 0px · bottom 1px solid #839b91 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #839b91 | flex · padding 9px 0px 0px · top 1px solid #839b91 | flex · padding 9px 0px 0px · top 1px solid #839b91 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #839b91 | flex · padding 12px 0px · bottom 1px solid #839b91 | flex · padding 12px 0px · bottom 1px solid #839b91 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #839b91 | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #839b91 | grid · 1 × 288px · gap 16px · padding 22px 0px · bottom 1px solid #839b91 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #839b91 | flex · padding 9px 0px 0px · top 1px solid #839b91 | flex · padding 9px 0px 0px · top 1px solid #839b91 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #839b91 · bottom 1px solid #839b91 | padding 15px · top 1px solid #839b91 · bottom 1px solid #839b91 | padding 15px · top 1px solid #839b91 · bottom 1px solid #839b91 |
| `.system-grid` | grid · 3 × 360px · gap 30px | grid · 2 × 332px · gap 24px | grid · 1 × 342px · gap 32px |
| `.component-demo` | padding 26px · top 1px solid #b7c5bc · bottom 1px solid #b7c5bc | padding 26px 22px · top 1px solid #b7c5bc · bottom 1px solid #b7c5bc | padding 22px · top 1px solid #b7c5bc · bottom 1px solid #b7c5bc |
| `.reference-index` | flex · padding 20px · top 1px solid #b7c5bc · bottom 1px solid #b7c5bc | flex · padding 20px · top 1px solid #b7c5bc · bottom 1px solid #b7c5bc | grid · 2 × 162px · gap 16px · padding 16px 0px · top 1px solid #b7c5bc · bottom 1px solid #b7c5bc |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-neumorphism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Manrope 16px · #263c37 on #d9dedb · border 1px solid #839b91 · radius 10px · padding 7.5px 10.5px · shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px |
| Actions | `Disabled button` | Manrope 16px · #263c37 on #d9dedb · border 1px solid #839b91 · radius 10px · padding 7.5px 10.5px · shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px · opacity 0.55 |
| Form validation | `Text input` | Manrope 16px · #263c37 on #d9dedb · border 1px solid #839b91 · radius 8px · padding 7.5px 10.5px · shadow #b1bfb5 2px 2px 5px 0px inset, #ffffff -2px -2px 5px 0px inset |
| Selection | `Select` | Manrope 16px · #263c37 on #d9dedb · border 1px solid #839b91 · radius 8px · padding 7.5px 10.5px · shadow #b1bfb5 2px 2px 5px 0px inset, #ffffff -2px -2px 5px 0px inset |
| Binary state | `Checkbox` | Manrope 16px · #263c37 on #e2e7e4 · accent-color #235f53 |
| Navigation | `Nav button` | Manrope 16px · #263c37 on #c3d4ca · border 1px solid #235f53 · radius 10px · padding 7.5px 10.5px · shadow #8eaa9b 2px 2px 5px 0px inset |
| Navigation | `Pressed nav button` | Manrope 16px · #263c37 on #c3d4ca · border 1px solid #235f53 · radius 10px · padding 7.5px 10.5px · shadow #8eaa9b 2px 2px 5px 0px inset |
| Data table | `Table` | Manrope 13.5px · #263c37 |
| Data table | `Header cell` | Manrope 13.5px/700 · #263c37 · border bottom 1px solid #839b91 · padding 10px 6px |
| Data table | `Body cell` | Manrope 13.5px · #263c37 · border bottom 1px solid #839b91 · padding 10px 6px |
| Notification | `Alert panel` | Manrope 16px · #263c37 on #e2e7e4 · border 1px solid #839b91 · padding 15px |
| Modal dialog | `Dialog (opened)` | Manrope 16px · #263c37 on #e2e7e4 · border 2px solid #839b91 · padding 28px |
| Progress | `Progress bar` | Manrope 16px · #263c37 · accent-color #235f53 |
| Progress | `Range input` | Manrope 16px · #263c37 on #e2e7e4 · border 1px solid #839b91 · accent-color #235f53 |
| Status indicators | `Badge` | Manrope 16px · #263c37 · border 1px solid #839b91 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Manrope 11.7px · #263c37 |
| Disclosure | `Disclosure` | Manrope 16px · #263c37 · border bottom 1px solid #839b91 · padding 12px 0px |
| Disclosure | `Summary` | Manrope 16px · #263c37 |
| Search | `Search input` | Manrope 16px · #263c37 on #d9dedb · border 1px solid #839b91 · radius 8px · padding 7.5px 10.5px · shadow #b1bfb5 2px 2px 5px 0px inset, #ffffff -2px -2px 5px 0px inset |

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
| Pulse | `button` “°C” | bg `#c3d4ca`, text `#263c37`, shadow #8eaa9b 2px 2px 5px 0px inset | bg `#c3d4ca`, text `#263c37`, shadow #8eaa9b 2px 2px 5px 0px inset, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#d9dedb`, text `#263c37`, shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px | bg `#d9dedb`, text `#263c37`, shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#d9dedb`, text `#263c37`, shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px | bg `#d9dedb`, text `#263c37`, shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#d9dedb`, text `#263c37`, shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px | bg `#d9dedb`, text `#263c37`, shadow #a6b6ad 3px 3px 6px 0px, #ffffff -3px -3px 6px 0px, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#c3d4ca`, text `#263c37`, shadow #8eaa9b 2px 2px 5px 0px inset, marker none |
| Pulse | `button` “Today” | bg `#c3d4ca`, text `#263c37`, shadow #8eaa9b 2px 2px 5px 0px inset, marker none |
| Design System | `button` “Overview” | bg `#c3d4ca`, text `#263c37`, shadow #8eaa9b 2px 2px 5px 0px inset, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#263c37` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#d9dedb` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 55 elements transition, 0 animate.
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

Controls emerge from a common surface. Strong labels and borders compensate for low-contrast surface relief.

## Visual grammar

Paired highlights and contact shadows model raised keys and inset readouts.

## Interaction

Strong labels and borders compensate for low-contrast surface relief. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Reinforce relief with clear edges and selected-state labels. | Use two soft shadows as the only evidence of interactivity. |
| Strong labels and borders compensate for low-contrast surface relief. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates an instrument readout from a measurement and status bank. Archive places query keys beside a recessed results well. The Daily separates selection controls from its reading display.

The Design System page (`showroom/system-neumorphism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The illusion can disappear with different displays, contrast settings or lighting.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-neumorphism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 75 |
| Ornamentation | 55 |
| Information density | 55 |
| Physical materiality | 75 |
| Visual expressiveness | 55 |
| Geometric abstraction | 60 |
| Chromatic richness | 25 |

## Sources

- [Michał Malewicz — Neumorphism in user interfaces](https://hype4.academy/articles/design/neumorphism-in-user-interfaces)
- [W3C Web Accessibility Initiative — Understanding Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast)
- [Wikipedia — Neumorphism (reference context)](https://en.wikipedia.org/wiki/Neumorphism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
