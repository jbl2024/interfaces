# Luxury Editorial

**Classification:** Design tradition · 1934–1958 · Brodovitch at Harper’s Bazaar
**Family:** Publishing · **Collections:** The Printed Interface
**Specimens:** `showroom/pulse-luxury-editorial.html` · `showroom/daily-luxury-editorial.html` · `showroom/archive-luxury-editorial.html` · `showroom/system-luxury-editorial.html` (all twelve component categories on one page) · `showroom/component-luxury-editorial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.luxury-editorial`; canonical composition profile `ceremony` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py luxury-editorial`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Wide margins and bold contrasts between thick and thin strokes.

A single photograph, wide margins and a few words in elegant type can make a page look like a luxury advert. The harder part is making it look like a Balmain advert.

## Design tokens

Resolved custom properties on `body.luxury-editorial`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#f4eee0` | Page background |
| `--fg` | `#292523` | Primary text and foreground |
| `--surface` | `#f4eee0` | Panel / raised surface |
| `--edge` | `#b9ad9a` | Borders, rules, separators |
| `--accent` | `#79624a` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'DM Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Bodoni Moda', Georgia, 'Times New Roman', serif` | Display / heading font stack |

**Palette:** `#f4eee0`, `#292523`, `#79624a`, `#f4eee0`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | DM Sans | 10.8px | 700 | 16.2px | 0.756px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.brand` | Bodoni Moda | 21.75px | 400 | normal | -0.87px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.metric` | Bodoni Moda | 165px | 400 | 165px | -9.9px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #ffffff |
| `.state` | DM Sans | 11.7px | 400 | 18.135px | normal | #292523 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #292523 |
| `.notice` | DM Sans | 12px | 400 | 18.6px | normal | #292523 |
| `.summary strong` | Bodoni Moda | 22.5px | 700 | 34.875px | normal | #292523 |
| `.peak` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 61.44px | 37.5px |
| `.metric` | 165px | 99.84px | 90px |

### The Daily

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | Bodoni Moda | 63px | 400 | 66.78px | -1.89px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.brand` | Bodoni Moda | 21.75px | 400 | normal | -0.87px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `input` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `select` | DM Sans | 11.25px | 400 | normal | normal | #292523 |
| `label` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 61.44px | 37.5px |
| `h2` | 63px | 38.4px | 28.5px |

### Archive

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | DM Sans | 10.8px | 700 | 16.2px | 0.756px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.brand` | Bodoni Moda | 21.75px | 400 | normal | -0.87px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `input` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `select` | DM Sans | 11.25px | 400 | normal | normal | #292523 |
| `label` | DM Sans | 11.25px | 400 | 17.4375px | normal | #292523 |
| `.footer` | DM Sans | 10.8px | 400 | 16.74px | normal | #292523 |
| `.notice` | DM Sans | 12px | 400 | 18.6px | normal | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 61.44px | 37.5px |

### Design System

