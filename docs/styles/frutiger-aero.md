# Frutiger Aero

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-frutiger-aero.html` · `showroom/daily-frutiger-aero.html` · `showroom/archive-frutiger-aero.html` · `showroom/system-frutiger-aero.html` (all twelve component categories on one page) · `showroom/component-frutiger-aero.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.frutiger-aero`; canonical composition profile `environment` (`assets/study-profiles.js`).

## Overview

Glossy surfaces, translucency, nature imagery and optimistic technology motifs.

A contemporary software interpretation of a glossy home information centre: a sky, lake and grass landscape, translucent humidity orb, blue gel switches and illustrated service icons.

The environmental frame connects household readings to an imagined surrounding world. A supplied SVG landscape and glossy framing surround the weather and opaque workspace. This contemporary interpretation uses the optimistic consumer-software vocabulary without importing stock nature photography.

## Design tokens

Canonical overrides: `assets/frutiger-aero.css`, loaded last by all five specimen entries. The supplied palette, gloss and system font stack define this edition.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#163e55` | Text |
| `--blue` | `#147db6` | Actions and chart |
| `--green` | `#417a16` | Peak and status |
| `--muted` | `#426478` | Secondary labels |
| `--line` | `#b3d2db` | Rules |
| `--focus` | `#073e76` | Keyboard outline |

## Typography

The supplied system stack is Segoe UI, Trebuchet MS and Arial. Installed fonts determine rendering; no specimen font preloads or external font requests are needed. Large lightweight temperatures and totals contrast with compact labels and medium-weight section headings.

## Layout and composition

**Supplied revision (9 December 2026):** `frutiger-aero-pulse.html` supplies the rounded glass rim, silver-blue masthead, sky/lake/grass scene, humidity orb, fluted chart bars and service icons. Dedicated renderers in `assets/apps.js` preserve independent application compositions. The neutral navigation stays outside the desktop shell.

The main shell has a 1120px maximum width, 760px stacked workspace breakpoint and 390px compact adjustments. Pulse preserves the two weather fields at narrow widths while its lower workspace stacks. Archive uses landscape search controls and a collection/inspection workspace. The Daily uses an illustrated lead with a real story-count orb and a three-column digest that stacks. The component reference has a landscape index above two-column glossy control windows, stacking below 760px. Standalone components retain the same control-window treatment.

The landscape SVG includes 4200 grass paths precomputed from the supplied seeded generator. It is a reusable local image, with no runtime grass generation. `assets/frutiger-aero/provenance.json` records its source, hash and licence limitations. The scene is decorative; fictional readings do not describe the picture. Week mode retains the canonical twelve illustrative intervals, not a seven-day aggregate.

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

- Canonical component overrides live in `assets/frutiger-aero.css`, scoped to `.frutiger-aero #app`.
- Verify any component visually on the Design System page: `showroom/system-frutiger-aero.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-environment` describes a layout vocabulary, not a required DOM template. Canonical overrides are in `assets/frutiger-aero.css`; application composition is in `assets/apps.js`.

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
