# Frutiger Aero

**Classification:** Interface paradigm · 2005–2013 · approximate period of popularity
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-frutiger-aero.html` · `showroom/daily-frutiger-aero.html` · `showroom/archive-frutiger-aero.html` · `showroom/system-frutiger-aero.html` (all twelve component categories on one page) · `showroom/component-frutiger-aero.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.frutiger-aero`; canonical composition profile `environment` (`assets/study-profiles.js`).

**Spec provenance:** computed styles captured from live renders on 2026-12-18 (Chromium 159.0.8154.110, `?embed=1`, viewports 390/768/1440px). Regenerate with `uv run --locked --with playwright python tools/build_style_docs.py frutiger-aero`; without Playwright the technical chapters fall back to stylesheet scraping.

## Overview

Glossy surfaces, translucency, nature imagery and optimistic technology motifs.

A bright landscape lies behind a household display of glassy controls, water and sky. The scene links the weather outside to the services inside.

## Design tokens

Resolved custom properties on `body.frutiger-aero`, captured from live renders at 1440px. Values are computed, after every stylesheet layer (later sheets override earlier ones). Applications with identical resolved tokens are grouped. Tokens defined on descendant elements rather than `body` are not listed.

### Pulse · The Daily · Archive · Design System

Stylesheet order: `fonts.css` → `specimen.css` → `studies.css` → `refinements.css` → `frutiger-aero.css`.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#67c7ec` | Page background |
| `--fg` | `#163e55` | Primary text and foreground |
| `--surface` | `#f9ffff` | Panel / raised surface |
| `--edge` | `#b3d2db` | Borders, rules, separators |
| `--accent` | `#147db6` | Accent: selection, primary actions, emphasis |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--focus` | `#073e76` | Keyboard focus ring colour |
| `--font` | `'Segoe UI','Trebuchet MS',Arial,sans-serif` | Body font stack |
| `--font-display` | `'Segoe UI','Trebuchet MS',Arial,sans-serif` | Display / heading font stack |
| `--blue` | `#147db6` | Style-specific token |
| `--green` | `#417a16` | Style-specific token |
| `--ink` | `#163e55` | Style-specific token |
| `--line` | `#b3d2db` | Style-specific token |
| `--muted` | `#426478` | Style-specific token |

**Palette:** `#67c7ec`, `#163e55`, `#147db6`, `#417a16`, `#f9ffff`

## Typography

Element rows describe the first matching element inside the specimen root (`#app`, or the main element of bespoke pages) at the widest captured viewport; the scale table lists every element whose size changes across viewports.

### Pulse

Body: `15px/normal` Segoe UI stack, text `#163e55` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Segoe UI | 38px | 600 | 38px | -2px | #236987 |
| `h2` | Segoe UI | 21px | 500 | normal | -0.4px | #163e55 |
| `p` | Segoe UI | 12px | 400 | normal | normal | #426478 |
| `.brand` | Segoe UI | 38px | 600 | 38px | -2px | #236987 |
| `button` | Segoe UI | 13px | 600 | normal | normal | #073d59 |
| `table` | Segoe UI | 12px | 400 | normal | normal | #163e55 |
| `th` | Segoe UI | 12px | 700 | normal | normal | #163e55 |
| `td` | Segoe UI | 12px | 400 | normal | normal | #163e55 |
| `summary` | Segoe UI | 13px | 400 | normal | normal | #145e88 |
| `.footer` | Segoe UI | 11px | 400 | normal | normal | #416778 |
| `.notice` | Segoe UI | 13px | 400 | 19.5px | normal | #66501b |
| `.peak` | Segoe UI | 12px | 400 | normal | normal | #365b32 |
| `.notice strong` | Segoe UI | 13px | 700 | 19.5px | normal | #644914 |
| `.notice-toggle` | Segoe UI | 13px | 400 | normal | normal | #145e88 |
| `.edition` | Segoe UI | 12px | 400 | 18.6px | normal | #3e6c81 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 38px | 38px | 32px |
| `.brand` | 38px | 38px | 32px |
| `.edition` | 12px | 12px | 10px |

### The Daily

