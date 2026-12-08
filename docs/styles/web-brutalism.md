# Web Brutalism

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-web-brutalism.html` · `showroom/daily-web-brutalism.html` · `showroom/archive-web-brutalism.html` · `showroom/system-web-brutalism.html` (all twelve component categories on one page) · `showroom/component-web-brutalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.web-brutalism`; canonical composition profile `hypertext` (`assets/study-profiles.js`).

## Overview

Exposed document structure, raw web conventions and minimal cosmetic styling.

A contemporary software interpretation. The document exposes its structure. Raw rules, visible links and plain forms expose a deliberately direct page.

A document can expose its structure through visible links, ordinary forms and abrupt hierarchy. This interpretation keeps the browser's familiar affordances close to the surface. It differs from colourful Neo-Brutalism and from the massing of architectural references.

## Design tokens

Single source of truth: the custom-property block `.web-brutalism` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#0000aa` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ffffff` | Page background |
| `--edge` | `#151515` | Borders, rules, separators |
| `--fg` | `#151515` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `var(--font)` | Body font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#ffffff` | Panel / raised surface |

**Palette:** `#ffffff`, `#151515`, `#0000aa`, `#ffffff`

## Typography

- **Body:** `--font` = `var(--font)`
- **Display/headings:** `--font-display` = `None`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** plain hypertext, unmediated tools, forceful text hierarchy. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `hypertext` (entry `web-brutalism` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `/* Contemporary digital systems, deliberately lower in the catalogue. */
.web-brutalism .wrap{max-width:none;padding:12px}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.web-brutalism` scope.
- Verify any component visually on the Design System page: `showroom/system-web-brutalism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-hypertext` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

The document exposes its structure. Raw presentation is not permission for broken navigation or inaccessible controls.

## Visual grammar

Raw rules, visible links and plain forms expose a deliberately direct page.

## Interaction

Raw presentation is not permission for broken navigation or inaccessible controls. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Leave links and document structure plainly visible. | Use raw presentation as an excuse for broken navigation. |
| Raw presentation is not permission for broken navigation or inaccessible controls. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse uses a linked contents list and ordinary document sections. Archive links query, collection and record without extra chrome. The Daily links story headings from a contents margin.

The Design System page (`showroom/system-web-brutalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Directness can become hostility when hierarchy or feedback is withheld.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-web-brutalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 40 |
| Ornamentation | 0 |
| Information density | 65 |
| Physical materiality | 0 |
| Visual expressiveness | 20 |
| Geometric abstraction | 20 |
| Chromatic richness | 10 |

## Sources

- [Nielsen Norman Group — Brutalism and Antidesign](https://www.nngroup.com/articles/brutalism-antidesign/)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
