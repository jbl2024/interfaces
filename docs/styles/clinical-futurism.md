# Clinical Futurism

**Classification:** Speculative interpretation · Fictional and speculative reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-clinical-futurism.html` · `showroom/daily-clinical-futurism.html` · `showroom/archive-clinical-futurism.html` · `showroom/system-clinical-futurism.html` (all twelve component categories on one page) · `showroom/component-clinical-futurism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.clinical-futurism`; canonical composition profile `laboratory` (`assets/study-profiles.js`).

## Overview

Sparse scientific displays, precise alignment and restrained status indicators.

A contemporary software interpretation of a light-table terminal: a pale instrument desk around a dark cyan screen, circular humidity scale, coordinate rules and coral travel advisory.

Oblivion is the direct visual reference for the supplied light-table implementation: a pale desk surrounds dark instrument fields, circular readings and fine cyan annotation. Clinical Futurism is this site’s descriptive label for a contemporary interpretation, not a formally defined film-design movement. The household readings remain fictional.

### Science-fiction references

Oblivion is the supplied implementation’s direct reference. The Martian and 2001: A Space Odyssey are editorial comparisons for screen graphics and production design.

**Oblivion (2013).** GMUNK’s project breakdown documents Vika’s Light Table, including weather, resource and drone-monitoring screens. Compare the separation of instruments, circular scales and fine linework with this specimen. [GMUNK — Oblivion GFX / Light Table UI](https://gmunk.com/Oblivion-GFX).

**The Martian (2015).** Territory Studio describes white research-facility surroundings paired with white and blue display typography on dark grey screens in the Hab. This is a useful comparison for legible scientific readouts within a clean physical setting. [Territory Studio — The Martian](https://territorystudio.com/project/the-martian/).

**2001: A Space Odyssey (1968).** The white Space Station Five lobby offers a production-design comparison for the pale architectural frame around technology. This comparison concerns the surrounding space, rather than a match for the cyan interface graphics. [Production Designers Collective — Connecting the Dots: 2001: A Space Odyssey](https://www.productiondesignerscollective.org/Connecting-The-Dots-2001-A-Space-Odyssey/).

## Design tokens

Canonical overrides: `assets/clinical-futurism.css`, loaded last by all five specimen entries. The supplied desk, screen, cyan and coral palette and system typography define this edition.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#172a31` | Chassis text |
| `--screen` | `#071419` | Display field |
| `--cyan` | `#83d6ea` | Instruments and controls |
| `--bright` | `#d9f4f8` | Screen text |
| `--dim` | `#8ba9b2` | Secondary labels |
| `--line` | `#31505b` | Fine rules |
| `--red` | `#ff917d` | Peak and travel advisory |
| `--paper` | `#e8eeed` | Exterior desk |

## Typography

The supplied system stacks use Avenir Next, Segoe UI and Arial for readings/body; SFMono-Regular, Consolas and Liberation Mono for labels/registers. Installed fonts determine rendering. No specimen font preloads or external font requests are needed. Large lightweight measures contrast with compact monospaced annotations.

## Layout and composition

**Supplied revision (9 December 2026):** `oblivion-pulse-v2.html` supplies the light-table chassis, cloud backdrop, dark dotted screen, circular humidity instrument, diagnostic symbols and coral advisory. Dedicated renderers in `assets/apps.js` preserve independent application compositions; the neutral navigation stays outside the scene. The supplied visual reference is a contemporary fictional study, not a medical device or an emulation.

The page has a 1510px maximum width, 1050px intermediate breakpoint and 620px stacked layout. Pulse places weather, energy and services in three regions; services span the two-column tablet display. Archive uses query, register and inspection columns, with inspection below at tablet widths. The Daily separates edition controls from a lead/digest reading area. The reference places a component index beside two columns of ruled studies. At narrow widths the index becomes two columns and the studies stack. Standalone components retain the same chassis and native controls.

The supplied SVG and CSS remain inline or in the dedicated stylesheet. The humidity dial’s 100 static graduation marks are baked from the supplied generator. `assets/clinical-futurism/provenance.json` records source, hash and licence limitations. Week mode retains the canonical twelve illustrative readings, not seven daily aggregates; chart, sample strip and exact table use the same values.

Contrast scenario: compare Pulse with LCARS while showing the travel notice. This interpretation encloses weather, energy and services in a pale instrument desk; LCARS links readout zones with a continuous coloured navigation rail. Both retain the same fictional tasks and measurements.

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

- Canonical component overrides live in `assets/clinical-futurism.css`, scoped to `.clinical-futurism #app`.
- Verify any component visually on the Design System page: `showroom/system-clinical-futurism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-laboratory` describes a layout vocabulary, not a required DOM template. Canonical overrides are in `assets/clinical-futurism.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single fixed scheme: a light chassis and dark cyan display** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- Supplied controls have brief filter/background transitions when reduced motion is not requested; the dedicated reduced-motion rule disables them. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

Precision is the visual atmosphere. State the sample's units and avoid invented diagnostic conclusions.

## Visual grammar

A pale layered chassis encloses a dark dotted display. Fine cyan rules separate instruments, sample registers and diagnostic symbols; coral marks the peak and delayed rail service.

## Interaction

State the sample's units and avoid invented diagnostic conclusions. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Show units and fixture limits beside each reading. | Imply that the display provides medical or diagnostic information. |
| State the sample's units and avoid invented diagnostic conclusions. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse places atmosphere, consumption and service diagnostics in three instrument regions. Archive separates query controls, the collection register and record inspection. The Daily pairs a lead reading field with secondary dispatches. Design System places a numbered index beside twelve working control studies.

The Design System page (`showroom/system-clinical-futurism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Sparse data still requires context; empty space is not evidence of accuracy.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-clinical-futurism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 5 |
| Information density | 85 |
| Physical materiality | 5 |
| Visual expressiveness | 25 |
| Geometric abstraction | 65 |
| Chromatic richness | 10 |

## Sources

- [GMUNK — Oblivion GFX / Light Table UI](https://gmunk.com/Oblivion-GFX)
- [Territory Studio — The Martian](https://territorystudio.com/project/the-martian/)
- [Production Designers Collective — Connecting the Dots: 2001: A Space Odyssey](https://www.productiondesignerscollective.org/Connecting-The-Dots-2001-A-Space-Odyssey/)

- [Wikipedia — Scientific visualization (reference context)](https://en.wikipedia.org/wiki/Scientific_visualization)

Supplied inline SVG/CSS provenance is recorded in `assets/clinical-futurism/provenance.json`. References supply context; no external fonts or historical screen assets are required.
