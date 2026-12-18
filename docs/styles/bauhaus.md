# Bauhaus

**Classification:** Historical reference · 1919–1933 · Bauhaus school
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-bauhaus.html` · `showroom/daily-bauhaus.html` · `showroom/archive-bauhaus.html` · `showroom/system-bauhaus.html` (all twelve component categories on one page) · `showroom/component-bauhaus.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.bauhaus`; canonical composition profile `modules` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py bauhaus`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Elementary geometry, functional typography and a limited primary-colour palette.

How many alphabets does a printer need? In his Universal alphabet, Herbert Bayer dispensed with capital letters. Set a name in it and you lose a useful little signal. The reader has to recognise a person or a place by some other means.

## Design tokens

Resolved custom properties on `body.bauhaus`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `bauhaus.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#eee8d9` | Page background |
| `--fg` | `#202321` | Primary text and foreground |
| `--surface` | `#eee8d9` | Panel / raised surface |
| `--edge` | `#a8a393` | Borders, rules, separators |
| `--accent` | `#b62e25` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#385c85` | Keyboard focus ring colour |
| `--font` | `'Century Gothic','Avenir Next','Futura',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Century Gothic','Avenir Next','Futura',Arial,sans-serif` | Display / heading font stack |
| `--blue` | `#385c85` | Style-specific token |
| `--ink` | `#202321` | Style-specific token |
| `--muted` | `#57564c` | Style-specific token |
| `--paper` | `#eee8d9` | Style-specific token |
| `--red` | `#b62e25` | Style-specific token |
| `--rule` | `#a8a393` | Style-specific token |
| `--yellow` | `#d9b23e` | Style-specific token |

**Palette:** `#f0e9d8`, `#1c2023`, `#b32c20`, `#f8f2e4`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/21.75px` Century Gothic stack, text `#202321` on `#eee8d9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 57px | 700 | 62.7px | normal | #202321 |
| `h2` | Century Gothic | 20px | 600 | 23px | -0.5px | #202321 |
| `h3` | Century Gothic | 13px | 500 | 14.3px | normal | #202321 |
| `p` | Century Gothic | 21px | 600 | 22.68px | -0.84px | #202321 |
| `.reading strong` | Century Gothic | 96px | 600 | 79.68px | -1.125px | #202321 |
| `.total strong` | Century Gothic | 92px | 600 | 80.96px | -5.98px | #eee8d9 |
| `.index` | Century Gothic | 12px | 700 | 15.6px | 0.48px | #202321 |
| `.sectionhead h2` | Century Gothic | 20px | 600 | 23px | -0.5px | #202321 |
| `button` | Century Gothic | 17px | 600 | 24.65px | normal | #eee8d9 |
| `table` | Century Gothic | 13px | 400 | 18.85px | normal | #eee8d9 |
| `th` | Century Gothic | 13px | 700 | 18.85px | normal | #eee8d9 |
| `td` | Century Gothic | 13px | 400 | 18.85px | normal | #eee8d9 |
| `summary` | Century Gothic | 13px | 400 | 18.85px | normal | #eee8d9 |
| `.footer` | Century Gothic | 12px | 400 | 17.4px | normal | #57564c |
| `.period-label` | Century Gothic | 13px | 400 | 18.85px | normal | #d0cbbb |
| `.peak` | Century Gothic | 15px | 400 | 19.5px | normal | #eee8d9 |
| `.service h3` | Century Gothic | 13px | 500 | 14.3px | normal | #202321 |
| `.service p` | Century Gothic | 21px | 600 | 24.15px | -0.945px | #202321 |
| `.chart-note` | Century Gothic | 12px | 400 | 17.4px | normal | #d0cbbb |
| `.reset` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |
| `.notice-toggle` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |
| `.edition` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 57px | 38.4px | 28.5px |
| `h3` | 13px | 13px | 12px |
| `p` | 21px | 17px | 15px |
| `.reading strong` | 96px | 92.8px | 92.8px |
| `.total strong` | 92px | 76px | 54.6px |
| `.footer` | 12px | 11px | 11px |
| `.service h3` | 13px | 13px | 12px |
| `.service p` | 21px | 20px | 16px |
| `.chart-note` | 12px | 12px | 11px |
| `.axis` | 11px | 11px | 10px |
| `.notice-toggle` | 13px | 13px | 12px |
| `.edition` | 13px | 13px | 12px |

