# Y2K Futurism

**Classification:** Interface paradigm · 1999 · iMac colour range
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-y2k.html` · `showroom/daily-y2k.html` · `showroom/archive-y2k.html` · `showroom/system-y2k.html` (all twelve component categories on one page) · `showroom/component-y2k.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.y2k`; canonical composition profile `capsule` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py y2k`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Metallic surfaces, fluid geometry and translucent consumer-electronics forms.

Apple’s specifications for the April 1999 iMac make an excellent shopping list. Strawberry, blueberry, grape, lime and tangerine. Those were the five choices for the colour of the computer.

## Design tokens

Resolved custom properties on `body.y2k`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#a7b3bd` | Page background |
| `--fg` | `#10252a` | Primary text and foreground |
| `--surface` | `#dfe9e8` | Panel / raised surface |
| `--edge` | `#445d62` | Borders, rules, separators |
| `--accent` | `#246061` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Michroma', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#a7b3bd`, `#10252a`, `#246061`, `#dfe9e8`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Space Grotesk stack, text `#10252a` on `#a7b3bd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Michroma | 75px | 500 | 75px | -3px | #10252a |
| `h2` | Space Grotesk | 10.8px | 700 | 16.2px | 0.756px | #10252a |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `.brand` | Michroma | 23.25px | 700 | 36.0375px | 2.79px | #10252a |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `.metric` | Michroma | 120px | 700 | 108px | -8.4px | #10252a |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #10252a |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #10252a |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #10252a |
| `.summary strong` | Michroma | 22.5px | 700 | 34.875px | normal | #10252a |
| `.peak` | Space Grotesk | 16px | 400 | 24.8px | normal | #10252a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 28.47px |
| `.metric` | 120px | 75px | 75px |

### The Daily

Body: `16px/24.8px` Space Grotesk stack, text `#10252a` on `#a7b3bd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Michroma | 75px | 500 | 75px | -3px | #10252a |
| `h2` | Michroma | 36px | 700 | 41.4px | normal | #d4ffff |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `.brand` | Michroma | 23.25px | 700 | 36.0375px | 2.79px | #10252a |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #10252a |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #10252a |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #10252a |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #10252a |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #10252a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 28.47px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Space Grotesk stack, text `#10252a` on `#a7b3bd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Michroma | 75px | 500 | 75px | -3px | #10252a |
| `h2` | Space Grotesk | 10.8px | 700 | 16.2px | 0.756px | #10252a |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `.brand` | Michroma | 23.25px | 700 | 36.0375px | 2.79px | #10252a |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #10252a |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #10252a |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #10252a |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #10252a |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #10252a |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #d4ffff |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 28.47px |

### Design System

