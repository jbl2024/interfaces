# Solarpunk

**Classification:** Speculative interpretation · 2018 · English edition of the Solarpunk anthology
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-solarpunk.html` · `showroom/daily-solarpunk.html` · `showroom/archive-solarpunk.html` · `showroom/system-solarpunk.html` (all twelve component categories on one page) · `showroom/component-solarpunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.solarpunk`; canonical composition profile `environment` (`assets/study-profiles.js`).

## Overview

Organic forms, ecological themes, natural colours and environmental information.

A contemporary software interpretation of a neighbourhood almanac: cream paper, green serif headings, a leafy seal and an illustrated ecological district.

An ecological metaphor can organise information as a connected local system. Warm reading fields and branching section rules link weather, energy and shared status. The sample values remain fictional and carry no claim of measured sustainability.

## Design tokens

Canonical overrides: `assets/solarpunk.css`, loaded last by all five specimen entries. The supplied paper, ink, teal, fern, gold, clay, line and system font variables define this edition.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#f5efd9` | Almanac sheet |
| `--ink` | `#214d3d` | Text and primary controls |
| `--teal` | `#44796c` | Consumption readings |
| `--fern` | `#7e965b` | Illustration foliage |
| `--gold` | `#e4b85e` | Illustration accents |
| `--clay` | `#a64e32` | Peak, delayed service and focus |
| `--line` | `#acb69a` | Fine rules |

## Typography

System stacks from the supplied design: Iowan Old Style, Palatino Linotype, Palatino and Georgia for headings; Trebuchet MS and Arial for labels and body. Rendering varies with installed fonts. No fonts are preloaded by these entries or requested externally.

## Layout and composition

**Supplied almanac revision (9 December 2026):** `solarpunk-pulse.html` supplies the double paper frame, leafy symbol, illustration, typography and chart treatment. The page has a 1260px maximum width, 900px intermediate breakpoint and 680px stacked layout. Dedicated renderers in `assets/apps.js` preserve independent application compositions. The shared neutral navigation stays outside the paper frame and its texture.

Pulse pairs weather with the arched district scene, then electricity with services. Archive uses a collection and inspection column; The Daily uses an illustrated edition header and lead/digest hierarchy. The reference index leads to twelve numbered studies in a ruled two-column field guide that stacks on mobile. Standalone components use the same frame and controls.

The original district SVG is extracted unchanged to `assets/solarpunk/district.svg`. Source, hash and supplied-asset licence limitations are recorded in `assets/solarpunk/provenance.json`. Its infrastructure is explicitly imagined. The energy fixture measures fictional consumption only; week mode keeps the canonical twelve illustrative readings, with no inferred generation or environmental impact.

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

- Per-component overrides live in `assets/solarpunk.css` under the `.solarpunk #app` scope.
- Verify any component visually on the Design System page: `showroom/system-solarpunk.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-environment` describes a layout vocabulary, not a required DOM template. Canonical overrides are in `assets/solarpunk.css`; application composition is in `assets/apps.js`.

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

A local ecology of information. Do not present the fictional energy sample as measured environmental impact.

## Visual grammar

A double ruled paper frame holds a leafy masthead, arched district illustration, teal hatched readings and clay service notices.

## Interaction

Do not present the fictional energy sample as measured environmental impact. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Make relationships visible without hiding exact units. | Present the energy fixture as evidence of environmental impact. |
| Do not present the fictional energy sample as measured environmental impact. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs weather with an imagined district and a consumption register. Archive uses a ruled collection with an inspection column. The Daily pairs edition controls with the district illustration above lead and digest stories. Design System is a numbered field guide to twelve working component studies.

The Design System page (`showroom/system-solarpunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The illustration needs room to breathe; narrow screens stack the almanac while keeping exact readings and controls available.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-solarpunk.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 45 |
| Ornamentation | 65 |
| Information density | 45 |
| Physical materiality | 50 |
| Visual expressiveness | 70 |
| Geometric abstraction | 40 |
| Chromatic richness | 65 |

## Sources

- [World Weaver Press — Solarpunk, edited by Gerson Lodi-Ribeiro](https://www.world-weaver-press.com/store/p3/Solarpunk%3A_Ecological_and_Fantastical_Stories_in_a_Sustainable_World.html)
- [MIT Press — Climate Imagination, a comparison in climate fiction](https://mitpress.mit.edu/9780262553667/climate-imagination/)
- [Wikipedia — Solarpunk (reference context)](https://en.wikipedia.org/wiki/Solarpunk)

The supplied SVG and CSS are recorded in `assets/solarpunk/provenance.json`; no external fonts or historical screen assets are required. References supply context.
