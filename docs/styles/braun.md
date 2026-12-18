# Braun Functionalism

**Classification:** Design tradition · 1956 · SK 4 radio and record player
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-braun.html` · `showroom/daily-braun.html` · `showroom/archive-braun.html` · `showroom/system-braun.html` (all twelve component categories on one page) · `showroom/component-braun.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.braun`; canonical composition profile `instrument` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py braun`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A pale housing, recessed displays and paired keys distinguish what you read from what you can change.

On a Braun calculator, the eye goes to the display and the fingers go to the keys. That division of labour is the starting point for our software specimens. Even on a flat screen, the shape and position of a control can tell you what you can change.

## Design tokens

Resolved custom properties on `body.braun`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `braun.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eaeae3` | Page background |
| `--fg` | `#252722` | Primary text and foreground |
| `--surface` | `#f1f1eb` | Panel / raised surface |
| `--edge` | `#b8bab1` | Borders, rules, separators |
| `--accent` | `#ce4d20` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#185579` | Keyboard focus ring colour |
| `--font` | `"Helvetica Neue",Helvetica,Arial,sans-serif` | Body font stack |
| `--font-display` | `"Helvetica Neue",Helvetica,Arial,sans-serif` | Display / heading font stack |
| `--enamel` | `#eaeae3` | Style-specific token |
| `--grain` | `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23777777' filter='url(%23n)' opacity='.16' d='M0 0h180v180H0z'/%3E%3C/svg%3E")` | Style-specific token |
| `--green` | `#597651` | Style-specific token |
| `--ink` | `#252722` | Style-specific token |
| `--line` | `#b8bab1` | Style-specific token |
| `--muted` | `#62645e` | Style-specific token |
| `--orange` | `#ce4d20` | Style-specific token |
| `--sans` | `"Helvetica Neue",Helvetica,Arial,sans-serif` | Style-specific token |
| `--screen` | `#292e2d` | Style-specific token |
| `--screen-ink` | `#f0f0df` | Style-specific token |

**Palette:** `#e3dfd4`, `#272b29`, `#b34b12`, `#f4f1e9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Helvetica Neue stack, text `#252722` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 35px | 750 | 31.5px | -2.625px | #252722 |
| `h2` | Helvetica Neue | 14px | 650 | 15.4px | 0.07px | #252722 |
| `p` | Helvetica Neue | 17px | 500 | 24.65px | normal | #252722 |
| `.index` | Helvetica Neue | 10px | 500 | 14.5px | 0.8px | #62645e |
| `.sectionhead h2` | Helvetica Neue | 14px | 650 | 15.4px | 0.07px | #252722 |
| `button` | Helvetica Neue | 13px | 550 | 13px | 0.39px | #ffffff |
| `table` | Helvetica Neue | 12px | 400 | 17.4px | normal | #42483f |
| `th` | Helvetica Neue | 12px | 700 | 17.4px | normal | #42483f |
| `td` | Helvetica Neue | 12px | 400 | 17.4px | normal | #42483f |
| `summary` | Helvetica Neue | 12px | 400 | 17.4px | normal | #42483f |
| `.notice` | Helvetica Neue | 12px | 400 | 17.4px | normal | #252722 |
| `.peak` | Helvetica Neue | 15px | 400 | 21.75px | normal | #f0f0df |
| `.notice strong` | Helvetica Neue | 12px | 650 | 17.4px | normal | #a33c18 |
| `.reset` | Helvetica Neue | 12px | 400 | 17.4px | normal | #41473e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `button` | 13px | 13px | 12px |

### The Daily