Body: `15px/normal` Segoe UI stack, text `#163e55` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Segoe UI | 34px | 600 | 34px | -1.3px | #236987 |
| `h2` | Segoe UI | 20.25px | 700 | 24.3px | normal | #163e55 |
| `p` | Segoe UI | 11px | 400 | 16.5px | 0.5px | #426478 |
| `.brand` | Segoe UI | 34px | 600 | 34px | -1.3px | #236987 |
| `button` | Segoe UI | 13px | 600 | normal | normal | #174a61 |
| `input` | Segoe UI | 13px | 400 | normal | normal | #163e55 |
| `select` | Segoe UI | 13px | 400 | normal | normal | #163e55 |
| `label` | Segoe UI | 13px | 400 | 19.5px | normal | #163e55 |
| `.footer` | Segoe UI | 11px | 400 | normal | normal | #416778 |
| `.edition` | Segoe UI | 12px | 400 | 18.6px | normal | #3e6c81 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 34px | 25px | 28px |
| `.brand` | 34px | 25px | 28px |
| `.edition` | 12px | 12px | 10px |

### Archive

Body: `15px/normal` Segoe UI stack, text `#163e55` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Segoe UI | 34px | 600 | 34px | -1.3px | #236987 |
| `h2` | Segoe UI | 21px | 500 | normal | -0.4px | #163e55 |
| `p` | Segoe UI | 12px | 400 | normal | normal | #426478 |
| `.brand` | Segoe UI | 34px | 600 | 34px | -1.3px | #236987 |
| `.kicker` | Segoe UI | 12px | 400 | normal | normal | #426478 |
| `button` | Segoe UI | 13px | 600 | normal | normal | #174a61 |
| `input` | Segoe UI | 13px | 400 | normal | normal | #163e55 |
| `select` | Segoe UI | 13px | 400 | normal | normal | #163e55 |
| `label` | Segoe UI | 13px | 400 | 19.5px | normal | #163e55 |
| `.footer` | Segoe UI | 11px | 400 | normal | normal | #416778 |
| `.notice` | Segoe UI | 13px | 400 | 19.5px | normal | #66501b |
| `.edition` | Segoe UI | 12px | 400 | 18.6px | normal | #3e6c81 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 34px | 25px | 28px |
| `.brand` | 34px | 25px | 28px |
| `.edition` | 12px | 12px | 10px |

### Design System

Body: `15px/normal` Segoe UI stack, text `#163e55` on `transparent`.

| Element | Family | Size | Weight | Line | Tracking | Colour |
|---|---|---|---|---|---|---|
| `h1` | Segoe UI | 34px | 600 | 34px | -1.3px | #236987 |
| `h2` | Segoe UI | 21px | 500 | normal | -0.4px | #163e55 |
| `p` | Segoe UI | 12px | 400 | 18px | normal | #365b32 |
| `.brand` | Segoe UI | 34px | 600 | 34px | -1.3px | #236987 |
| `button` | Segoe UI | 13px | 600 | normal | normal | #174a61 |
| `input` | Segoe UI | 13px | 400 | normal | normal | #163e55 |
| `select` | Segoe UI | 13px | 400 | normal | normal | #163e55 |
| `table` | Segoe UI | 12px | 400 | 18px | normal | #0b3d5c |
| `th` | Segoe UI | 12px | 700 | 18px | normal | #0b3d5c |
| `td` | Segoe UI | 12px | 400 | 18px | normal | #0b3d5c |
| `.badge` | Segoe UI | 12px | 400 | 18px | normal | #365b32 |
| `.state` | Segoe UI | 12px | 400 | 18px | normal | #365b32 |
| `summary` | Segoe UI | 15px | 400 | 22.5px | normal | #145e88 |
| `label` | Segoe UI | 13px | 400 | 19.5px | normal | #163e55 |
| `.footer` | Segoe UI | 11px | 400 | normal | normal | #416778 |
| `.edition` | Segoe UI | 12px | 400 | 18.6px | normal | #3e6c81 |

Size changes across viewports:

| Element | 1440px | 768px | 390px |
|---|---|---|---|
| `h1` | 34px | 25px | 28px |
| `.brand` | 34px | 25px | 28px |
| `.edition` | 12px | 12px | 10px |

