# Digital Maximalism

**Classification:** Contemporary aesthetic · Dense digital compositions
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-digital-maximalism.html` · `showroom/daily-digital-maximalism.html` · `showroom/archive-digital-maximalism.html` · `showroom/system-digital-maximalism.html` (all twelve component categories on one page) · `showroom/component-digital-maximalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.digital-maximalism`; canonical composition profile `typewall` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-22 (Chromium 159.0.8154.113, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py digital-maximalism`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Four headlines compete for attention with a gold frame.

Somebody has put a gold frame round “The quiet return of the printed journal”. Of the four stories in The Daily, it’s the only one to get the full treatment. Have you already saved it?

## Design tokens

Resolved custom properties on `body.digital-maximalism`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#1c2741` | Page background |
| `--fg` | `#fff1ce` | Primary text and foreground |
| `--surface` | `#293650` | Panel / raised surface |
| `--edge` | `#bba17a` | Borders, rules, separators |
| `--accent` | `#f3b84e` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Space Grotesk', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Unbounded', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |

**Palette:** `#1c2741`, `#fff1ce`, `#f3b84e`, `#293650`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `16px/24.8px` Space Grotesk stack, text `#fff1ce` on `#1c2741`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 120px | 900 | 105.6px | -9px | #fff1ce |
| `h2` | Space Grotesk | 10.8px | 700 | 16.2px | 0.756px | #fff1ce |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `.brand` | Unbounded | 45px | 700 | 69.75px | -3.6px | #fff1ce |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `.metric` | IBM Plex Mono | 180px | 700 | 180px | -14.4px | #fff1ce |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #111820 |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #fff1ce |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #fff1ce |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #fff1ce |
| `.summary strong` | IBM Plex Mono | 22.5px | 700 | 34.875px | normal | #fff1ce |
| `.peak` | Space Grotesk | 16px | 400 | 24.8px | normal | #fff1ce |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 120px | 69.12px | 37.5px |
| `.metric` | 180px | 130.56px | 89.7px |

### The Daily

Body: `16px/24.8px` Space Grotesk stack, text `#fff1ce` on `#1c2741`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 120px | 900 | 105.6px | -9px | #fff1ce |
| `h2` | Unbounded | 60px | 700 | 69px | normal | #fff1ce |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `.brand` | Unbounded | 45px | 700 | 69.75px | -3.6px | #fff1ce |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #fff1ce |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #fff1ce |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #fff1ce |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #fff1ce |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #fff1ce |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 120px | 69.12px | 37.5px |
| `h2` | 60px | 38.4px | 37.5px |

### Archive

Body: `16px/24.8px` Space Grotesk stack, text `#fff1ce` on `#1c2741`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 120px | 900 | 105.6px | -9px | #fff1ce |
| `h2` | Space Grotesk | 10.8px | 700 | 16.2px | 0.756px | #fff1ce |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `.brand` | Unbounded | 45px | 700 | 69.75px | -3.6px | #fff1ce |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #fff1ce |
| `input` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #fff1ce |
| `select` | Space Grotesk | 11.25px | 400 | normal | normal | #fff1ce |
| `label` | Space Grotesk | 11.25px | 400 | 17.4375px | normal | #fff1ce |
| `.footer` | Space Grotesk | 10.8px | 400 | 16.74px | normal | #fff1ce |
| `.notice` | Space Grotesk | 12px | 400 | 18.6px | normal | #fff1ce |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 120px | 69.12px | 37.5px |

### Design System

