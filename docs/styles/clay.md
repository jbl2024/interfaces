# Claymorphism

**Classification:** Contemporary aesthetic · 2021 · Claymorphism in user interfaces
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-clay.html` · `showroom/daily-clay.html` · `showroom/archive-clay.html` · `showroom/system-clay.html` (all twelve component categories on one page) · `showroom/component-clay.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.clay`; canonical composition profile `ceremony` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py clay`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

A headline, a button and a whole story cast three different shadows.

The first story in The Daily looks as if you could prise it off the page with a fingernail. So do the headline and the little Save story button. Which of the three would you press to read the story?

## Design tokens

Resolved custom properties on `body.clay`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#e3d1ba` | Page background |
| `--fg` | `#403328` | Primary text and foreground |
| `--surface` | `#f7e3c9` | Panel / raised surface |
| `--edge` | `#b59072` | Borders, rules, separators |
| `--accent` | `#955131` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Nunito', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Fredoka', Arial, Helvetica, sans-serif` | Display / heading font stack |

**Palette:** `#e3d1ba`, `#403328`, `#955131`, `#f7e3c9`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Nunito stack, text `#403328` on `#e3d1ba`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Fredoka | 75px | 800 | 75px | -3.75px | #403328 |
| `h2` | Nunito | 10.8px | 700 | 16.2px | 0.756px | #403328 |
| `p` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `.brand` | Fredoka | 23.25px | 700 | 36.0375px | -1.395px | #403328 |
| `.kicker` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `.metric` | Fredoka | 120px | 800 | 138px | -9.6px | #403328 |
| `button` | Nunito | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | Nunito | 11.7px | 400 | 18.135px | normal | #403328 |
| `.footer` | Nunito | 10.8px | 400 | 16.74px | normal | #403328 |
| `.notice` | Nunito | 12px | 400 | 18.6px | normal | #403328 |
| `.summary strong` | Fredoka | 22.5px | 700 | 34.875px | normal | #403328 |
| `.peak` | Nunito | 16px | 400 | 24.8px | normal | #403328 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `.metric` | 120px | 76.8px | 75px |

### The Daily

Body: `16px/24.8px` Nunito stack, text `#403328` on `#e3d1ba`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Fredoka | 75px | 800 | 75px | -3.75px | #403328 |
| `h2` | Fredoka | 36px | 700 | 41.4px | normal | #403328 |
| `p` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `.brand` | Fredoka | 23.25px | 700 | 36.0375px | -1.395px | #403328 |
| `.kicker` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `button` | Nunito | 16px | 400 | 24.8px | normal | #403328 |
| `input` | Nunito | 11.25px | 400 | 17.4375px | normal | #403328 |
| `select` | Nunito | 11.25px | 400 | normal | normal | #403328 |
| `label` | Nunito | 11.25px | 400 | 17.4375px | normal | #403328 |
| `.footer` | Nunito | 10.8px | 400 | 16.74px | normal | #403328 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |
| `h2` | 36px | 23.04px | 28.5px |

### Archive

Body: `16px/24.8px` Nunito stack, text `#403328` on `#e3d1ba`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Fredoka | 75px | 800 | 75px | -3.75px | #403328 |
| `h2` | Nunito | 10.8px | 700 | 16.2px | 0.756px | #403328 |
| `p` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `.brand` | Fredoka | 23.25px | 700 | 36.0375px | -1.395px | #403328 |
| `.kicker` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `button` | Nunito | 16px | 400 | 24.8px | normal | #403328 |
| `input` | Nunito | 11.25px | 400 | 17.4375px | normal | #403328 |
| `select` | Nunito | 11.25px | 400 | normal | normal | #403328 |
| `label` | Nunito | 11.25px | 400 | 17.4375px | normal | #403328 |
| `.footer` | Nunito | 10.8px | 400 | 16.74px | normal | #403328 |
| `.notice` | Nunito | 12px | 400 | 18.6px | normal | #403328 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 75px | 46.08px | 37.5px |

### Design System

