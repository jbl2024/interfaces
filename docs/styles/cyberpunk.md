# Cyberpunk

**Classification:** Speculative interpretation · Fictional and speculative reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened
**Specimens:** `showroom/pulse-cyberpunk.html` · `showroom/daily-cyberpunk.html` · `showroom/archive-cyberpunk.html` · `showroom/system-cyberpunk.html` (all twelve component categories on one page) · `showroom/component-cyberpunk.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.cyberpunk`; canonical composition profile `dispatch` (`assets/study-profiles.js`).

## Overview

Dense technical information, sharp contrasts and strongly marked alert states.

A travel warning competes with a dense field of readings. The question for this fictional console is which signal can cut through the noise.

A fragmented information field needs one channel that clearly matters most. This interpretation gives system conditions a strong opening position and uses compact measurement fragments around it. Contrast identifies boundaries rather than pretending that every line is urgent.

## Design tokens

Single source of truth: the custom-property block `.cyberpunk` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#e6f071` | Accent: selection, primary actions, emphasis |
| `--bg` | `#171d24` | Page background |
| `--edge` | `#5c7e72` | Borders, rules, separators |
| `--fg` | `#e3f0d7` | Primary text and foreground |
| `--focus` | `#e5c779` | Keyboard focus ring colour |
| `--font` | `'Rajdhani', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Oxanium', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--font-mono` | `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace` | Monospace stack |
| `--on-accent` | `#111820` | Text/icon colour on accent fills |
| `--surface` | `#222b31` | Panel / raised surface |

**Palette:** `#171d24`, `#e3f0d7`, `#e6f071`, `#222b31`

## Typography

- **Body:** `--font` = `'Rajdhani', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Oxanium', Arial, Helvetica, sans-serif`
- **Monospace:** `'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** active dispatch panes, acid wayfinding, no invented telemetry. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `dispatch` (entry `cyberpunk` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.cyberpunk` scope.
- Verify any component visually on the Design System page: `showroom/system-cyberpunk.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-dispatch` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single dark colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

The urgent channel cuts through noise. Density must not conceal labels, focus or the source of a warning.

## Visual grammar

Asymmetric dark panes, acid rules and compact data fragments privilege the active task.

## Interaction

Density must not conceal labels, focus or the source of a warning. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Establish one clear lead channel within the dense field. | Make every item blink or look like an emergency. |
| Density must not conceal labels, focus or the source of a warning. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse leads with system conditions rather than the largest number. Archive places the inspection brief beside the query and list. The Daily favours a lead story with secondary dispatches.

The Design System page (`showroom/system-cyberpunk.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

High visual pressure can fatigue reading unless secondary information stays subordinate.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-cyberpunk.html`) render and reset without errors.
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

- [The Encyclopedia of Science Fiction — William Gibson](https://sf-encyclopedia.com/entry/gibson_william)
- [Penguin Random House — William Gibson, Neuromancer](https://www.penguinrandomhouse.com/books/538861/neuromancer-by-william-gibson/)
- [Wikipedia — Cyberpunk (reference context)](https://en.wikipedia.org/wiki/Cyberpunk)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