### The Daily

Body: `15px/21.75px` Century Gothic stack, text `#202321` on `#eee8d9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 50px | 600 | 50px | -3.25px | #202321 |
| `h2` | Century Gothic | 20px | 600 | 23px | -0.5px | #202321 |
| `p` | Century Gothic | 21px | 600 | 22.68px | -0.84px | #202321 |
| `.index` | Century Gothic | 12px | 700 | 15.6px | 0.48px | #202321 |
| `.sectionhead h2` | Century Gothic | 20px | 600 | 23px | -0.5px | #202321 |
| `button` | Century Gothic | 12px | 600 | 15.6px | normal | #202321 |
| `input` | Century Gothic | 13px | 400 | normal | normal | #202321 |
| `select` | Century Gothic | 13px | 400 | normal | normal | #202321 |
| `label` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |
| `.footer` | Century Gothic | 12px | 400 | 17.4px | normal | #57564c |
| `.reset` | Century Gothic | 12px | 600 | 15.6px | normal | #57564c |
| `.edition` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 50px | 34px | 26px |
| `p` | 21px | 17px | 15px |
| `.footer` | 12px | 11px | 11px |
| `.edition` | 13px | 13px | 12px |

### Archive

Body: `15px/21.75px` Century Gothic stack, text `#202321` on `#eee8d9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 50px | 600 | 50px | -3.25px | #202321 |
| `h2` | Century Gothic | 20px | 600 | 23px | -0.5px | #202321 |
| `p` | Century Gothic | 21px | 600 | 22.68px | -0.84px | #202321 |
| `.kicker` | Century Gothic | 12px | 400 | 18px | normal | #d0cbbb |
| `.index` | Century Gothic | 12px | 700 | 15.6px | 0.48px | #202321 |
| `.sectionhead h2` | Century Gothic | 20px | 600 | 23px | -0.5px | #202321 |
| `button` | Century Gothic | 12px | 600 | 15.6px | normal | #202321 |
| `input` | Century Gothic | 13px | 400 | normal | normal | #202321 |
| `select` | Century Gothic | 13px | 400 | normal | normal | #202321 |
| `label` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |
| `.footer` | Century Gothic | 12px | 400 | 17.4px | normal | #57564c |
| `.notice` | Century Gothic | 14px | 400 | 20.3px | normal | #ffffff |
| `.reset` | Century Gothic | 12px | 600 | 15.6px | normal | #57564c |
| `.edition` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 50px | 34px | 26px |
| `p` | 21px | 17px | 15px |
| `.footer` | 12px | 11px | 11px |
| `.edition` | 13px | 13px | 12px |

### Design System