The supplied system stack is Segoe UI, Trebuchet MS and Arial. Installed fonts determine rendering; no specimen font preloads or external font requests are needed. Large lightweight temperatures and totals contrast with compact labels and medium-weight section headings.

Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime. System stacks resolve to whatever the rendering machine provides.

## Layout and composition

Composition profile: `environment` (entry `frutiger-aero` in `assets/study-profiles.js`).

Container geometry below is computed from live renders at 1440, 768, 390px. Grids report their resolved track sizes; `column` notes a grid-column span.

### Pulse

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 12px 10px · bottom 1px solid #9cc9d7 |
| `.energy` | block flow | block flow | block flow |
| `.chart` | block flow | block flow | block flow |
| `.footer` | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 10px · top 1px solid #b9d9df |

No horizontal overflow at any captured width (document width tracks the viewport).

### The Daily

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 12px 10px · bottom 1px solid #9cc9d7 |
| `.footer` | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 10px · top 1px solid #b9d9df |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Archive

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 12px 10px · bottom 1px solid #9cc9d7 |
| `.data-row` | flex · padding 17px 0px · bottom 1px solid #c8dce2 | flex · padding 17px 0px · bottom 1px solid #c8dce2 | flex · padding 17px 0px · bottom 1px solid #c8dce2 |
| `.footer` | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 10px · top 1px solid #b9d9df |
| `.filter` | flex | flex | flex |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

### Design System

| Container | 1440px | 768px | 390px |
|---|---|---|---|
| `.mast` | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 17px 25px · bottom 1px solid #9cc9d7 | flex · padding 12px 10px · bottom 1px solid #9cc9d7 |
| `.panel` | padding 12px · top 1px solid #e3c878 · bottom 1px solid #e3c878 | padding 12px · top 1px solid #e3c878 · bottom 1px solid #e3c878 | padding 12px · top 1px solid #e3c878 · bottom 1px solid #e3c878 |
| `.footer` | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 12px 24px · top 1px solid #b9d9df | flex · padding 10px · top 1px solid #b9d9df |
| `.component-demo` | top 1px solid #a9cedc · bottom 1px solid #a9cedc | top 1px solid #a9cedc · bottom 1px solid #a9cedc | top 1px solid #a9cedc · bottom 1px solid #a9cedc |
| `.actions` | flex | flex | flex |

No horizontal overflow at any captured width (document width tracks the viewport).

## Components

All twelve categories were probed on `showroom/system-frutiger-aero.html` at 1440px (computed styles; the dialog study was opened before probing). Verify any component visually on the Design System page.

