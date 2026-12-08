# Frutiger Aero

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation
**Family:** Digital archaeology · **Collections:** Forgotten Computers
**Specimens:** `showroom/pulse-frutiger-aero.html` · `showroom/daily-frutiger-aero.html` · `showroom/archive-frutiger-aero.html` · `showroom/system-frutiger-aero.html` (all twelve component categories on one page) · `showroom/component-frutiger-aero.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.frutiger-aero`; canonical composition profile `environment` (`assets/study-profiles.js`).

## Overview

Glossy surfaces, translucency, nature imagery and optimistic technology motifs.

A contemporary software interpretation. The environment surrounds the reading. Blue glass-like surfaces and original leaf forms place weather in an optimistic landscape.

The environmental frame can make weather feel connected to an imagined surrounding world. Original leaf forms and blue glossy framing surround opaque reading areas. The interpretation examines that optimistic consumer-software vocabulary without importing stock nature photography.

## Design tokens

Single source of truth: the custom-property block `.frutiger-aero` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#0b6fb8` | Accent: selection, primary actions, emphasis |
| `--bg` | `#4aa8e0` | Page background |
| `--edge` | `#7db9d9` | Borders, rules, separators |
| `--fg` | `#0b3d5c` | Primary text and foreground |
| `--focus` | `#d95f02` | Keyboard focus ring colour |
| `--font` | `'Selawik','Segoe UI',Arial,Helvetica,sans-serif` | Body font stack |
| `--font-display` | `'Selawik','Segoe UI',Arial,Helvetica,sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#eaf7ff` | Panel / raised surface |

**Palette:** `#4aa8e0`, `#7ec850`, `#0b4f7a`, `#eaf7ff`, `#bfe9ff`

## Typography

- **Body:** `--font` = `'Selawik','Segoe UI',Arial,Helvetica,sans-serif`
- **Display/headings:** `--font-display` = `'Selawik','Segoe UI',Arial,Helvetica,sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** coherent glass work surfaces, even in the component reference. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `environment` (entry `frutiger-aero` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Composition and reference-module geometry are refined in the style’s named block in `assets/refinements.css`; keep its task hierarchy when extending it.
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.frutiger-aero` scope.
- Verify any component visually on the Design System page: `showroom/system-frutiger-aero.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-environment` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Layered CSS gradients build the scene: a bright sky with a sun flare and soft bokeh orbs, a pale water band at the horizon and two green hills. Content sits on translucent glass panels (backdrop blur, white specular top edge, cool drop shadow); the lead panel uses a saturated blue glass gradient with white glossy type. Buttons and pressed states are gel pills with a top highlight; chart bars are rounded with a single warm peak accent.

## Interaction

Opaque reading surfaces preserve text clarity beneath translucent framing. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep readable surfaces opaque inside the glossy frame. | Use transparency over essential text without a contrast fallback. |
| Opaque reading surfaces preserve text clarity beneath translucent framing. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse gives weather the largest environmental field and groups secondary observations beside it. Archive exposes records and inspection together. The Daily retains a clear reading field within the environmental frame.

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

- [Wikipedia — Frutiger Aero (reference context)](https://en.wikipedia.org/wiki/Frutiger_Aero)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