Body: `16px/24.8px` Space Grotesk stack, text `#fff1ce` on `#1c2741`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Unbounded | 72px | 700 | 73.44px | -2.88px | #fff1ce |
| `h2` | Unbounded | 22.5px | 900 | normal | -0.9px | #fff1ce |
| `p` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `.kicker` | Space Grotesk | 10.2px | 700 | 15.81px | 0.816px | #fff1ce |
| `button` | Space Grotesk | 16px | 400 | 24.8px | normal | #fff1ce |
| `input` | Space Grotesk | 16px | 400 | 24px | normal | #fff1ce |
| `select` | Space Grotesk | 16px | 400 | normal | normal | #fff1ce |
| `table` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #fff1ce |
| `th` | Space Grotesk | 13.5px | 700 | 20.925px | normal | #fff1ce |
| `td` | Space Grotesk | 13.5px | 400 | 20.925px | normal | #fff1ce |
| `.badge` | Space Grotesk | 16px | 400 | 24.8px | normal | #fff1ce |
| `.state` | Space Grotesk | 11.7px | 400 | 18.135px | normal | #fff1ce |
| `summary` | Space Grotesk | 16px | 400 | 24.8px | normal | #fff1ce |
| `label` | Space Grotesk | 16px | 400 | 24px | normal | #fff1ce |
| `.component-number` | IBM Plex Mono | 10.5px | 400 | normal | -0.9px | #fff1ce |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 72px | 53.76px | 39px |
| `p` | 10.2px | 10.2px | 12.75px |
| `.kicker` | 10.2px | 10.2px | 12.75px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `typewall` (entry `digital-maximalism` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #bba17a | flex · padding 12px 0px · bottom 1px solid #bba17a | flex · padding 12px 0px · bottom 1px solid #bba17a |
| `.energy` | block flow | block flow | block flow |
| `.panel` | block flow | block flow | block flow |
| `.digest` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bba17a | flex · padding 9px 0px 0px · top 1px solid #bba17a | flex · padding 9px 0px 0px · top 1px solid #bba17a |
| `.actions` | flex | flex | flex |
| `.summary` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #bba17a | flex · padding 12px 0px · bottom 1px solid #bba17a | flex · padding 12px 0px · bottom 1px solid #bba17a |
| `.article-list` | grid · 2 tracks · gap 32px | grid · 2 tracks · gap 32px | block flow |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bba17a | flex · padding 9px 0px 0px · top 1px solid #bba17a | flex · padding 9px 0px 0px · top 1px solid #bba17a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.bar` | flex · padding 12px 0px · bottom 1px solid #bba17a | flex · padding 12px 0px · bottom 1px solid #bba17a | flex · padding 12px 0px · bottom 1px solid #bba17a |
| `.data-row` | grid · 2 tracks · gap 16px · padding 24px · bottom 1px solid #bba17a | grid · 2 tracks · gap 16px · padding 24px · bottom 1px solid #bba17a | grid · 1 × 303px · gap 16px · padding 22px 24px · bottom 1px solid #bba17a |
| `.footer` | flex · padding 9px 0px 0px · top 1px solid #bba17a | flex · padding 9px 0px 0px · top 1px solid #bba17a | flex · padding 9px 0px 0px · top 1px solid #bba17a |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.panel` | padding 15px · top 1px solid #bba17a · bottom 1px solid #bba17a | padding 15px · top 1px solid #bba17a · bottom 1px solid #bba17a | padding 15px · top 1px solid #bba17a · bottom 1px solid #bba17a |
| `.system-grid` | grid · 3 tracks · gap 25px | grid · 2 × 342px · gap 24px | grid · 1 × 358px · gap 28px |
| `.component-demo` | padding 25px · top 9px solid #f3b84e · bottom 1px solid #a7b3bd | padding 25px 22px · top 9px solid #f3b84e · bottom 1px solid #a7b3bd | padding 22px · top 9px solid #f3b84e · bottom 1px solid #a7b3bd |
| `.reference-index` | flex · padding 14px 0px · bottom 1px solid #bba17a | flex · padding 14px 0px · bottom 1px solid #bba17a | grid · 2 × 171px · gap 16px · padding 16px 0px · bottom 1px solid #bba17a |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-digital-maximalism.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · padding 7.5px 10.5px |
| Actions | `Disabled button` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · padding 7.5px 10.5px · opacity 0.55 |
| Form validation | `Text input` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · padding 7.5px 10.5px |
| Selection | `Select` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · padding 7.5px 10.5px |
| Binary state | `Checkbox` | Space Grotesk 16px · #fff1ce on #293650 · accent-color #f3b84e |
| Navigation | `Nav button` | Space Grotesk 16px · #111820 on #f3b84e · border 1px solid #f3b84e · padding 7.5px 10.5px |
| Navigation | `Pressed nav button` | Space Grotesk 16px · #111820 on #f3b84e · border 1px solid #f3b84e · padding 7.5px 10.5px |
| Data table | `Table` | Space Grotesk 13.5px · #fff1ce |
| Data table | `Header cell` | Space Grotesk 13.5px/700 · #fff1ce · border bottom 1px solid #bba17a · padding 10px 6px |
| Data table | `Body cell` | Space Grotesk 13.5px · #fff1ce · border bottom 1px solid #bba17a · padding 10px 6px |
| Notification | `Alert panel` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · padding 15px |
| Modal dialog | `Dialog (opened)` | Space Grotesk 16px · #fff1ce on #293650 · border 2px solid #bba17a · padding 28px |
| Progress | `Progress bar` | Space Grotesk 16px · #fff1ce · accent-color #f3b84e |
| Progress | `Range input` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · accent-color #f3b84e |
| Status indicators | `Badge` | Space Grotesk 16px · #fff1ce · border 1px solid #bba17a · padding 4.5px 9px |
| Status indicators | `Status indicator` | Space Grotesk 11.7px · #fff1ce |
| Disclosure | `Disclosure` | Space Grotesk 16px · #fff1ce · border bottom 1px solid #bba17a · padding 12px 0px |
| Disclosure | `Summary` | Space Grotesk 16px · #fff1ce |
| Search | `Search input` | Space Grotesk 16px · #fff1ce on #293650 · border 1px solid #bba17a · padding 7.5px 10.5px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#e5c779` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#e5c779` solid 3px, offset 4px |
| The Daily | `input` “” | `#e5c779` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#e5c779` solid 3px, offset 4px |
| Archive | `input` “” | `#e5c779` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “01 Actions” | `#e5c779` solid 3px, offset 4px |
| Design System | `a` “02 Form validation” | `#e5c779` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#f3b84e`, text `#111820` | bg `#f3b84e`, text `#111820`, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `#293650`, text `#fff1ce` | bg `#293650`, text `#fff1ce`, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `#293650`, text `#fff1ce` | bg `#293650`, text `#fff1ce`, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `#293650`, text `#fff1ce` | bg `#293650`, text `#fff1ce`, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#f3b84e`, text `#111820`, marker none |
| Pulse | `button` “Today” | bg `#f3b84e`, text `#111820`, marker none |
| Design System | `button` “Overview” | bg `#f3b84e`, text `#111820`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#fff1ce` | not-allowed |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `#1c2741` (dark background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 82 elements transition, 0 animate.
- **The Daily:** 0 of 54 elements transition, 0 animate.
- **Archive:** 0 of 78 elements transition, 0 animate.
- **Design System:** 0 of 153 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Separate the marks that identify a position in the composition from those that describe a reader’s choice.

## Visual grammar

A gold line turns the corner around the second story. Elsewhere use a horizontal rule above each story and a vertical stroke beside each catalogue entry.

## Interaction

Store the saved state with the story. Update the tick, button label and count when the reader saves it. Reassign numbers and frames when the edition is filtered.

## Do and do not

| Do | Do not |
|---|---|
| Keep the saved mark next to the story title it belongs to. | Treat the gold frame as evidence that an item is saved. |
| Leave space around the unit keys below the temperature. | Extend the thick divider through the controls. |
| Show a percentage next to the progress bar. | Ask the reader to judge a small change by line length alone. |

## Application translations

- **Pulse** — Look below the large temperature to find the gold unit key.
- **The Daily** — Save the second story, then show only saved items to see which marks travel with it.
- **Archive** — Thick gold lines mark the list on the right. Notes open across the gap on the left.
- **Design System** — Move the slider one step and check the printed percentage below it.

The Design System page (`showroom/system-digital-maximalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The complete frame is easy to remember as a landmark. Filtering can transfer it to a different headline.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-digital-maximalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-22): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 50 |
| Ornamentation | 55 |
| Information density | 95 |
| Physical materiality | 5 |
| Visual expressiveness | 95 |
| Geometric abstraction | 65 |
| Chromatic richness | 35 |

## Sources

- [One Page Love — Yamauchi-No.10 Family Office, 15 April 2021](https://onepagelove.com/y-n10)
- [mount inc. — Yamauchi No.10 Family Office, project notes](https://mount.jp/en/projects/yamauchi-no-10-family-office/)
- [Jeff Cardello, Webflow — Maximalism, how designers are turning up the volume of their work](https://webflow.com/blog/maximalism-web-design)
- [Vitra Design Museum — Memphis, 40 Years of Kitsch and Elegance, p. 2 (PDF)](https://www.design-museum.de/fileadmin/user_upload/Downloads/Presseseite/Pressetexte/VDM-Memphis-Press-release-EN.pdf)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