| Category | Control | Resolved specification |
|---|---|---|
| Actions | `Action button` | Segoe UI 13px/600 · #174a61 · image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(218, 237, 243) 49%, … · border 1px solid #8caeb9 · radius 18px · padding 6px 16px · shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px 0px |
| Actions | `Disabled button` | Segoe UI 13px/600 · #174a61 · image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(218, 237, 243) 49%, … · border 1px solid #8caeb9 · radius 18px · padding 6px 16px · shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px 0px · opacity 0.5 |
| Form validation | `Text input` | Segoe UI 13px · #163e55 · image linear-gradient(rgb(241, 250, 255), rgb(255, 255, 255) 40%) · border 1px solid #85b1c2 · radius 5px · padding 8px 10px · shadow rgba(123, 180, 197, 0.18) 0px 1px 3px 0px inset |
| Selection | `Select` | Segoe UI 13px · #163e55 · image linear-gradient(rgb(241, 250, 255), rgb(255, 255, 255) 40%) · border 1px solid #85b1c2 · radius 5px · padding 8px 10px · shadow rgba(123, 180, 197, 0.18) 0px 1px 3px 0px inset |
| Binary state | `Checkbox` | Segoe UI 13px · #163e55 on #f9ffff · accent-color #147db6 |
| Navigation | `Nav button` | Segoe UI 13px/600 · #073d59 · image linear-gradient(rgb(247, 255, 255), rgb(181, 237, 255) 19%, rgb(85, 195, 237) 48%, rgb(… · border 1px solid #2777a1 · radius 18px · padding 6px 16px · shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px 0px |
| Navigation | `Pressed nav button` | Segoe UI 13px/600 · #073d59 · image linear-gradient(rgb(247, 255, 255), rgb(181, 237, 255) 19%, rgb(85, 195, 237) 48%, rgb(… · border 1px solid #2777a1 · radius 18px · padding 6px 16px · shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px 0px |
| Data table | `Table` | Segoe UI 12px · #0b3d5c |
| Data table | `Header cell` | Segoe UI 12px/700 · #0b3d5c · border bottom 1px solid #c8dce2 · padding 5px 7px |
| Data table | `Body cell` | Segoe UI 12px · #0b3d5c · border bottom 1px solid #c8dce2 · padding 5px 7px |
| Notification | `Alert panel` | Segoe UI 15px · #66501b · image linear-gradient(rgb(255, 253, 241), rgb(255, 245, 213)) · border 1px solid #e3c878 · radius 10px · padding 12px · shadow #ffffff 0px 1px 0px 0px inset |
| Modal dialog | `Dialog (opened)` | Segoe UI 15px · #163e55 on #f9ffff · border 1px solid #8bc7df · radius 14px · padding 24px · shadow rgba(22, 103, 137, 0.337) 0px 12px 45px 0px |
| Progress | `Progress bar` | Segoe UI 13px · #163e55 · accent-color #147db6 |
| Progress | `Range input` | Segoe UI 13px · #163e55 on #f9ffff · border 1px solid #b3d2db · accent-color #147db6 |
| Status indicators | `Badge` | Segoe UI 12px · #365b32 · image linear-gradient(rgb(237, 255, 210), rgb(210, 236, 172)) · border 1px solid #9db67a · radius 5px · padding 4px 8px |
| Status indicators | `Status indicator` | Segoe UI 12px · #365b32 · padding 4px 0px |
| Disclosure | `Disclosure` | Segoe UI 15px · #0b3d5c · border bottom 1px solid #b3d2db · padding 12px 0px |
| Disclosure | `Summary` | Segoe UI 15px · #145e88 · padding 4px 0px |
| Search | `Search input` | Segoe UI 13px · #163e55 · image linear-gradient(rgb(241, 250, 255), rgb(255, 255, 255) 40%) · border 1px solid #85b1c2 · radius 5px · padding 8px 10px · shadow rgba(123, 180, 197, 0.18) 0px 1px 3px 0px inset |

## States and feedback

Interaction states below were probed with a real keyboard and pointer at 1440px (Tab focus, hover, pressed and disabled controls).

### Keyboard focus ring

| App | Focus stop | Computed outline |
|---|---|---|
| Pulse | `button` “°C” | `#073e76` solid 3px, offset 3px |
| Pulse | `button` “°F” | `#073e76` solid 3px, offset 3px |
| The Daily | `input` “” | `#073e76` solid 3px, offset 4px |
| The Daily | `select` “AllDesignCultureTechnology” | `#073e76` solid 3px, offset 4px |
| Archive | `input` “” | `#073e76` solid 3px, offset 4px |
| Archive | `select` “AllDesignTechnologyCulture” | `#073e76` solid 3px, offset 4px |
| Design System | `a` “01Actions” | `#073e76` solid 3px, offset 4px |
| Design System | `a` “02Form validation” | `#073e76` solid 3px, offset 4px |

### Hover (first visible `#app button`)

