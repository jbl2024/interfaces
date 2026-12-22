# Mechanical Digitalism

**Classification:** Original study · Original Interfaces study
**Family:** Original Studies · **Collections:** Original Studies
**Specimens:** `showroom/pulse-mechanical-digitalism.html` · `showroom/daily-mechanical-digitalism.html` · `showroom/archive-mechanical-digitalism.html` · `showroom/system-mechanical-digitalism.html` (all twelve component categories on one page) · `showroom/component-mechanical-digitalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.mechanical-digitalism`; canonical composition profile `workstation` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py mechanical-digitalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A slider and a gauge share a scale on a cream instrument panel.

To enter 149 on a Curta calculator, start with the 9. Pull the first knob all the way down, set the next two to 4 and 1, then read the number back from left to right. There is still time to catch a mistake. You haven’t turned the handle yet.

## Design tokens

Resolved custom properties on `body.mechanical-digitalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#3b4240` | Page background |
| `--fg` | `#efe4c5` | Primary text and foreground |
| `--surface` | `#4c5550` | Panel / raised surface |
| `--edge` | `#939f8d` | Borders, rules, separators |
| `--accent` | `#e6b16a` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#3b4240`, `#efe4c5`, `#e6b16a`, `#4c5550`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Barlow Condensed stack, text `#efe4c5` on `#3b4240`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 64.5px | 500 | 67.725px | -1.6125px | #efe4c5 |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 1.944px | #efe4c5 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `.brand` | ui-monospace | 18px | 700 | normal | 1.8px | #efe4c5 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `.metric` | IBM Plex Mono | 112.5px | 500 | 123.75px | -8.4375px | #2d382e |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #263126 |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #efe4c5 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #efe4c5 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #efe4c5 |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #2d382e |
| `.peak` | Barlow Condensed | 16px | 400 | 24.8px | normal | #2d382e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 39px | 37.5px |
| `.metric` | 112.5px | 67.5px | 67.5px |

### The Daily

Body: `16px/24.8px` Barlow Condensed stack, text `#efe4c5` on `#3b4240`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 64.5px | 500 | 67.725px | -1.6125px | #efe4c5 |
| `h2` | Barlow Condensed | 36px | 700 | 41.4px | normal | #2d382e |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `.brand` | ui-monospace | 18px | 700 | normal | 1.8px | #efe4c5 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #263126 |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #efe4c5 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #efe4c5 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #efe4c5 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #efe4c5 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 39px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Barlow Condensed stack, text `#efe4c5` on `#3b4240`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 64.5px | 500 | 67.725px | -1.6125px | #efe4c5 |
| `h2` | Barlow Condensed | 10.8px | 700 | 16.2px | 1.944px | #efe4c5 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `.brand` | ui-monospace | 18px | 700 | normal | 1.8px | #efe4c5 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #263126 |
| `input` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #efe4c5 |
| `select` | Barlow Condensed | 11.25px | 400 | normal | normal | #efe4c5 |
| `label` | Barlow Condensed | 11.25px | 400 | 17.4375px | normal | #efe4c5 |
| `.footer` | Barlow Condensed | 10.8px | 400 | 16.74px | normal | #efe4c5 |
| `.notice` | Barlow Condensed | 12px | 400 | 18.6px | normal | #2d382e |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 64.5px | 39px | 37.5px |

### Design System

