# De Stijl

**Classification:** Historical reference · 1917 · De Stijl journal founded
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-de-stijl.html` · `showroom/daily-de-stijl.html` · `showroom/archive-de-stijl.html` · `showroom/system-de-stijl.html` (all twelve component categories on one page) · `showroom/component-de-stijl.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.de-stijl`; canonical composition profile `planes` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py de-stijl`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

From Rietveld’s chair to a newspaper layout, how unequal areas of colour balance one another.

Gerrit Rietveld designed the Red Blue Chair in 1918. The red and blue came about five years later. Look at the joints. The rails extend past one another, and a dab of yellow on each end shows exactly where they stop.

## Design tokens

Resolved custom properties on `body.de-stijl`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `de-stijl.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f8f7f2` | Page background |
| `--fg` | `#151515` | Primary text and foreground |
| `--surface` | `#fffefa` | Panel / raised surface |
| `--edge` | `#151515` | Borders, rules, separators |
| `--accent` | `#c52324` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Helvetica Neue', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Helvetica Neue', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--blue` | `#174a9e` | Style-specific token |
| `--ink` | `#151515` | Style-specific token |
| `--mono` | `ui-monospace,Consolas,monospace` | Style-specific token |
| `--paper` | `#f8f7f2` | Style-specific token |
| `--red` | `#c52324` | Style-specific token |
| `--rule` | `7px` | Style-specific token |
| `--white` | `#fffefa` | Style-specific token |
| `--yellow` | `#f2cc25` | Style-specific token |

**Palette:** `#f8f7f2`, `#151515`, `#c52324`, `#fffefa`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/23.2px` Helvetica Neue stack, text `#151515` on `#f8f7f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 86px | 750 | 73.96px | -6.88px | #151515 |
| `h2` | Helvetica Neue | 15px | 750 | 21.75px | -0.225px | #151515 |
| `h3` | Helvetica Neue | 14px | 700 | 20.3px | -0.28px | #151515 |
| `p` | Helvetica Neue | 14px | 400 | 18.9px | normal | #151515 |
| `.kicker` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `.index` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `button` | Helvetica Neue | 13px | 700 | 16.9px | normal | #fffefa |
| `.notice` | Helvetica Neue | 12px | 400 | 17.4px | normal | #151515 |
| `.peak` | Helvetica Neue | 16px | 400 | 23.2px | normal | #151515 |
| `.chart-note` | Helvetica Neue | 12px | 400 | 17.4px | normal | #151515 |
| `.reset` | Helvetica Neue | 13px | 700 | 16.9px | normal | #fffefa |
| `.date strong` | Helvetica Neue | 38px | 700 | 38px | -2.28px | #ffffff |
| `.date time` | Helvetica Neue | 16px | 400 | 23.2px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 86px | 64px | 48.75px |
| `p` | 14px | 14px | 12px |
| `.kicker` | 11px | 11px | 10px |
| `.index` | 11px | 11px | 10px |
| `.date strong` | 38px | 34px | 30px |

### The Daily

Body: `16px/23.2px` Helvetica Neue stack, text `#151515` on `#f8f7f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 86px | 750 | 73.96px | -6.88px | #151515 |
| `h2` | Helvetica Neue | 24px | 700 | 34.8px | normal | #151515 |
| `p` | Helvetica Neue | 14px | 400 | 18.9px | normal | #151515 |
| `.kicker` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `.index` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `button` | Helvetica Neue | 13px | 700 | 16.9px | normal | #151515 |
| `input` | Helvetica Neue | 13px | 700 | 16.9px | normal | #151515 |
| `select` | Helvetica Neue | 13px | 700 | normal | normal | #151515 |
| `label` | Helvetica Neue | 12px | 700 | 17.4px | normal | #151515 |
| `.reset` | Helvetica Neue | 13px | 700 | 16.9px | normal | #fffefa |
| `.date strong` | Helvetica Neue | 38px | 700 | 38px | -2.28px | #ffffff |
| `.date time` | Helvetica Neue | 16px | 400 | 23.2px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 86px | 60px | 31.2px |
| `p` | 14px | 14px | 12px |
| `.kicker` | 11px | 11px | 10px |
| `.index` | 11px | 11px | 10px |
| `.date strong` | 38px | 34px | 30px |

### Archive

Body: `16px/23.2px` Helvetica Neue stack, text `#151515` on `#f8f7f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 86px | 750 | 73.96px | -6.88px | #151515 |
| `h2` | Helvetica Neue | 24px | 700 | 34.8px | normal | #151515 |
| `p` | Helvetica Neue | 14px | 400 | 18.9px | normal | #151515 |
| `.kicker` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `.index` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `button` | Helvetica Neue | 13px | 700 | 16.9px | normal | #151515 |
| `input` | Helvetica Neue | 13px | 700 | 16.9px | normal | #151515 |
| `select` | Helvetica Neue | 13px | 700 | normal | normal | #151515 |
| `label` | Helvetica Neue | 12px | 700 | 17.4px | normal | #151515 |
| `.notice` | Helvetica Neue | 16px | 400 | 23.2px | normal | #151515 |
| `.reset` | Helvetica Neue | 13px | 700 | 16.9px | normal | #fffefa |
| `.date strong` | Helvetica Neue | 38px | 700 | 38px | -2.28px | #ffffff |
| `.date time` | Helvetica Neue | 16px | 400 | 23.2px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 86px | 60px | 31.2px |
| `p` | 14px | 14px | 12px |
| `.kicker` | 11px | 11px | 10px |
| `.index` | 11px | 11px | 10px |
| `.date strong` | 38px | 34px | 30px |

