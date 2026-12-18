# Olivetti Modernism

**Classification:** Design tradition · 1968 · Valentine typewriter design
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-olivetti.html` · `showroom/daily-olivetti.html` · `showroom/archive-olivetti.html` · `showroom/system-olivetti.html` (all twelve component categories on one page) · `showroom/component-olivetti.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.olivetti`; canonical composition profile `writing` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py olivetti`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Italian office-machine design, humanist typography and restrained industrial detailing.

A contemporary software interpretation. The office machine has a human scale. An amber moulded housing separates tactile operator keys from a cream paper report.

## Design tokens

Resolved custom properties on `body.olivetti`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `olivetti.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#ece5d9` | Page background |
| `--fg` | `#30291f` | Primary text and foreground |
| `--surface` | `#f8f2e4` | Panel / raised surface |
| `--edge` | `#b47a34` | Borders, rules, separators |
| `--accent` | `#a63828` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff8e9` | Text/icon colour on accent fills |
| `--focus` | `#214e75` | Keyboard focus ring colour |
| `--font` | `"Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif` | Body font stack |
| `--font-display` | `"Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif` | Display / heading font stack |
| `--font-mono` | `"Courier New",monospace` | Monospace stack |
| `--amber` | `#e5a84e` | Style-specific token |
| `--blue` | `#355c7c` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='170' height='170'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.79' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%2377634e' opacity='.18' filter='url(%23n)' d='M0 0h170v170H0z'/%3E%3C/svg%3E")` | Style-specific token |
| `--green` | `#416c62` | Style-specific token |
| `--ink` | `#30291f` | Style-specific token |
| `--mono` | `"Courier New",monospace` | Style-specific token |
| `--muted` | `#66594a` | Style-specific token |
| `--paper` | `#f8f2e4` | Style-specific token |
| `--red` | `#a63828` | Style-specific token |
| `--rubber` | `#dba052` | Style-specific token |
| `--rule` | `#c9bdab` | Style-specific token |
| `--sans` | `"Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif` | Style-specific token |

**Palette:** `#ece5d9`, `#283933`, `#ae2e24`, `#faf4e9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Avenir Next stack, text `#30291f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 63px | 800 | 56.7px | -5.355px | #30291f |
| `h2` | Avenir Next | 11px | 700 | 16.5px | 1.1px | #30291f |
| `p` | Avenir Next | 20px | 500 | 29px | -0.4px | #30291f |
| `button` | Avenir Next | 15px | 650 | 18px | normal | #fff8e9 |
| `table` | Courier New | 13px | 400 | normal | normal | #30291f |
| `th` | Courier New | 13px | 700 | normal | normal | #30291f |
| `td` | Courier New | 13px | 400 | normal | normal | #30291f |
| `summary` | Avenir Next | 12px | 600 | 17.4px | normal | #5a4c3a |
| `.notice` | Avenir Next | 12px | 400 | 17.4px | normal | #30291f |
| `.peak` | Avenir Next | 15px | 400 | 21.75px | normal | #30291f |
| `.chart-note` | Courier New | 11px | 400 | 14.3px | normal | #66594a |
| `.notice strong` | Avenir Next | 12px | 700 | 17.4px | normal | #873124 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 63px | 39px | 39px |

### The Daily

Body: `15px/21.75px` Avenir Next stack, text `#30291f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 48px | 800 | 43.2px | -3.36px | #30291f |
| `h2` | Avenir Next | 11px | 700 | 16.5px | 1.1px | #30291f |
| `p` | Courier New | 13px | 400 | 19.5px | normal | #30291f |
| `button` | Avenir Next | 12px | 400 | 14.4px | normal | #30291f |
| `input` | Avenir Next | 12px | 600 | 17.4px | normal | #30291f |
| `select` | Avenir Next | 12px | 600 | normal | normal | #30291f |
| `label` | Avenir Next | 12px | 600 | 17.4px | normal | #30291f |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 48px | 30px | 40px |

### Archive

Body: `15px/21.75px` Avenir Next stack, text `#30291f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 48px | 800 | 43.2px | -3.36px | #30291f |
| `h2` | Avenir Next | 11px | 700 | 16.5px | 1.1px | #30291f |
| `p` | Avenir Next | 12px | 400 | 17.4px | normal | #30291f |
| `.kicker` | Courier New | 11px | 400 | 16.5px | normal | #30291f |
| `button` | Avenir Next | 12px | 400 | 14.4px | normal | #30291f |
| `input` | Avenir Next | 12px | 600 | 17.4px | normal | #30291f |
| `select` | Avenir Next | 12px | 600 | normal | normal | #30291f |
| `label` | Avenir Next | 12px | 600 | 17.4px | normal | #30291f |
| `.notice` | Avenir Next | 12px | 400 | 17.4px | normal | #30291f |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 48px | 30px | 40px |

