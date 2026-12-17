# Swiss Style

**Classification:** Historical movement · 1950s–1960s · Swiss graphic design
**Family:** Modernism · **Collections:** Foundations
**Specimens:** `showroom/pulse-swiss.html` · `showroom/daily-swiss.html` · `showroom/archive-swiss.html` · `showroom/system-swiss.html` (all twelve component categories on one page) · `showroom/component-swiss.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.swiss`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

## Overview

Modular grids, asymmetric composition, sans-serif typography and strong alignment.

A rational visual language in which the grid, typography and alignment make complex information legible. Often called the International Typographic Style, it is not a recipe for neutral-looking software: its expressive force comes from the deliberate arrangement of information.

## Design tokens

All five specimens use white paper, near-black text and red accents. Pulse defines its own sheet in `src/styles/swiss/style.css`, with Helvetica Neue and a blue keyboard focus ring. The other specimens inherit the Swiss tokens in the shared specimen stylesheet.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#c52b22` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ffffff` | Page background |
| `--edge` | `#cccccc` | Borders, rules, separators |
| `--fg` | `#171717` | Primary text and foreground |
| `--focus` | `#c52b22` | Keyboard focus ring colour |
| `--font` | `'Inter', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#fff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#ffffff`, `#171717`, `#c52b22`, `#cccccc`

## Typography

- **Body:** `--font` = `'Inter', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Archivo', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Supplied Pulse revision (8 December 2026):** only `pulse-swiss.html` loads `assets/swiss.css` last. `swissPulse()` adapts `swiss-pulse.html`: a twelve-column sheet, a four-column weather reading beside eight columns of electricity, a lower service register and a red travel notice. The supplied original pulse mark and weather symbol remain inline SVG. System Helvetica Neue / Helvetica / Arial follow the reference; companion designs retain their existing layouts and fonts. The neutral navigation stays outside the sheet.

All semantic actions remain shared. Weekly data keeps the canonical twelve illustrative intervals rather than the supplied seven-day series. Bars, peak interval and exact table derive from the same array; reset closes the disclosure. At narrow widths the sheet becomes six columns and sections stack. The nearest contrast is Newspaper Editorial: compare the same energy-period task to see Swiss’s numeric grid against a publication-led briefing.


**Collection finishing pass (8 December 2026):** a working typographic grid, red used as a locator. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Style-specific grids: `.swiss .pulse-layout{display:grid;grid-template-columns:1.5fr 1fr;gap:1.5rem}`; `.swiss .archive-layout{display:grid;grid-template-columns:2fr 1fr;gap:1.5rem}`; `.swiss .article-list{display:grid;grid-template-columns:1.4fr 1fr;gap:1rem}`
- Finishing breakpoints: 1050px, 800px and 650px in `assets/refinements.css`; reference modules reflow to two columns and then one. Original application breakpoints remain in the base stylesheets. Narrow layouts preserve native controls and complete text.

## Components

All specimens implement the same twelve component categories (shared markup in `componentHTML`, `assets/apps.js`):

- **Actions** (`button`)
- **Form validation** (`input`)
- **Selection** (`select`)
- **Binary state** (`toggle`)
- **Navigation** (`navigation`)
- **Data table** (`table`)
- **Notification** (`alert`)
- **Modal dialog** (`dialog`)
- **Progress** (`progress`)
- **Status indicators** (`badge`)
- **Disclosure** (`accordion`)
- **Search** (`search`)

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.swiss` scope.
- Verify any component visually on the Design System page: `showroom/system-swiss.html`.


## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

The designer makes relationships visible. A grid provides a common measure, but asymmetric composition can generate rhythm and tension. Typography is information, not an embellishment applied after the layout is finished.

## Visual grammar

Use a disciplined modular grid, flush-left typography, strong differences of scale, aligned baselines and a restrained accent. Treat whitespace as a measurable interval. Prefer neutral grotesques and geometric graphic devices to ornamental decoration.

## Interaction

Use visible text labels, simple rules, predictable focus order and direct selection. An active item can be indicated by a red mark and a textual state. Make errors specific; use structure rather than decorative animation to explain a transition.

## Do and do not

| Do | Do not |
|---|---|
| Establish a repeatable grid and align edges. | Make every view a symmetric card grid. |
| Use type scale and spacing before adding surfaces. | Treat red and Helvetica as sufficient evidence of Swiss design. |
| Let an accent communicate a specific hierarchy. | Suppress focus or error states in the name of neutrality. |

## Application translations

Pulse places its lead temperature in a large typographic block and aligns readings on a common axis. Archive uses an index-like list with a separate metadata column. The Daily prioritises a lead story without imitating a printed broadsheet.

The Design System page (`showroom/system-swiss.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-swiss.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 10 |
| Information density | 80 |
| Physical materiality | 10 |
| Visual expressiveness | 40 |
| Geometric abstraction | 90 |
| Chromatic richness | 30 |

## Sources

- [Poster House — The Swiss Grid](https://swissgrid.posterhouse.org/)
- [About Switzerland — Swiss Style forever](https://www.aboutswitzerland.eda.admin.ch/en/swiss-style-forever-the-story-of-a-graphic-design-tradition)
- [Wikipedia — International Typographic Style](https://en.wikipedia.org/wiki/International_Typographic_Style)