### Design System

Body: `16px/23.2px` Helvetica Neue stack, text `#151515` on `#f8f7f2`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 86px | 750 | 73.96px | -6.88px | #151515 |
| `h2` | Helvetica Neue | 15px | 750 | 21.75px | -0.225px | #ffffff |
| `p` | Helvetica Neue | 14px | 400 | 18.9px | normal | #151515 |
| `.kicker` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #151515 |
| `.index` | Helvetica Neue | 11px | 750 | 15.95px | 0.99px | #ffffff |
| `button` | Helvetica Neue | 13px | 700 | 16.9px | normal | #151515 |
| `input` | Helvetica Neue | 13px | 700 | 16.9px | normal | #151515 |
| `select` | Helvetica Neue | 13px | 700 | normal | normal | #151515 |
| `table` | Helvetica Neue | 13.5px | 400 | 19.575px | normal | #151515 |
| `th` | Helvetica Neue | 13.5px | 700 | 19.575px | normal | #151515 |
| `td` | Helvetica Neue | 13.5px | 400 | 19.575px | normal | #151515 |
| `.badge` | Helvetica Neue | 16px | 400 | 23.2px | normal | #151515 |
| `.state` | Helvetica Neue | 16px | 400 | 23.2px | normal | #151515 |
| `summary` | Helvetica Neue | 16px | 400 | 23.2px | normal | #151515 |
| `label` | Helvetica Neue | 16px | 400 | 24px | normal | #151515 |
| `.reset` | Helvetica Neue | 13px | 700 | 16.9px | normal | #fffefa |
| `.date strong` | Helvetica Neue | 38px | 700 | 38px | -2.28px | #ffffff |
| `.date time` | Helvetica Neue | 16px | 400 | 23.2px | normal | #ffffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 86px | 60px | 31.2px |
| `p` | 14px | 14px | 12px |
| `.kicker` | 11px | 11px | 10px |
| `.index` | 11px | 11px | 10px |
| `.date strong` | 38px | 34px | 30px |

