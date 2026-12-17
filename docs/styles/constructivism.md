# Constructivism

**Classification:** Historical reference · 1923 · El Lissitzky’s For the Voice
**Family:** Modernism · **Collections:** Against the Grid
**Specimens:** `showroom/pulse-constructivism.html` · `showroom/daily-constructivism.html` · `showroom/archive-constructivism.html` · `showroom/system-constructivism.html` (all twelve component categories on one page) · `showroom/component-constructivism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.constructivism`; canonical composition profile `dispatch` (`assets/study-profiles.js`).

## Overview

Diagonal composition, bold geometric shapes and directional typography.

A contemporary software interpretation of a printed domestic bulletin: a halftone rail montage, angled red transit notice, heavy condensed headings and a dark consumption register.

A directional composition asks the reader to enter at a particular point. Here the system brief leads, while measurements sit in a secondary column. The news interpretation uses unequal headline weight rather than treating every story as equally important.

## Design tokens

Canonical overrides: `assets/constructivism.css`, loaded last by all five specimen entries. The supplied paper, ink, red and system typography define this edition.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#e9dfc7` | Bulletin sheet |
| `--ink` | `#201e1a` | Type and dark registers |
| `--red` | `#b72b23` | Directional framing and status |
| `--light` | `#f8efd9` | Inverse type and controls |
| `--rule` | `#817767` | Fine separators |
| `--focus` | `#23618b` | Dashed keyboard outline on paper |

## Typography

The supplied display stack is Impact, Arial Black and Liberation Sans Narrow; the reading stack is Arial. Heavy condensed display headings contrast with upright sans-serif paragraphs, labels and buttons. Installed fonts determine rendering. No specimen font preloads or external font requests are needed.

## Layout and composition

**Supplied revision (9 December 2026):** `constructivism-pulse.html` supplies the heavy masthead, rail montage, slanted red transit notice, grain and dark energy register. Dedicated renderers in `assets/apps.js` preserve independent application compositions; the neutral navigation stays outside the printed sheet.

The sheet has an 1180px maximum width, 850px intermediate breakpoint and 620px stacked layout. Pulse leads with the transit bulletin and puts weather/services beside the energy register. At narrow widths, weather, energy and services follow in that order. Archive uses a red search brief, paper collection and dark inspection column. The Daily uses an angled lead and dark dispatch column. The component reference has a red numbered index and two-column ruled studies that stack below 620px. Standalone components use the same frame and controls.

The rail montage is extracted without drawing changes to `assets/constructivism/rail.svg`, with the SVG namespace added for standalone loading. `assets/constructivism/provenance.json` records its source, hash and licence limitations. It is an illustration, not an archival photograph. Week mode retains the canonical twelve illustrative readings, not a seven-day aggregate.

Contrast scenario: compare Pulse with Swiss and the transit notice visible. This version leads with the disruption montage and red bulletin; Swiss distributes the same weather, energy and service fixture through its typographic grid. This is a comparison of these implementations, not a claim of historical influence.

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

- Canonical component overrides live in `assets/constructivism.css`, scoped to `.constructivism #app`.
- Verify any component visually on the Design System page: `showroom/system-constructivism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-dispatch` describes a layout vocabulary, not a required DOM template. Canonical overrides are in `assets/constructivism.css`; application composition is in `assets/apps.js`.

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

Direction establishes priority. Angle the framing, never paragraphs or form fields.

## Visual grammar

Oversized upright display type, diagonal red framing, converging tracks, coarse paper grain and square controls establish a directional hierarchy. Pale hatched bars sit inside a dark energy field.

## Interaction

Angle the framing, never paragraphs or form fields. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make the reading direction and lead item unmistakable. | Rotate body text or force readers to decode diagonals. |
| Angle the framing, never paragraphs or form fields. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse leads with the rail disruption montage above weather, a service list and the dark energy register. Archive pairs a red search brief with a collection register and dark inspection column. The Daily gives its lead story a slanted red field beside dark secondary dispatches. Design System uses a red numbered index and twelve ruled component studies.

The Design System page (`showroom/system-constructivism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Directional emphasis becomes noise when several elements compete to be the entry point.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-constructivism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 30 |
| Information density | 85 |
| Physical materiality | 10 |
| Visual expressiveness | 85 |
| Geometric abstraction | 75 |
| Chromatic richness | 40 |

## Sources

- [MoMA — Constructivism](https://www.moma.org/collection/terms/constructivism)
- [Tate Archive — Naum Gabo papers, biographical history](https://archive.tate.org.uk/Record.aspx?id=TGA+9313&src=CalmView.Catalog)
- [Wikipedia — Constructivism (art) (reference context)](https://en.wikipedia.org/wiki/Constructivism_(art))

Supplied SVG/CSS provenance is recorded in `assets/constructivism/provenance.json`. References supply context; no historical screen assets or external fonts are required.
