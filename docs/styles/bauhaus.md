# Bauhaus

**Classification:** Historical reference · 1919–1933 · Bauhaus school
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-bauhaus.html` · `showroom/daily-bauhaus.html` · `showroom/archive-bauhaus.html` · `showroom/system-bauhaus.html` (all twelve component categories on one page) · `showroom/component-bauhaus.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/bauhaus.css`, scoped to `body.bauhaus`; canonical composition profile `modules` (`assets/study-profiles.js`).

## Overview

Elementary geometry, functional typography and a limited primary-colour palette.

A contemporary software interpretation. Build from elementary parts. A yellow circular weather field, black energy plane and ruled service register give each task a distinct geometric role.

Elementary geometry can give unlike tasks recognisable roles. Here the circle carries one weather reading, the square holds an energy plot and the narrow strip holds status. Shape establishes ownership before colour is applied.

## Design tokens

Current overrides live in `assets/bauhaus.css`, loaded after the legacy defaults in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#b62e25` | Accent: selection, primary actions, emphasis |
| `--bg` | `#eee8d9` | Page background |
| `--edge` | `#202321` | Borders, rules, separators |
| `--fg` | `#202321` | Primary text and foreground |
| `--focus` | `#385c85` | Keyboard focus ring colour |
| `--font` | `'Century Gothic', 'Avenir Next', 'Futura', Arial, sans-serif` | Body font stack |
| `--font-display` | `var(--font)` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#eee8d9` | Panel / raised surface |

**Palette:** `#eee8d9`, `#202321`, `#b62e25`, `#eee8d9`

## Typography

- **Body:** `--font` = `'Century Gothic', 'Avenir Next', 'Futura', Arial, sans-serif`
- **Display/headings:** `--font-display` = `var(--font)`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- The current study uses system font fallbacks. The supplied original Pulse wordmark is inline SVG. No font is fetched from the network at runtime.

## Layout and composition

**Supplied revision (9 December 2026):** all five entry points load `assets/bauhaus.css` last. `bauhausPulse()` adapts `bauhaus-pulse.html`: an original lowercase SVG wordmark, a yellow circular weather field with black quarter and rain symbol, circular unit keys, a black electricity plane and a geometric service register. The circle’s readings scale to their own container. System Century Gothic / Avenir Next / Futura / Arial follow the reference. SVG symbols and CSS geometry require no downloaded assets. The neutral specimen navigation stays outside the sheet.

All four apps retain shared state, fixtures and native actions. The weekly view keeps twelve illustrative intervals rather than the supplied seven-day series. Chart bars, peak and exact readings derive from the same array; reset closes the disclosure. Archive uses query/inspection beside a dark register. The Daily pairs a yellow edition disc with a dark lead and ruled digest. Design System and standalone components share numbered working modules. The nearest contrast is Swiss: compare the same period task to see Bauhaus’s circle and inverse energy plane against Swiss’s numeric grid on one paper surface.


**Earlier collection finishing pass (superseded by the supplied revision):** circle, plane and linear counterpoint across tasks. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `modules` (entry `bauhaus` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.bauhaus` scope.
- Verify any component visually on the Design System page: `showroom/system-bauhaus.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-modules` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Build from elementary parts. Geometry separates tasks; it must not replace labels.

## Visual grammar

A yellow circular weather field, black energy plane and ruled service register give each task a distinct geometric role.

## Interaction

Geometry separates tasks; it must not replace labels. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Assign a distinct geometric role to each task. | Turn every element into a decorative primary-colour shape. |
| Geometry separates tasks; it must not replace labels. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse pairs a circular weather reading with a dark energy panel and a geometric service register. Archive separates query controls and blue inspection from a dark record register. The Daily pairs an edition disc with a lead reading panel and ruled digest. Design System uses a numbered index and working control studies.

The Design System page (`showroom/system-bauhaus.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Large geometric fields consume space quickly; preserve text measure when they collapse.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-bauhaus.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 10 |
| Information density | 65 |
| Physical materiality | 5 |
| Visual expressiveness | 50 |
| Geometric abstraction | 90 |
| Chromatic richness | 40 |

## Sources

- [Bauhaus-Archiv — school history](https://www.bauhaus.de/en/discover/article/bauhaus-knowledge-in-a-nutshell/)
- [Metropolitan Museum of Art — The Bauhaus, 1919–1933](https://www.metmuseum.org/essays/the-bauhaus-1919-1933)
- [Wikipedia — Bauhaus (reference context)](https://en.wikipedia.org/wiki/Bauhaus)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