Body: `16px/24.8px` Space Grotesk stack, text `#10252a` on `#a7b3bd`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Michroma | 72px | 700 | 73.44px | -2.88px | #10252a |
| `h2` | Michroma | 17.25px | 500 | normal | 1.035px | #10252a |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #10252a |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #10252a |
| `input` | Space Grotesk | 16px | 400 | 24px | normal | #10252a |
| `select` | Space Grotesk | 16px | 400 | normal | normal | #10252a |
| `table` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #10252a |
| `th` | Space Grotesk | 13.5px | 700 | 20.925px | normal | #10252a |
| `td` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #10252a |
| `.badge` | Space Grotesk | 16px | 400 | 24.8px | normal | #10252a |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #10252a |
| `summary` | Space Grotesk | 16px | 400 | 24.8px | normal | #10252a |
| `label` | Space Grotesk | 16px | 400 | 24px | normal | #10252a |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.035px | #10252a |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `capsule` (entry `y2k` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px | flex · padding 12px | flex · padding 12px |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #445d62 | flex · padding 9px 0px 0px · top 1px solid #445d62 | flex · padding 9px 0px 0px · top 1px solid #445d62 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px | flex · padding 12px | flex · padding 12px |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #445d62 | flex · padding 9px 0px 0px · top 1px solid #445d62 | flex · padding 9px 0px 0px · top 1px solid #445d62 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px | flex · padding 12px | flex · padding 12px |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #779c9e | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #779c9e | grid · 1 × 294px · gap 16px · padding 22px 0px · bottom 1px solid #779c9e |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #445d62 | flex · padding 9px 0px 0px · top 1px solid #445d62 | flex · padding 9px 0px 0px · top 1px solid #445d62 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #445d62 · bottom 1px solid #445d62 | padding 15px · top 1px solid #445d62 · bottom 1px solid #445d62 | padding 15px · top 1px solid #445d62 · bottom 1px solid #445d62 |
| `.system-grid` | grid · 3 × 376px · gap 24px | grid · 2 × 340px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 24px | padding 24px 22px | padding 22px |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #445d62 | flex · padding 14px 0px · bottom 1px solid #445d62 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #445d62 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-y2k.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Space Grotesk 16px · #10252a on #dfe9e8 · radius 20px 4px · padding 7.5px 10.5px |
| Actions | `Disabled button` | Space Grotesk 16px · #10252a on #dfe9e8 · radius 20px 4px · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Space Grotesk 16px · #10252a on #dfe9e8 · border 1px solid #445d62 · padding 7.5px 10.5px |
| Selection | `Select` | Space Grotesk 16px · #10252a on #dfe9e8 · border 1px solid #445d62 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Space Grotesk 16px · #10252a on #dfe9e8 · accent-color #246061 |
| Navigation | `Nav button` | Space Grotesk 16px · #ffffff on #246061 · radius 20px 4px · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Space Grotesk 16px · #ffffff on #246061 · radius 20px 4px · padding 7.5px 10.5px |
| Data table | `Table` | Space Grotesk 13.5px · #10252a |
| Data table | `Header cell` | Space Grotesk 13.5px/700 · #10252a · border bottom 1px solid #445d62 · padding 10px 6px |
| Data table | `Body cell` | Space Grotesk 13.5px · #10252a · border bottom 1px solid #445d62 · padding 10px 6px |
| Notification | `Alert panel` | Space Grotesk 16px · #10252a on #dfe9e8 · border 1px solid #445d62 · padding 15px |
| Modal dialog | `Dialog (opened)` | Space Grotesk 16px · #10252a on #dfe9e8 · border 2px solid #445d62 · padding 28px |
| Progress | `Progress bar` | Space Grotesk 16px · #10252a · accent-color #246061 |
| Progress | `Range input` | Space Grotesk 16px · #10252a on #dfe9e8 · border 1px solid #445d62 · accent-color #246061 |
| Status indicators | `Badge` | Space Grotesk 16px · #10252a · border 1px solid #445d62 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Space Grotesk 11.7px · #10252a |
| Disclosure | `Disclosure` | Space Grotesk 16px · #10252a · border bottom 1px solid #445d62 · padding 12px 0px |
| Disclosure | `Summary` | Space Grotesk 16px · #10252a |
| Search | `Search input` | Space Grotesk 16px · #10252a on #dfe9e8 · border 1px solid #445d62 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#246061`, text `#ffffff` | bg `#246061`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#dfe9e8`, text `#10252a` | bg `#dfe9e8`, text `#10252a`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#dfe9e8`, text `#10252a` | bg `#dfe9e8`, text `#10252a`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#dfe9e8`, text `#10252a` | bg `#dfe9e8`, text `#10252a`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#246061`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#246061`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#246061`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#10252a` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#a7b3bd` (light background) — Pulse · The Daily · Archive · Design System.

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

Software becomes an unusual device. Organic housings must still reflow and expose standard labelled controls.

## Visual grammar

Silver capsules, acidic accents and narrow technical lettering frame a central display.

## Interaction

Organic housings must still reflow and expose standard labelled controls. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Reserve unusual geometry for the enclosure around the task. | Clip a field or label to preserve a futuristic outline. |
| Organic housings must still reflow and expose standard labelled controls. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse encloses a primary reading beside a compact control compartment. Archive separates query and records into bounded work areas. The Daily keeps controls around its central reading display.

The Design System page (`showroom/system-y2k.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A distinctive silhouette must yield to reflow on small screens.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-y2k.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 65 |
| Ornamentation | 75 |
| Information density | 75 |
| Physical materiality | 90 |
| Visual expressiveness | 85 |
| Geometric abstraction | 95 |
| Chromatic richness | 50 |

## Sources

- [Consumer Aesthetics Research Institute — Attribution guidelines, Y2K research](https://cari.institute/attribution-guidelines)
- [Apple — Apple Ships 5 Millionth iMac, 2001](https://www.apple.com/newsroom/2001/04/19Apple-Ships-5-Millionth-iMac/)
- [Wikipedia — Y2K aesthetic (reference context)](https://en.wikipedia.org/wiki/Y2K_aesthetic)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