Body: `16px/24.8px` Barlow Condensed stack, text `#efe4c5` on `#3b4240`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Barlow Condensed | 72px | 700 | 73.44px | -2.88px | #efe4c5 |
| `h2` | IBM Plex Mono | 12.75px | 500 | normal | 1.275px | #efe4c5 |
| `p` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `.kicker` | Barlow Condensed | 10.2px | 700 | 15.81px | 0.816px | #efe4c5 |
| `button` | Barlow Condensed | 16px | 400 | 24.8px | normal | #263126 |
| `input` | Barlow Condensed | 16px | 400 | 24px | normal | #2d382e |
| `select` | Barlow Condensed | 16px | 400 | normal | normal | #2d382e |
| `table` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #2d382e |
| `th` | Barlow Condensed | 13.5px | 700 | 20.925px | normal | #2d382e |
| `td` | Barlow Condensed | 13.5px | 400 | 20.925px | normal | #2d382e |
| `.badge` | Barlow Condensed | 16px | 400 | 24.8px | normal | #2d382e |
| `.state` | Barlow Condensed | 11.7px | 400 | 18.135px | normal | #2d382e |
| `summary` | Barlow Condensed | 16px | 400 | 24.8px | normal | #2d382e |
| `label` | Barlow Condensed | 16px | 400 | 24px | normal | #2d382e |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | 1.275px | #efe4c5 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `workstation` (entry `mechanical-digitalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #939f8d | flex · padding 12px 0px · bottom 1px solid #939f8d | flex · padding 12px 0px · bottom 1px solid #939f8d |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #939f8d | flex · padding 9px 0px 0px · top 1px solid #939f8d | flex · padding 9px 0px 0px · top 1px solid #939f8d |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #939f8d | flex · padding 12px 0px · bottom 1px solid #939f8d | flex · padding 12px 0px · bottom 1px solid #939f8d |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #939f8d | flex · padding 9px 0px 0px · top 1px solid #939f8d | flex · padding 9px 0px 0px · top 1px solid #939f8d |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #939f8d | flex · padding 12px 0px · bottom 1px solid #939f8d | flex · padding 12px 0px · bottom 1px solid #939f8d |
| `.data-row` | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #939f8d | grid · 2 tracks · gap 16px · padding 16px 0px · bottom 1px solid #939f8d | grid · 1 × 292px · gap 16px · padding 22px 0px · bottom 1px solid #939f8d |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #939f8d | flex · padding 9px 0px 0px · top 1px solid #939f8d | flex · padding 9px 0px 0px · top 1px solid #939f8d |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #a6ad94 · bottom 1px solid #a6ad94 | padding 15px · top 1px solid #a6ad94 · bottom 1px solid #a6ad94 | padding 15px · top 1px solid #a6ad94 · bottom 1px solid #a6ad94 |
| `.system-grid` | grid · 3 tracks · gap 25px | grid · 2 × 332px · gap 24px | grid · 1 × 356px · gap 28px |
| `.component-demo` | padding 24px | padding 24px 22px | padding 22px |
| `.reference-index` | flex · padding 18px | flex · padding 18px | grid · 2 × 167px · gap 16px · padding 16px 0px |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-mechanical-digitalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Barlow Condensed 16px · #263126 on #c7c9b5 · padding 7.5px 10.5px |
| Actions | `Disabled button` | Barlow Condensed 16px · #263126 on #c7c9b5 · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Barlow Condensed 16px · #2d382e on #f8efd5 · border 1px solid #939f8d · padding 7.5px 10.5px |
| Selection | `Select` | Barlow Condensed 16px · #2d382e on #f8efd5 · border 1px solid #939f8d · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Barlow Condensed 16px · #2d382e on #f8efd5 · accent-color #e6b16a |
| Navigation | `Nav button` | Barlow Condensed 16px · #111820 on #e6b16a · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Barlow Condensed 16px · #111820 on #e6b16a · padding 7.5px 10.5px |
| Data table | `Table` | Barlow Condensed 13.5px · #2d382e |
| Data table | `Header cell` | Barlow Condensed 13.5px/700 · #2d382e · border bottom 1px solid #939f8d · padding 10px 6px |
| Data table | `Body cell` | Barlow Condensed 13.5px · #2d382e · border bottom 1px solid #939f8d · padding 10px 6px |
| Notification | `Alert panel` | Barlow Condensed 16px · #2d382e on #efe4c5 · border 1px solid #a6ad94 · padding 15px |
| Modal dialog | `Dialog (opened)` | Barlow Condensed 16px · #efe4c5 on #4c5550 · border 2px solid #939f8d · padding 28px |
| Progress | `Progress bar` | Barlow Condensed 16px · #2d382e · accent-color #e6b16a |
| Progress | `Range input` | Barlow Condensed 16px · #2d382e on #f8efd5 · border 1px solid #939f8d · accent-color #e6b16a |
| Status indicators | `Badge` | Barlow Condensed 16px · #2d382e · border 1px solid #939f8d · padding 4.5px 9px |
| Status indicators | `Status indicator` | Barlow Condensed 11.7px · #2d382e |
| Disclosure | `Disclosure` | Barlow Condensed 16px · #2d382e · border bottom 1px solid #939f8d · padding 12px 0px |
| Disclosure | `Summary` | Barlow Condensed 16px · #2d382e |
| Search | `Search input` | Barlow Condensed 16px · #2d382e on #f8efd5 · border 1px solid #939f8d · padding 7.5px 10.5px |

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
| Pulse | `button` “Hide travel notice” | bg `#c7c9b5`, text `#263126` | bg `#c7c9b5`, text `#263126`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#c7c9b5`, text `#263126` | bg `#c7c9b5`, text `#263126`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#c7c9b5`, text `#263126` | bg `#c7c9b5`, text `#263126`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#c7c9b5`, text `#263126` | bg `#c7c9b5`, text `#263126`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#e6b16a`, text `#111820`, marker none |
| Pulse | `button` “Today” | bg `#e6b16a`, text `#111820`, marker none |
| Design System | `button` “Overview” | bg `#e6b16a`, text `#111820`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#263126` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#3b4240` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 83 elements transition, 0 animate.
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

Keep the setting and its effect within one glance. Try changing the value by the smallest possible amount.

## Visual grammar

Inset cream surfaces carry the readings. The slider has a round thumb, the indicator below it a square end.

## Interaction

Move the Completion slider with the right arrow. The indicator and the percentage should both follow without a separate confirmation.

## Do and do not

| Do | Do not |
|---|---|
| Give the slider a visible grip. | Put a handle on a read-only gauge. |
| Print the exact value below the scale. | Expect a one-point change to show up clearly on a short track. |
| Check the faintest bar against the panel. | Judge the chart by the contrast of its peak alone. |

## Application translations

- **Pulse** — The amber key below the temperature follows the selected unit.
- **The Daily** — A dark column of controls faces a cream sheet of headlines.
- **Archive** — Bevelled titles open a second window on the same panel.
- **Design System** — In 09 Progress the upper track sets the value shown on the lower one.

The Design System page (`showroom/system-mechanical-digitalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The pale bars on Pulse almost disappear against the cream background. The amber peak alone gives a poor account of a day’s consumption.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-mechanical-digitalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 40 |
| Information density | 65 |
| Physical materiality | 85 |
| Visual expressiveness | 50 |
| Geometric abstraction | 70 |
| Chromatic richness | 15 |

## Sources

- [Your CURTA Calculator, §5, “The setting knobs”, p. 7 (PDF)](https://vcalc.net/Documents/Your-CURTA-Calculator.pdf)
- [Science Museum Group, Curta Type 2 cylindrical calculator, 1959](https://collection.sciencemuseumgroup.org.uk/objects/co8406386/curta-type-2-cylindrical-calculator)
- [Computer History Museum, Curta Calculator](https://www.computerhistory.org/revolution/calculators/1/49/206)
- [MDN, HTML range input, step](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/range)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