Body: `15px/21.75px` Helvetica Neue stack, text `#252722` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 35px | 750 | 31.5px | -2.1px | #252722 |
| `h2` | Helvetica Neue | 14px | 650 | 15.4px | 0.07px | #252722 |
| `p` | Helvetica Neue | 49px | 400 | 49px | -2.695px | #f0f0df |
| `.index` | Helvetica Neue | 10px | 500 | 14.5px | 0.8px | #62645e |
| `.sectionhead h2` | Helvetica Neue | 14px | 650 | 15.4px | 0.07px | #252722 |
| `button` | Helvetica Neue | 12px | 400 | 14.4px | 0.36px | #252722 |
| `input` | Helvetica Neue | 12px | 400 | 17.4px | normal | #252722 |
| `select` | Helvetica Neue | 12px | 400 | normal | normal | #252722 |
| `label` | Helvetica Neue | 12px | 400 | 17.4px | normal | #252722 |
| `.reset` | Helvetica Neue | 12px | 400 | 17.4px | normal | #41473e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 35px | 25px | 25px |
| `p` | 49px | 39px | 42px |

### Archive

Body: `15px/21.75px` Helvetica Neue stack, text `#252722` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 35px | 750 | 31.5px | -2.1px | #252722 |
| `h2` | Helvetica Neue | 14px | 650 | 15.4px | 0.07px | #252722 |
| `p` | Helvetica Neue | 10.2px | 700 | 14.79px | 0.816px | #252722 |
| `.kicker` | Helvetica Neue | 10.2px | 700 | 14.79px | 0.816px | #252722 |
| `.index` | Helvetica Neue | 10px | 500 | 14.5px | 0.8px | #62645e |
| `.sectionhead h2` | Helvetica Neue | 14px | 650 | 15.4px | 0.07px | #252722 |
| `button` | Helvetica Neue | 12px | 400 | 14.4px | 0.36px | #252722 |
| `input` | Helvetica Neue | 12px | 400 | 17.4px | normal | #252722 |
| `select` | Helvetica Neue | 12px | 400 | normal | normal | #252722 |
| `label` | Helvetica Neue | 12px | 400 | 17.4px | normal | #252722 |
| `.notice` | Helvetica Neue | 14px | 400 | 20.3px | normal | #f0f0df |
| `.reset` | Helvetica Neue | 12px | 400 | 17.4px | normal | #41473e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 35px | 25px | 25px |

### Design System

Body: `15px/21.75px` Helvetica Neue stack, text `#252722` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Helvetica Neue | 35px | 750 | 31.5px | -2.1px | #252722 |
| `h2` | Helvetica Neue | 14px | 650 | 15.4px | normal | #252722 |
| `p` | Helvetica Neue | 12px | 400 | 18px | normal | #f0f0df |
| `.index` | Helvetica Neue | 10px | 500 | 14.5px | 0.8px | #62645e |
| `.sectionhead h2` | Helvetica Neue | 14px | 650 | 15.4px | normal | #252722 |
| `button` | Helvetica Neue | 12px | 400 | 14.4px | 0.36px | #252722 |
| `input` | Helvetica Neue | 12px | 400 | 18px | normal | #252722 |
| `select` | Helvetica Neue | 12px | 400 | normal | normal | #252722 |
| `table` | Helvetica Neue | 13px | 400 | 18.85px | normal | #252722 |
| `th` | Helvetica Neue | 13px | 700 | 18.85px | normal | #252722 |
| `td` | Helvetica Neue | 13px | 400 | 18.85px | normal | #252722 |
| `.badge` | Helvetica Neue | 12px | 400 | 17.4px | normal | #252722 |
| `.state` | Helvetica Neue | 11.7px | 400 | 16.965px | normal | #252722 |
| `summary` | Helvetica Neue | 15px | 400 | 21.75px | normal | #252722 |
| `label` | Helvetica Neue | 12px | 400 | 18px | normal | #252722 |
| `.reset` | Helvetica Neue | 12px | 400 | 17.4px | normal | #41473e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 35px | 25px | 25px |