Body: `16px/24.8px` DM Sans stack, text `#292523` on `#f4eee0`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Bodoni Moda | 105px | 400 | 107.1px | -4.2px | #292523 |
| `h2` | Bodoni Moda | 25.5px | 400 | normal | 2.04px | #292523 |
| `p` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `.kicker` | DM Sans | 10.2px | 700 | 15.81px | 0.816px | #292523 |
| `button` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `input` | DM Sans | 16px | 400 | 24px | normal | #292523 |
| `select` | DM Sans | 16px | 400 | normal | normal | #292523 |
| `table` | DM Sans | 13.5px | 400 | 20.925px | normal | #292523 |
| `th` | DM Sans | 13.5px | 700 | 20.925px | normal | #292523 |
| `td` | DM Sans | 13.5px | 400 | 20.925px | normal | #292523 |
| `.badge` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `.state` | DM Sans | 11.7px | 400 | 18.135px | normal | #292523 |
| `summary` | DM Sans | 16px | 400 | 24.8px | normal | #292523 |
| `label` | DM Sans | 16px | 400 | 24px | normal | #292523 |
| `.component-number` | monospace | 10.5px | 400 | normal | 2.04px | #292523 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 105px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `ceremony` (entry `luxury-editorial` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a |
| `.article-list` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a | flex · padding 20px 0px · bottom 1px solid #b7ad9a |
| `.data-row` | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #b7ad9a | grid · 2 tracks · gap 16px · padding 28px 0px · bottom 1px solid #b7ad9a | grid · 1 × 358px · gap 16px · padding 22px 0px · bottom 1px solid #b7ad9a |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a | flex · padding 9px 0px 0px · top 1px solid #b9ad9a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #b9ad9a · bottom 1px solid #b9ad9a | padding 15px · top 1px solid #b9ad9a · bottom 1px solid #b9ad9a | padding 15px · top 1px solid #b9ad9a · bottom 1px solid #b9ad9a |
| `.system-grid` | grid · 2 × 520px · gap 60px | grid · 2 × 325.922px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 26px 0px · top 1px solid #b7ad9a | padding 26px 22px · top 1px solid #b7ad9a | padding 22px 0px · top 1px solid #b7ad9a |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #b9ad9a | flex · padding 14px 0px · bottom 1px solid #b9ad9a | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #b9ad9a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-luxury-editorial.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | DM Sans 16px · #292523 · border bottom 1px solid #79624a · padding 10.5px 0px |
| Actions | `Disabled button` | DM Sans 16px · #292523 · border bottom 1px solid #79624a · padding 10.5px 0px · opacity 0.55 |
| Form validation | `Text input` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 7.5px 10.5px |
| Selection | `Select` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 7.5px 10.5px |
| Binary state | `Checkbox` | DM Sans 16px · #292523 on #f4eee0 · accent-color #79624a |
| Navigation | `Nav button` | DM Sans 16px · #ffffff on #79624a · border bottom 1px solid #79624a · padding 10.5px 0px |
| Navigation | `Pressed nav button` | DM Sans 16px · #ffffff on #79624a · border bottom 1px solid #79624a · padding 10.5px 0px |
| Data table | `Table` | DM Sans 13.5px · #292523 |
| Data table | `Header cell` | DM Sans 13.5px/700 · #292523 · border bottom 1px solid #b9ad9a · padding 10px 6px |
| Data table | `Body cell` | DM Sans 13.5px · #292523 · border bottom 1px solid #b9ad9a · padding 10px 6px |
| Notification | `Alert panel` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 15px |
| Modal dialog | `Dialog (opened)` | DM Sans 16px · #292523 on #f4eee0 · border 2px solid #b9ad9a · padding 28px |
| Progress | `Progress bar` | DM Sans 16px · #292523 · accent-color #79624a |
| Progress | `Range input` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · accent-color #79624a |
| Status indicators | `Badge` | DM Sans 16px · #292523 · border 1px solid #b9ad9a · padding 4.5px 9px |
| Status indicators | `Status indicator` | DM Sans 11.7px · #292523 |
| Disclosure | `Disclosure` | DM Sans 16px · #292523 · border bottom 1px solid #b9ad9a · padding 12px 0px |
| Disclosure | `Summary` | DM Sans 16px · #292523 |
| Search | `Search input` | DM Sans 16px · #292523 on #f4eee0 · border 1px solid #b9ad9a · padding 7.5px 10.5px |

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
| Pulse | `button` “°C” | bg `#79624a`, text `#ffffff` | bg `#79624a`, text `#ffffff`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#292523` | bg `transparent`, text `#292523`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#292523` | bg `transparent`, text `#292523`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#292523` | bg `transparent`, text `#292523`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#79624a`, text `#ffffff`, marker none |
| Pulse | `button` “Today” | bg `#79624a`, text `#ffffff`, marker none |
| Design System | `button` “Overview” | bg `#79624a`, text `#ffffff`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#292523` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#f4eee0` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 66 elements transition, 0 animate.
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

Giving a single item a full row sets it apart. On a wide screen Pulse reserves the first row for the temperature, then places Energy and Systems side by side.

## Visual grammar

Bodoni Moda gives the large letters a sharp contrast between thick curves and hairlines. DM Sans sets the controls on the same cream ground. The two faces are our interpretation of magazine and fashion lettering.

## Interaction

Switch to Fahrenheit to see the same F at display and button sizes. At desktop width the library headline shrinks when the reader opens the article. On a phone it stays on two lines in both views.

## Do and do not

| Do | Do not |
|---|---|
| Give one reading enough room to stand alone. | Enlarge every number on the page. |
| Check the fine strokes at the smallest size readers will see. | Reduce a display letter to the size of a unit button. |
| Use a distinct typeface for actions beside the title. | Expect a thin rule to distinguish a title from an action. |

## Application translations

- **Pulse** — The temperature is set in Bodoni Moda. The unit buttons repeat the same letters in DM Sans.
- **The Daily** — On a wide screen the lead headline takes two lines in the edition and one in the article.
- **Archive** — Wide gaps separate the serif book titles from the small sans serif Save buttons.
- **Design System** — Compare the fine strokes of Data table with the even weight of Sort by year.

The Design System page (`showroom/system-luxury-editorial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Wide margins and similar lettering can make several brands look alike. The article compares the magazine tradition with fashion logos from 2018.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-luxury-editorial.html`) render and reset without errors.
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
| Ornamentation | 65 |
| Information density | 35 |
| Physical materiality | 45 |
| Visual expressiveness | 65 |
| Geometric abstraction | 90 |
| Chromatic richness | 25 |

## Sources

- [Abbott Miller — Through thick and thin, fashion and type, Eye](https://www.eyemagazine.com/feature/article/through-thick-and-think-fashion-and-type)
- [Pascal Zoghbi — Balmain Arabic Logo, 29LT, 2023](https://blog.29lt.com/2023/03/22/balmain-arabic-logo/)
- [Monotype — Brand Talks Paris 2019, Keeping up with change](https://www.monotype.com/resources/expertise/brand-talks-paris-2019)
- [Adam Wray interviews Peter Saville — How to rebrand a fashion label, Vogue Business, 2019](https://www.vogue.com/article/peter-saville-fashion-logo-design-burberry)
- [Amy Verner — Notice Anything Different? Balmain Has a Brand-New Logo, Vogue, 2018](https://www.vogue.com/article/balmain-new-logo-launch)
- [Creative Bloq — Is the new Burberry logo the start of an exciting design trend? 2023](https://www.creativebloq.com/news/burberry-logo)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