Body: `16px/24.8px` Nunito stack, text `#403328` on `#e3d1ba`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Fredoka | 72px | 700 | 73.44px | -2.88px | #403328 |
| `h2` | Fredoka | 16.5px | 800 | 21.45px | 1.32px | #403328 |
| `p` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `.kicker` | Nunito | 10.2px | 700 | 15.81px | 0.816px | #403328 |
| `button` | Nunito | 16px | 400 | 24.8px | normal | #403328 |
| `input` | Nunito | 16px | 400 | 24px | normal | #403328 |
| `select` | Nunito | 16px | 400 | normal | normal | #403328 |
| `table` | Nunito | 13.5px | 400 | 20.925px | normal | #403328 |
| `th` | Nunito | 13.5px | 700 | 20.925px | normal | #403328 |
| `td` | Nunito | 13.5px | 400 | 20.925px | normal | #403328 |
| `.badge` | Nunito | 16px | 400 | 24.8px | normal | #403328 |
| `.state` | Nunito | 11.7px | 400 | 18.135px | normal | #403328 |
| `summary` | Nunito | 16px | 400 | 24.8px | normal | #403328 |
| `label` | Nunito | 16px | 400 | 24px | normal | #403328 |
| `.component-number` | monospace | 10.5px | 400 | normal | 1.32px | #403328 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `ceremony` (entry `clay` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #b59072 | flex · padding 12px 0px · bottom 1px solid #b59072 | flex · padding 12px 0px · bottom 1px solid #b59072 |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b59072 | flex · padding 9px 0px 0px · top 1px solid #b59072 | flex · padding 9px 0px 0px · top 1px solid #b59072 |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #b59072 | flex · padding 12px 0px · bottom 1px solid #b59072 | flex · padding 12px 0px · bottom 1px solid #b59072 |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b59072 | flex · padding 9px 0px 0px · top 1px solid #b59072 | flex · padding 9px 0px 0px · top 1px solid #b59072 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #b59072 | flex · padding 12px 0px · bottom 1px solid #b59072 | flex · padding 12px 0px · bottom 1px solid #b59072 |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #b59072 · bottom 1px solid #b59072 | grid · 2 tracks · gap 16px · padding 24px · top 1px solid #b59072 · bottom 1px solid #b59072 | grid · 1 × 308px · gap 16px · padding 22px 24px · top 1px solid #b59072 · bottom 1px solid #b59072 |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b59072 | flex · padding 9px 0px 0px · top 1px solid #b59072 | flex · padding 9px 0px 0px · top 1px solid #b59072 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #b59072 · bottom 1px solid #b59072 | padding 15px · top 1px solid #b59072 · bottom 1px solid #b59072 | padding 15px · top 1px solid #b59072 · bottom 1px solid #b59072 |
| `.system-grid` | grid · 3 tracks · gap 28px | grid · 2 × 336px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px · top 1px solid #b59072 · bottom 1px solid #b59072 | padding 26px 22px · top 1px solid #b59072 · bottom 1px solid #b59072 | padding 22px · top 1px solid #b59072 · bottom 1px solid #b59072 |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #b59072 | flex · padding 14px 0px · bottom 1px solid #b59072 | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #b59072 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-clay.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Nunito 16px · #403328 on #eac4a3 · border 1px solid #9f7959 · radius 20px · padding 7.5px 10.5px · shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px 0px |
| Actions | `Disabled button` | Nunito 16px · #403328 on #eac4a3 · border 1px solid #9f7959 · radius 20px · padding 7.5px 10.5px · shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px 0px · opacity 0.55 |
| Form validation | `Text input` | Nunito 16px · #403328 on #f7e3c9 · border 1px solid #b59072 · padding 7.5px 10.5px |
| Selection | `Select` | Nunito 16px · #403328 on #f7e3c9 · border 1px solid #b59072 · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Nunito 16px · #403328 on #f7e3c9 · accent-color #955131 |
| Navigation | `Nav button` | Nunito 16px · #ffffff on #955131 · border 1px solid #955131 · radius 20px · padding 7.5px 10.5px · shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px 0px |
| Navigation | `Pressed nav button` | Nunito 16px · #ffffff on #955131 · border 1px solid #955131 · radius 20px · padding 7.5px 10.5px · shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px 0px |
| Data table | `Table` | Nunito 13.5px · #403328 |
| Data table | `Header cell` | Nunito 13.5px/700 · #403328 · border bottom 1px solid #b59072 · padding 10px 6px |
| Data table | `Body cell` | Nunito 13.5px · #403328 · border bottom 1px solid #b59072 · padding 10px 6px |
| Notification | `Alert panel` | Nunito 16px · #403328 on #f7e3c9 · border 1px solid #b59072 · padding 15px |
| Modal dialog | `Dialog (opened)` | Nunito 16px · #403328 on #f7e3c9 · border 2px solid #b59072 · padding 28px |
| Progress | `Progress bar` | Nunito 16px · #403328 · accent-color #955131 |
| Progress | `Range input` | Nunito 16px · #403328 on #f7e3c9 · border 1px solid #b59072 · accent-color #955131 |
| Status indicators | `Badge` | Nunito 16px · #403328 · border 1px solid #b59072 · padding 4.5px 9px |
| Status indicators | `Status indicator` | Nunito 11.7px · #403328 |
| Disclosure | `Disclosure` | Nunito 16px · #403328 · border bottom 1px solid #b59072 · padding 12px 0px |
| Disclosure | `Summary` | Nunito 16px · #403328 |
| Search | `Search input` | Nunito 16px · #403328 on #f7e3c9 · border 1px solid #b59072 · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#955131`, text `#ffffff`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px… | bg `#955131`, text `#ffffff`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#eac4a3`, text `#403328`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px… | bg `#eac4a3`, text `#403328`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#eac4a3`, text `#403328`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px… | bg `#eac4a3`, text `#403328`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#eac4a3`, text `#403328`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px… | bg `#eac4a3`, text `#403328`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#955131`, text `#ffffff`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, marker none |
| Pulse | `button` “Today” | bg `#955131`, text `#ffffff`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, marker none |
| Design System | `button` “Overview” | bg `#955131`, text `#ffffff`, shadow rgba(255, 255, 255, 0.6) 0px 3px 3px 0px inset, #aa7e5d 0px 3px 0px…, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#403328` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#e3d1ba` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
- **Archive:** 0 of 77 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The shape of a surface and its distance above the page are separate decisions. Neither tells a reader which part accepts a press.