All five Braun entries load `assets/braun.css` last and uses `braunPulse()` in `assets/apps.js`. The supplied enamel housing, recessed dark energy display, humidity scale, round unit/period keys and service lamps replace its former instrument deck. Helvetica system typography follows the reference. Archive uses a ruled record register beside a dark inspection display. The Daily places edition controls and a recessed count readout beside a continuous reading surface. Design System and standalone components use numbered ruled modules, tactile keys and recessed feedback windows. The neutral navigation stays outside the instrument. All textures and service symbols come from the supplied HTML; no new external assets are loaded.
The shared twelve-reading daily and weekly arrays, rounded Fahrenheit readout, reset and comparison action contracts are retained. The weekly view is explicitly an illustrative sample, rather than the supplied seven-day series. Exact readings derive from the same array as the chart. The nearest contrast is Olivetti: compare the same Pulse unit/period task to see Braun’s separated readouts and physical key plate.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `instrument` (entry `braun` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 17px · bottom 1px solid #b8bab1 |
| `.identity` | flex | flex | block flow |
| `.weather` | flex | flex | flex |
| `.energy` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 17px · bottom 1px solid #b8bab1 |
| `.identity` | flex | flex | block flow |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 17px · bottom 1px solid #b8bab1 |
| `.identity` | flex | flex | block flow |
| `.data-row` | flex · padding 18px 0px · bottom 1px solid #b8bab1 | flex · padding 18px 0px · bottom 1px solid #b8bab1 | flex · padding 18px 0px · bottom 1px solid #b8bab1 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 23px · bottom 1px solid #b8bab1 | flex · padding 0px 0px 17px · bottom 1px solid #b8bab1 |
| `.identity` | flex | flex | block flow |
| `.panel` | block flow | block flow | block flow |
| `.component-demo` | padding 24px 0px · bottom 1px solid #b8bab1 | padding 24px 0px · bottom 1px solid #b8bab1 | padding 24px 0px · bottom 1px solid #b8bab1 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-braun.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Helvetica Neue 12px · #252722 · image data:image/svg+xml texture (inline) · border 1px solid #9a9f95 · radius 22px · padding 10px 17px · shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset |
| Actions | `Disabled button` | Helvetica Neue 12px · #252722 · image data:image/svg+xml texture (inline) · border 1px solid #9a9f95 · radius 22px · padding 10px 17px · shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset · opacity 0.55 |
| Form validation | `Text input` | Helvetica Neue 12px · #252722 on #f5f5ee · border 1px solid #969c90 · radius 3px · padding 9px 10px · shadow rgba(52, 58, 49, 0.133) 0px 1px 3px 0px inset |
| Selection | `Select` | Helvetica Neue 12px · #252722 on #f5f5ee · border 1px solid #969c90 · radius 3px · padding 9px 10px · shadow rgba(52, 58, 49, 0.133) 0px 1px 3px 0px inset |
| Binary state | `Checkbox` | Helvetica Neue 12px · #252722 on #f1f1eb · accent-color #ce4d20 |
| Navigation | `Nav button` | Helvetica Neue 12px · #ffffff · image linear-gradient(155deg, rgb(81, 86, 78), rgb(48, 53, 47)) · border 1px solid #30352f · radius 22px · padding 10px 17px · shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset |
| Navigation | `Pressed nav button` | Helvetica Neue 12px · #ffffff · image linear-gradient(155deg, rgb(81, 86, 78), rgb(48, 53, 47)) · border 1px solid #30352f · radius 22px · padding 10px 17px · shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset |
| Data table | `Table` | Helvetica Neue 13px · #252722 |
| Data table | `Header cell` | Helvetica Neue 13px/700 · #252722 · border bottom 1px solid #b8bab1 · padding 10px 6px |
| Data table | `Body cell` | Helvetica Neue 13px · #252722 · border bottom 1px solid #b8bab1 · padding 10px 6px |
| Notification | `Alert panel` | Helvetica Neue 15px · #252722 |
| Modal dialog | `Dialog (opened)` | Helvetica Neue 15px · #252722 on #eaeae3 · border 1px solid #969c90 · radius 7px · padding 26px |
| Progress | `Progress bar` | Helvetica Neue 12px · #252722 · accent-color #597651 |
| Progress | `Range input` | Helvetica Neue 12px · #252722 on #f1f1eb · border 1px solid #b8bab1 · accent-color #ce4d20 |
| Status indicators | `Badge` | Helvetica Neue 12px · #252722 · border 1px solid #b8bab1 · padding 5px 8px |
| Status indicators | `Status indicator` | Helvetica Neue 11.7px · #252722 |
| Disclosure | `Disclosure` | Helvetica Neue 15px · #252722 · border bottom 1px solid #b8bab1 · padding 12px 0px |
| Disclosure | `Summary` | Helvetica Neue 15px · #252722 |
| Search | `Search input` | Helvetica Neue 12px · #252722 on #f5f5ee · border 1px solid #969c90 · radius 3px · padding 9px 10px · shadow rgba(52, 58, 49, 0.133) 0px 1px 3px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button.round` “°C” | `#185579` solid 2px, offset 5px |
| Pulse | `button.round` “°F” | `#185579` solid 2px, offset 5px |
| The Daily | `input` “” | `#185579` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#185579` solid 3px, offset 4px |
| Archive | `input` “” | `#185579` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#185579` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#185579` solid 2px, offset 5px |
| Design System | `a` “02 Form validation” | `#185579` solid 2px, offset 5px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button.round` “°C” | bg `transparent`, text `#ffffff`, shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset, rgba(255, 255, 255, …, image data:image/svg+xml texture (inline) | bg `transparent`, text `#ffffff`, shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset, rgba(255, 255, 255, …, image data:image/svg+xml texture (inline), filter brightness(0.96) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#252722`, shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset, image data:image/svg+xml texture (inline) | bg `transparent`, text `#252722`, shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset, image data:image/svg+xml texture (inline), filter brightness(0.96) |
| Archive | `button` “Show saved” | bg `transparent`, text `#252722`, shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset, image data:image/svg+xml texture (inline) | bg `transparent`, text `#252722`, shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset, image data:image/svg+xml texture (inline), filter brightness(0.96) |
| Design System | `button` “Continue” | bg `transparent`, text `#252722`, shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset, image data:image/svg+xml texture (inline) | bg `transparent`, text `#252722`, shadow rgba(68, 68, 68, 0.267) 0px 2px 2px 0px, #ffffff 0px 1px 0px 0px inset, image data:image/svg+xml texture (inline), filter brightness(0.96) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button.round` “°C” | bg `transparent`, text `#ffffff`, shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset, rgba(255, 255, 255, …, image data:image/svg+xml texture (inline), `::after` text marker "" |
| Pulse | `button.round` “Day” | bg `transparent`, text `#ffffff`, shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset, rgba(255, 255, 255, …, image data:image/svg+xml texture (inline), `::after` text marker "" |
| Design System | `button` “Overview” | bg `transparent`, text `#ffffff`, shadow rgba(17, 17, 17, 0.467) 0px 1px 2px 0px inset, image linear-gradient(155deg, rgb(81, 86, 78), rgb(48, 53, 47)), marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#252722` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 197 elements transition, 0 animate.
- **The Daily:** 0 of 62 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 168 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

A tool explains its own use. Distinguish a read-only instrument from a movable control.

## Visual grammar

A pale chassis separates large readouts from a compact bank of dark controls.

## Interaction

Distinguish a read-only instrument from a movable control. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Separate readouts from the keys that change their interpretation. | Decorate a display with a knob that cannot be operated. |
| Distinguish a read-only instrument from a movable control. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates an instrument readout from a measurement and status bank. Archive places query keys beside a recessed results well. The Daily separates selection controls from its reading display.

The Design System page (`showroom/system-braun.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A restrained finish still needs strong focus and selected states; tactile shading is insufficient.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-braun.html`) render and reset without errors.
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
| Ornamentation | 40 |
| Information density | 65 |
| Physical materiality | 90 |
| Visual expressiveness | 45 |
| Geometric abstraction | 60 |
| Chromatic richness | 25 |

## Sources

- [Vitsœ — Dieter Rams: good design](https://www.vitsoe.com/us/about/good-design)
- [Wikipedia — Dieter Rams (reference context)](https://en.wikipedia.org/wiki/Dieter_Rams)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