Body: `15px/21.75px` Century Gothic stack, text `#202321` on `#eee8d9`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Century Gothic | 50px | 600 | 50px | -3.25px | #202321 |
| `h2` | Century Gothic | 17px | 600 | 22.1px | -0.425px | #202321 |
| `p` | Century Gothic | 21px | 600 | 22.68px | -0.84px | #202321 |
| `.index` | Century Gothic | 12px | 700 | 15.6px | 0.48px | #202321 |
| `.sectionhead h2` | Century Gothic | 17px | 600 | 22.1px | -0.425px | #202321 |
| `button` | Century Gothic | 12px | 600 | 15.6px | normal | #202321 |
| `input` | Century Gothic | 13px | 400 | normal | normal | #202321 |
| `select` | Century Gothic | 13px | 400 | normal | normal | #202321 |
| `table` | Century Gothic | 13px | 400 | 19.5px | normal | #202321 |
| `th` | Century Gothic | 13px | 700 | 19.5px | normal | #202321 |
| `td` | Century Gothic | 13px | 400 | 19.5px | normal | #202321 |
| `.badge` | Century Gothic | 12px | 400 | 17.4px | normal | #202321 |
| `.state` | Century Gothic | 13px | 400 | 18.2px | normal | #202321 |
| `summary` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |
| `label` | Century Gothic | 13px | 400 | 19.5px | normal | #202321 |
| `.footer` | Century Gothic | 12px | 400 | 17.4px | normal | #57564c |
| `.reset` | Century Gothic | 12px | 600 | 15.6px | normal | #57564c |
| `.edition` | Century Gothic | 13px | 400 | 18.85px | normal | #202321 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 50px | 34px | 26px |
| `p` | 21px | 17px | 15px |
| `.footer` | 12px | 11px | 11px |
| `.edition` | 13px | 13px | 12px |

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `modules` (entry `bauhaus` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1280px · padding 35px 48px 23px | max 1280px · padding 21px 24px | max 1280px · padding 17px 16px |
| `.mast` | grid · 3 tracks · gap 22px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 352px · gap 16px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 173px · gap 12px · padding 0px 0px 15px · bottom 3px solid #202321 |
| `.bar` | block flow | block flow | block flow |
| `.identity` | flex | flex | flex |
| `.weather` | flex · padding 0px 12px 0px 0px | flex | flex |
| `.energy` | flex · padding 21px 24px 17px | flex · padding 20px | flex · padding 16px 13px |
| `.service-grid` | grid · 3 tracks · bottom 1px solid #202321 | grid · 2 × 360px · bottom 1px solid #202321 | grid · 2 × 179px · bottom 1px solid #202321 |
| `.chart` | grid · 2 tracks · gap 9px | grid · 2 tracks · gap 9px | grid · 2 tracks · gap 5px |
| `.footer` | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1280px · padding 35px 48px 23px | max 1280px · padding 21px 24px | max 1280px · padding 17px 16px |
| `.mast` | grid · 3 tracks · gap 22px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 352px · gap 16px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 173px · gap 12px · padding 0px 0px 15px · bottom 3px solid #202321 |
| `.identity` | flex | flex | flex |
| `.footer` | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1280px · padding 35px 48px 23px | max 1280px · padding 21px 24px | max 1280px · padding 17px 16px |
| `.mast` | grid · 3 tracks · gap 22px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 352px · gap 16px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 173px · gap 12px · padding 0px 0px 15px · bottom 3px solid #202321 |
| `.identity` | flex | flex | flex |
| `.data-row` | flex · padding 20px 0px · bottom 1px solid #64665c | flex · padding 20px 0px · bottom 1px solid #64665c | flex · padding 20px 0px · bottom 1px solid #64665c |
| `.footer` | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 |
| `.filter` | block flow | block flow | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.sheet` | max 1280px · padding 35px 48px 23px | max 1280px · padding 21px 24px | max 1280px · padding 17px 16px |
| `.mast` | grid · 3 tracks · gap 22px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 352px · gap 16px · padding 0px 0px 20px · bottom 3px solid #202321 | grid · 2 × 173px · gap 12px · padding 0px 0px 15px · bottom 3px solid #202321 |
| `.identity` | flex | flex | flex |
| `.panel` | block flow | block flow | block flow |
| `.footer` | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 | flex · padding 10px 0px 0px · top 1px solid #a8a393 |
| `.component-demo` | padding 22px 0px · top 1px solid #202321 | padding 22px 0px · top 1px solid #202321 | padding 22px 0px · top 1px solid #202321 |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-bauhaus.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Century Gothic 12px/600 · #202321 · border 1px solid #202321 · padding 8px 12px |
| Actions | `Disabled button` | Century Gothic 12px/600 · #202321 · border 1px solid #202321 · padding 8px 12px · opacity 0.55 |
| Form validation | `Text input` | Century Gothic 13px · #202321 on #eee8d9 · border 1px solid #202321 · padding 9px 10px |
| Selection | `Select` | Century Gothic 13px · #202321 on #eee8d9 · border 1px solid #202321 · padding 9px 10px |
| Binary state | `Checkbox` | Century Gothic 13px · #202321 on #eee8d9 · accent-color #b62e25 |
| Navigation | `Nav button` | Century Gothic 12px/600 · #eee8d9 on #202321 · border 1px solid #202321 · padding 8px 12px |
| Navigation | `Pressed nav button` | Century Gothic 12px/600 · #eee8d9 on #202321 · border 1px solid #202321 · padding 8px 12px |
| Data table | `Table` | Century Gothic 13px · #202321 |
| Data table | `Header cell` | Century Gothic 13px/700 · #202321 · border bottom 1px solid #a8a393 · padding 9px 5px |
| Data table | `Body cell` | Century Gothic 13px · #202321 · border bottom 1px solid #a8a393 · padding 9px 5px |
| Notification | `Alert panel` | Century Gothic 15px · #202321 |
| Modal dialog | `Dialog (opened)` | Century Gothic 15px · #202321 on #eee8d9 · border 3px solid #202321 · padding 25px |
| Progress | `Progress bar` | Century Gothic 13px · #202321 · accent-color #385c85 |
| Progress | `Range input` | Century Gothic 13px · #202321 on #eee8d9 · border 1px solid #a8a393 · accent-color #b62e25 |
| Status indicators | `Badge` | Century Gothic 12px · #202321 · border 1px solid #202321 · padding 5px 8px |
| Status indicators | `Status indicator` | Century Gothic 13px · #202321 |
| Disclosure | `Disclosure` | Century Gothic 15px · #202321 · border top 1px solid #64665c, bottom 1px solid #a8a393 · padding 9px 0px 12px |
| Disclosure | `Summary` | Century Gothic 13px · #202321 |
| Search | `Search input` | Century Gothic 13px · #202321 on #eee8d9 · border 1px solid #202321 · padding 9px 10px |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#eee8d9` solid 3px, offset 4px |
| Pulse | `button` “°F” | `#202321` solid 3px, offset 4px |
| The Daily | `input` “” | `#385c85` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#385c85` solid 3px, offset 4px |
| Archive | `input` “” | `#385c85` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#385c85` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#385c85` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#385c85` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `#202321`, text `#eee8d9` | bg `#202321`, text `#eee8d9`, decoration underline, filter brightness(0.93) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#202321` | bg `transparent`, text `#202321`, decoration underline, filter brightness(0.93) |
| Archive | `button` “Show saved” | bg `transparent`, text `#202321` | bg `transparent`, text `#202321`, decoration underline, filter brightness(0.93) |
| Design System | `button` “Continue” | bg `transparent`, text `#202321` | bg `transparent`, text `#202321`, decoration underline, filter brightness(0.93) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `#202321`, text `#eee8d9`, marker none |
| Pulse | `button` “today” | bg `#d9b23e`, text `#202321`, marker none |
| Pulse | `button.notice-toggle` “Hide travel notice” | bg `transparent`, text `#202321`, marker none |
| Design System | `button` “Overview” | bg `#202321`, text `#eee8d9`, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.55 | `#202321` | pointer |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: light`, background `#eee8d9` (light background) — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 179 elements transition, 0 animate.
- **The Daily:** 0 of 61 elements transition, 0 animate.
- **Archive:** 0 of 85 elements transition, 0 animate.
- **Design System:** 0 of 170 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

Build from elementary parts. Geometry separates tasks; it must not replace labels.

## Visual grammar

A yellow circular weather field, black energy plane and ruled service register give each task a distinct geometric role.

## Interaction

Geometry separates tasks; it must not replace labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Assign a distinct geometric role to each task. | Turn every element into a decorative primary-colour shape. |
| Geometry separates tasks; it must not replace labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs a circular weather reading with a dark energy panel and a geometric service register. Archive separates query controls and blue inspection from a dark record register. The Daily pairs an edition disc with a lead reading panel and ruled digest. Design System uses a numbered index and working control studies.

The Design System page (`showroom/system-bauhaus.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Large geometric fields consume space quickly; preserve text measure when they collapse.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-bauhaus.html`) render and reset without errors.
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
| Ornamentation | 10 |
| Information density | 65 |
| Physical materiality | 5 |
| Visual expressiveness | 50 |
| Geometric abstraction | 90 |
| Chromatic richness | 40 |

## Sources

- [Bauhaus-Archiv — school history](https://www.bauhaus.de/en/discover/article/bauhaus-knowledge-in-a-nutshell/)
- [Metropolitan Museum of Art — The Bauhaus, 1919–1933](https://www.metmuseum.org/essays/the-bauhaus-1919-1933)
- [Wikipedia — Bauhaus (reference context)](https://en.wikipedia.org/wiki/Bauhaus)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
