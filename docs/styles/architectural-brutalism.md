# Architectural Brutalism

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-architectural-brutalism.html` · `showroom/daily-architectural-brutalism.html` · `showroom/archive-architectural-brutalism.html` · `showroom/system-architectural-brutalism.html` (all twelve component categories on one page) · `showroom/component-architectural-brutalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.architectural-brutalism`; canonical composition profile `mass` (`assets/study-profiles.js`).

## Overview

Heavy geometric forms, repetitive structures and raw, restrained surfaces.

A contemporary software interpretation. Weight comes from structure. Deep monochrome divisions and repeated vertical bays establish a monumental hierarchy.

Monumental structure offers a different model from colourful Neo-Brutalism. Repeated bays and deep monochrome divisions give information a sense of mass. The interpretation translates scale and repetition rather than painting a concrete texture onto ordinary cards.

## Design tokens

Single source of truth: the custom-property block `.architectural-brutalism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#343c35` | Accent: selection, primary actions, emphasis |
| `--bg` | `#d0cdc3` | Page background |
| `--edge` | `#5d655e` | Borders, rules, separators |
| `--fg` | `#202421` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Archivo', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#dedbd1` | Panel / raised surface |

**Palette:** `#d0cdc3`, `#202421`, `#343c35`, `#dedbd1`

## Typography

- **Body:** `--font` = `'Barlow Condensed', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Archivo', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** inhabited bays, deep reveals, monumental type. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `mass` (entry `architectural-brutalism` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.architectural-brutalism .study-heading h1{font-weight:900;max-width:10ch}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.architectural-brutalism` scope.
- Verify any component visually on the Design System page: `showroom/system-architectural-brutalism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-mass` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Weight comes from structure. Use contrast and scale instead of distressed concrete textures.

## Visual grammar

Deep monochrome divisions and repeated vertical bays establish a monumental hierarchy.

## Interaction

Use contrast and scale instead of distressed concrete textures. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Build hierarchy from repeated bays and structural weight. | Confuse architectural mass with colourful offset-shadow cards. |
| Use contrast and scale instead of distressed concrete textures. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse establishes three heavily divided information bays. Archive uses a substantial register and an inspection block. The Daily repeats structural divisions instead of coloured card decoration.

The Design System page (`showroom/system-architectural-brutalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Heavy rules can crowd controls and need to become simpler when the layout stacks.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-architectural-brutalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 98 |
| Ornamentation | 5 |
| Information density | 80 |
| Physical materiality | 65 |
| Visual expressiveness | 60 |
| Geometric abstraction | 80 |
| Chromatic richness | 0 |

## Sources

- [Barbican Centre — Renewal consultation, foyer materials and construction](https://www.barbican.org.uk/exhibition-guides/barbican-renewal-jan-feb-2025-public-consultation)
- [Wikipedia — Brutalist architecture (reference context)](https://en.wikipedia.org/wiki/Brutalist_architecture)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