| App | Control | Rest | Hover |
|---|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#073d59`, shadow #ffffff 0px 1px 1px 0px inset, rgba(20, 106, 158, 0.267) 0px 1px 2p…, image linear-gradient(rgb(247, 255, 255) 0%, rgb(181, 237, 255) 19%, rgb(… | bg `transparent`, text `#073d59`, shadow #ffffff 0px 1px 1px 0px inset, rgba(20, 106, 158, 0.267) 0px 1px 2p…, image linear-gradient(rgb(247, 255, 255) 0%, rgb(181, 237, 255) 19%, rgb(…, filter brightness(1.07) |
| The Daily | `button` “Show saved” | bg `transparent`, text `#174a61`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(… | bg `transparent`, text `#174a61`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(…, filter brightness(1.07) |
| Archive | `button` “Show saved” | bg `transparent`, text `#174a61`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(… | bg `transparent`, text `#174a61`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(…, filter brightness(1.07) |
| Design System | `button` “Continue” | bg `transparent`, text `#174a61`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(… | bg `transparent`, text `#174a61`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(255, 255, 255) 0%, rgb(255, 255, 255) 34%, rgb(…, filter brightness(1.07) |

### Pressed (`[aria-pressed=true]`)

| App | Control | Resolved pressed state |
|---|---|---|
| Pulse | `button` “°C” | bg `transparent`, text `#073d59`, shadow #ffffff 0px 1px 1px 0px inset, rgba(20, 106, 158, 0.267) 0px 1px 2p…, image linear-gradient(rgb(247, 255, 255) 0%, rgb(181, 237, 255) 19%, rgb(…, marker none |
| Pulse | `button` “Today” | bg `transparent`, text `#073d59`, shadow #ffffff 0px 1px 1px 0px inset, rgba(20, 106, 158, 0.267) 0px 1px 2p…, image linear-gradient(rgb(247, 255, 255) 0%, rgb(181, 237, 255) 19%, rgb(…, marker none |
| Design System | `button` “Overview” | bg `transparent`, text `#073d59`, shadow #ffffff 0px 1px 1px 0px inset, rgba(71, 127, 153, 0.15) 0px 1px 3px…, image linear-gradient(rgb(247, 255, 255), rgb(181, 237, 255) 19%, rgb(85,…, marker none |

### Disabled controls

| App | Control | Opacity | Text | Cursor |
|---|---|---|---|---|
| Design System | `button` “Unavailable” | 0.5 | `#174a61` | default |

- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

Computed on `body` at 1440px: `color-scheme: normal`, background `transparent` — Pulse · The Daily · Archive · Design System.

This style defines a **single colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

Computed motion census at 1440px (elements inside the specimen root):

- **Pulse:** 0 of 243 elements transition, 0 animate.
- **The Daily:** 0 of 61 elements transition, 0 animate.
- **Archive:** 0 of 89 elements transition, 0 animate.
- **Design System:** 0 of 189 elements transition, 0 animate.

The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.
- Keyboard focus rings were verified by Tab probe on every application at capture time (see States and feedback).

## Principles

The environment surrounds the reading. Opaque reading surfaces preserve text clarity beneath translucent framing.

## Visual grammar

A rounded glass rim surrounds a silver-blue masthead, bright landscape and opaque workspace. Blue fluted chart bars turn green at the peak; service lamps repeat the glossy material.

## Interaction

Opaque reading surfaces preserve text clarity beneath translucent framing. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep readable surfaces opaque inside the glossy frame. | Use transparency over essential text without a contrast fallback. |
| Opaque reading surfaces preserve text clarity beneath translucent framing. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse places weather and a humidity orb over the landscape, above an electricity plot and connected services. Archive uses landscape search controls and a collection/inspection workspace. The Daily places the lead story over the scene with a story-count orb and a digest below. Design System groups twelve working studies in glossy control windows.

The Design System page (`showroom/system-frutiger-aero.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Gloss and environmental imagery can overwhelm small readings if every surface demands attention.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-frutiger-aero.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.
- Machine-checked at capture (2026-12-18): all 4 application pages rendered with no page errors and no horizontal overflow at 390/768/1440px.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 50 |
| Ornamentation | 80 |
| Information density | 50 |
| Physical materiality | 65 |
| Visual expressiveness | 85 |
| Geometric abstraction | 45 |
| Chromatic richness | 80 |

## Sources

- [Consumer Aesthetics Research Institute — Frutiger Aero](https://cari.institute/aesthetics/frutiger-aero)
- [Microsoft — Desktop Window Manager, Blur Behind Overview](https://learn.microsoft.com/en-us/windows/win32/dwm/blur-ovw)
- [Wikipedia — Frutiger Aero (reference context)](https://en.wikipedia.org/wiki/Frutiger_Aero)

Supplied SVG/CSS provenance is recorded in `assets/frutiger-aero/provenance.json`. References supply context; no external fonts or historical screen assets are required.