The body uses 16px type with a line height of 1.45. Helvetica Neue falls back to Arial or Helvetica on the device.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `planes` (entry `de-stijl` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex · padding 18px 22px | flex · padding 18px 22px | flex · padding 12px 10px |
| `.weather` | grid · 2 tracks · gap 7px · column 1 | grid · 2 tracks · gap 5px · column 1 | grid · 2 tracks · gap 5px · column 1 |
| `.energy` | flex · column 2 | flex · column 1 | flex · column 1 |
| `.summary` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex · padding 18px 22px | flex · padding 18px 22px | flex · padding 12px 10px |
| `.filter` | flex | grid · 1 × 670px · gap 12px | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex · padding 18px 22px | flex · padding 18px 22px | flex · padding 12px 10px |
| `.data-row` | flex · padding 14px 0px · bottom 1px solid #151515 | flex · padding 14px 0px · bottom 1px solid #151515 | flex · padding 14px 0px · bottom 1px solid #151515 |
| `.filter` | flex | grid · 1 × 670px · gap 12px | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.date` | flex · padding 18px 22px | flex · padding 18px 22px | flex · padding 12px 10px |
| `.panel` | column 1 / -1 · padding 24px | column 1 / -1 · padding 24px | column 1 / -1 · padding 16px |
| `.component-demo` | padding 24px | padding 24px | padding 16px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-de-stijl.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Helvetica Neue 13px/700 · #151515 on #fffefa · border 2px solid #151515 · padding 7px 12px |
| Actions | `Disabled button` | Helvetica Neue 13px/700 · #151515 on #fffefa · border 2px solid #151515 · padding 7px 12px · opacity 0.55 |
| Form validation | `Text input` | Helvetica Neue 13px/700 · #151515 on #fffefa · border 2px solid #151515 · padding 7px 12px · accent-color #174a9e |
| Selection | `Select` | Helvetica Neue 13px/700 · #151515 on #fffefa · border 2px solid #151515 · padding 7px 12px |
| Binary state | `Checkbox` | Helvetica Neue 13px/700 · #151515 on #fffefa · accent-color #174a9e |
| Navigation | `Nav button` | Helvetica Neue 13px/700 · #fffefa on #151515 · border 2px solid #151515 · padding 7px 12px |
| Navigation | `Pressed nav button` | Helvetica Neue 13px/700 · #fffefa on #151515 · border 2px solid #151515 · padding 7px 12px |
| Data table | `Table` | Helvetica Neue 13.5px · #151515 |
| Data table | `Header cell` | Helvetica Neue 13.5px/700 · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Data table | `Body cell` | Helvetica Neue 13.5px · #151515 · border bottom 1px solid #151515 · padding 10px 6px |
| Notification | `Alert panel` | Helvetica Neue 16px · #151515 on #fffefa · padding 24px |
| Modal dialog | `Dialog (opened)` | Helvetica Neue 16px · #151515 on #fffefa · border 2px solid #151515 · padding 28px |
| Progress | `Progress bar` | Helvetica Neue 16px · #ffffff · accent-color #c52324 |
| Progress | `Range input` | Helvetica Neue 13px/700 · #151515 on #fffefa · border 2px solid #151515 · padding 7px 12px · accent-color #174a9e |
| Status indicators | `Badge` | Helvetica Neue 16px · #151515 |
| Status indicators | `Status indicator` | Helvetica Neue 16px · #151515 |
| Disclosure | `Disclosure` | Helvetica Neue 16px · #151515 |
| Disclosure | `Summary` | Helvetica Neue 16px · #151515 |
| Search | `Search input` | Helvetica Neue 13px/700 · #151515 on #fffefa · border 2px solid #151515 · padding 7px 12px · accent-color #174a9e |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#174a9e` dashed 3px, offset 3px |
| Pulse | `button` “°F” | `#174a9e` dashed 3px, offset 3px |
| The Daily | `input` “” | `#151515` dashed 3px, offset 3px |
| The Daily | `select` “AllDesignCultureTechnology” | `#151515` dashed 3px, offset 3px |
| Archive | `input` “” | `#151515` dashed 3px, offset 3px |
| Archive | `select` “AllDesignTechnologyCulture” | `#151515` dashed 3px, offset 3px |
| Design System | `a` “01 Actions” | `#ffffff` dashed 3px, offset 3px |
| Design System | `a` “02 Form validation” | `#ffffff` dashed 3px, offset 3px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#151515`, text `#fffefa` | bg `#151515`, text `#fffefa`, decoration underline |
| The Daily | `button` “Show saved” | bg `#fffefa`, text `#151515` | bg `#fffefa`, text `#151515`, decoration underline |
| Archive | `button` “Show saved” | bg `#fffefa`, text `#151515` | bg `#fffefa`, text `#151515`, decoration underline |
| Design System | `button` “Continue” | bg `#fffefa`, text `#151515` | bg `#fffefa`, text `#151515`, decoration underline |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#151515`, text `#fffefa`, marker none |
| Pulse | `button` “Today” | bg `#151515`, text `#fffefa`, marker none |
| Design System | `button` “Overview” | bg `#151515`, text `#fffefa`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#151515` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `#f8f7f2` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 112 elements transition, 0 animate.
- **The Daily:** 0 of 63 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 175 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Each function occupies a plane. Preserve a logical reading order when planes stack on mobile.

## Visual grammar

Black orthogonal divisions separate unequal red, blue, yellow and white fields.

## Interaction

Preserve a logical reading order when planes stack on mobile. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Let shared edges explain which information belongs together. | Put an arbitrary coloured rectangle around every control. |
| Preserve a logical reading order when planes stack on mobile. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse assigns readings to unequal orthogonal regions. Archive gives results and the inspected record different planes. The Daily keeps its lead story spatially distinct from the remaining stories.

The Design System page (`showroom/system-de-stijl.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Heavy divisions need more space than ordinary rules and can dominate a small screen.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-de-stijl.html`) render and reset without errors.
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
| Ornamentation | 20 |
| Information density | 55 |
| Physical materiality | 5 |
| Visual expressiveness | 80 |
| Geometric abstraction | 100 |
| Chromatic richness | 65 |

## Sources

- [MoMA — De Stijl](https://www.moma.org/collection/terms/de-stijl)
- [Rijksmuseum — catalogue record for the journal facsimile](https://www.rijksmuseum.nl/en/collection/publication/De-Stijl-maandblad-voor-de-beeldende-vakken--2ea5e522fbefd7dc4dd15323624d25b0)
- [Wikipedia — De Stijl (reference context)](https://en.wikipedia.org/wiki/De_Stijl)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