### Design System

Body: `15px/21.75px` Avenir Next stack, text `#30291f` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Avenir Next | 48px | 800 | 43.2px | -3.36px | #30291f |
| `h2` | Avenir Next | 19px | 650 | 20.9px | -0.57px | #30291f |
| `p` | Courier New | 12px | 400 | 18px | normal | #30291f |
| `button` | Avenir Next | 12px | 600 | 14.4px | normal | #30291f |
| `input` | Avenir Next | 13px | 400 | 19.5px | normal | #30291f |
| `select` | Avenir Next | 13px | 400 | normal | normal | #30291f |
| `table` | Courier New | 12px | 400 | 18px | normal | #30291f |
| `th` | Courier New | 12px | 700 | 18px | normal | #30291f |
| `td` | Courier New | 12px | 400 | 18px | normal | #30291f |
| `.badge` | Courier New | 12px | 400 | normal | normal | #30291f |
| `.state` | Avenir Next | 11.7px | 400 | 16.965px | normal | #30291f |
| `summary` | Avenir Next | 15px | 400 | 21.75px | normal | #30291f |
| `label` | Avenir Next | 13px | 400 | 19.5px | normal | #30291f |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 48px | 30px | 40px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `writing` (entry `olivetti` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 17px · bottom 1px solid rgba(149, 104, 47, 0.4) |
| `.weather` | padding 27px 0px 24px | padding 27px 0px 24px | padding 21px 0px |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 17px · bottom 1px solid rgba(149, 104, 47, 0.4) |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 17px · bottom 1px solid rgba(149, 104, 47, 0.4) |
| `.data-row` | flex · padding 19px 0px · bottom 1px solid #c9bdab | flex · padding 19px 0px · bottom 1px solid #c9bdab | flex · padding 19px 0px · bottom 1px solid #c9bdab |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 22px · bottom 1px solid rgba(149, 104, 47, 0.4) | flex · padding 0px 0px 17px · bottom 1px solid rgba(149, 104, 47, 0.4) |
| `.panel` | block flow | block flow | block flow |
| `.component-demo` | padding 0px 0px 24px · bottom 1px dashed #aa9b85 | padding 0px 0px 24px · bottom 1px dashed #aa9b85 | padding 0px 0px 24px · bottom 1px dashed #aa9b85 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-olivetti.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Avenir Next 12px · #30291f · image data:image/svg+xml texture (inline) · border 1px solid #a57134 · radius 25px · padding 10px 15px · shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0px 1px 2px 0px inset |
| Actions | `Disabled button` | Avenir Next 12px · #30291f · image data:image/svg+xml texture (inline) · border 1px solid #a57134 · radius 25px · padding 10px 15px · shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0px 1px 2px 0px inset · opacity 0.55 |
| Form validation | `Text input` | Avenir Next 13px · #30291f on #f8e6c6 · border 1px solid #a57134 · radius 6px · padding 9px 10px · shadow rgba(131, 87, 37, 0.133) 0px 2px 3px 0px inset |
| Selection | `Select` | Avenir Next 13px · #30291f on #f8e6c6 · border 1px solid #a57134 · radius 6px · padding 9px 10px · shadow rgba(131, 87, 37, 0.133) 0px 2px 3px 0px inset |
| Binary state | `Checkbox` | Avenir Next 13px · #30291f on #f8f2e4 · accent-color #a63828 |
| Navigation | `Nav button` | Avenir Next 12px · #fff8e9 · image linear-gradient(145deg, rgb(84, 119, 106), rgb(65, 98, 84)) · border 1px solid #3e5a4d · radius 25px · padding 10px 15px · shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0px 1px 2px 0px inset |
| Navigation | `Pressed nav button` | Avenir Next 12px · #fff8e9 · image linear-gradient(145deg, rgb(84, 119, 106), rgb(65, 98, 84)) · border 1px solid #3e5a4d · radius 25px · padding 10px 15px · shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0px 1px 2px 0px inset |
| Data table | `Table` | Courier New 12px · #30291f |
| Data table | `Header cell` | Courier New 12px/700 · #30291f · border bottom 1px solid #c9bdab · padding 8px 4px |
| Data table | `Body cell` | Courier New 12px · #30291f · border bottom 1px solid #c9bdab · padding 8px 4px |
| Notification | `Alert panel` | Avenir Next 15px · #30291f |
| Modal dialog | `Dialog (opened)` | Avenir Next 15px · #30291f on #f8f2e4 · border 1px solid #a57134 · radius 12px · padding 25px |
| Progress | `Progress bar` | Avenir Next 13px · #30291f · accent-color #416c62 |
| Progress | `Range input` | Avenir Next 13px · #30291f on #f8f2e4 · border 1px solid #b47a34 · accent-color #a63828 |
| Status indicators | `Badge` | Courier New 12px · #30291f · border 1px solid #c9bdab · padding 5px 8px |
| Status indicators | `Status indicator` | Avenir Next 11.7px · #30291f |
| Disclosure | `Disclosure` | Avenir Next 15px · #30291f · border bottom 1px solid #b47a34 · padding 12px 0px |
| Disclosure | `Summary` | Avenir Next 15px · #30291f |
| Search | `Search input` | Avenir Next 13px · #30291f on #f8e6c6 · border 1px solid #a57134 · radius 6px · padding 9px 10px · shadow rgba(131, 87, 37, 0.133) 0px 2px 3px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.key` “°C” | `#214e75` solid 3px, offset 4px |
| Pulse | `button.key` “°F” | `#214e75` solid 3px, offset 4px |
| The Daily | `input` “” | `#214e75` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#214e75` solid 3px, offset 4px |
| Archive | `input` “” | `#214e75` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#214e75` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#214e75` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#214e75` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.key` “°C” | bg `transparent`, text `#fff8e9`, shadow rgba(129, 83, 33, 0.565) 0px 2px 1px 0px, rgba(192, 205, 179, 0.37)…, image data:image/svg+xml texture (inline) | bg `transparent`, text `#fff8e9`, shadow rgba(129, 83, 33, 0.565) 0px 2px 1px 0px, rgba(192, 205, 179, 0.37)…, image data:image/svg+xml texture (inline), filter brightness(1.05) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#30291f`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image data:image/svg+xml texture (inline) | bg `transparent`, text `#30291f`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image data:image/svg+xml texture (inline), filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#30291f`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image data:image/svg+xml texture (inline) | bg `transparent`, text `#30291f`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image data:image/svg+xml texture (inline), filter brightness(0.93) |
| Design System | `button.action` “Reset components” | bg `transparent`, text `#30291f`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image data:image/svg+xml texture (inline) | bg `transparent`, text `#30291f`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image data:image/svg+xml texture (inline), filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.key` “°C” | bg `transparent`, text `#fff8e9`, shadow rgba(129, 83, 33, 0.565) 0px 2px 1px 0px, rgba(192, 205, 179, 0.37)…, image data:image/svg+xml texture (inline), marker none |
| Pulse | `button.key long` “Today” | bg `transparent`, text `#fff8e9`, shadow rgba(129, 83, 33, 0.565) 0px 2px 1px 0px, rgba(192, 205, 179, 0.37)…, image data:image/svg+xml texture (inline), marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#fff8e9`, shadow rgba(153, 96, 43, 0.5) 0px 2px 1px 0px, rgba(255, 226, 173, 0.62) 0…, image linear-gradient(145deg, rgb(84, 119, 106), rgb(65, 98, 84)), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#30291f` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 4 of 217 elements transition, 0 animate.
- **The Daily:** 0 of 64 elements transition, 0 animate.
- **Archive:** 0 of 89 elements transition, 0 animate.
- **Design System:** 0 of 178 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The office machine has a human scale. Give document content more space than the machinery around it.

## Visual grammar

An amber moulded housing separates tactile operator keys from a cream paper report.

## Interaction

Give document content more space than the machinery around it. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Give the document more room than its utility controls. | Imitate a typewriter keyboard that serves no application task. |
| Give document content more space than the machinery around it. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs weather and operator keys with a paper energy report. Archive puts query and inspection controls beside a printed record register. The Daily presents its edition on a paper reading surface. Design System pairs a numbered index with twelve working control studies.

The Design System page (`showroom/system-olivetti.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A machine metaphor can become cumbersome when search and selection need many controls.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-olivetti.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 20 |
| Information density | 60 |
| Physical materiality | 55 |
| Visual expressiveness | 50 |
| Geometric abstraction | 50 |
| Chromatic richness | 25 |

## Sources

- [MoMA — Ettore Sottsass and Perry King, Valentine Portable Typewriter](https://www.moma.org/collection/works/4576)
- [Design Museum — Ettore Sottsass and Olivetti](https://designmuseum.org/designers/ettore-sottsass)
- [Wikipedia — Olivetti (reference context)](https://en.wikipedia.org/wiki/Olivetti)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