## Visual grammar

Use opposing inset shadows on the story and a five-pixel outer shadow below. The smaller buttons have a light inset and a three-pixel brown edge.

## Interaction

Keep the title and Save as independent buttons. The title opens the story. Saving updates the label and count in the edition.

## Do and do not

| Do | Do not |
|---|---|
| Give the headline and Save separate targets. | Make the story summary look like a third button. |
| Keep the confirmation close to Continue. | Rely on a change of shadow to show completion. |
| Check the label on a disabled key. | Assume a thick edge means a button works. |

## Application translations

- **Pulse** — Switch units and compare the edges of the two rounded keys.
- **The Daily** — The raised headline opens a story. The sentence underneath stays put.
- **Archive** — A tick appears on Save. Opening a title puts its details above the list.
- **Design System** — Compare the lower edges of Continue and Unavailable before pressing Continue.

The Design System page (`showroom/system-clay.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The largest raised area includes ordinary text. The disabled example retains the same apparent depth as Continue.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-clay.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 45 |
| Ornamentation | 85 |
| Information density | 55 |
| Physical materiality | 90 |
| Visual expressiveness | 85 |
| Geometric abstraction | 85 |
| Chromatic richness | 80 |

## Sources

- [Michał Malewicz, UX Collective — Claymorphism in User Interfaces, 20 December 2021](https://uxdesign.cc/claymorphism-in-user-interfaces-1757fabaa377)
- [Michał Malewicz, SquarePlanet — Claymorphism in User Interfaces, illustrated tutorial](https://hype4.academy/articles/design/claymorphism-in-user-interfaces)
- [Adrian Bece — clay.css, 10 January 2022](https://dev.to/adrianbdesigns/claycss-micro-css-util-for-creating-claymorphic-ui-cmc)
- [W3C, ARIA Authoring Practices Guide — Button Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
