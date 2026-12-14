# Corporate Memphis

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-corporate-memphis.html` · `showroom/daily-corporate-memphis.html` · `showroom/archive-corporate-memphis.html` · `showroom/system-corporate-memphis.html` (all twelve component categories on one page) · `showroom/component-corporate-memphis.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css`, scoped to `body.corporate-memphis`; canonical composition profile `planes` (`assets/study-profiles.js`).

## Overview

Simplified geometric illustrations, bright accents and approachable graphic forms.

A contemporary software interpretation. Illustration gives way to useful content. Original abstract figures sit outside generous flat panels with rounded geometry.

Friendly abstract figures can introduce a human register around an otherwise functional workspace. The original figures here stay outside the readings and controls. They do not stand in for users, statistics or application actions.

## Design tokens

Single source of truth: the custom-property block `.corporate-memphis` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#6f3a73` | Accent: selection, primary actions, emphasis |
| `--bg` | `#f0e5c6` | Page background |
| `--edge` | `#bba987` | Borders, rules, separators |
| `--fg` | `#303544` | Primary text and foreground |
| `--focus` | `#902f20` | Keyboard focus ring colour |
| `--font` | `'DM Sans', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Plus Jakarta Sans', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#fff7e2` | Panel / raised surface |

**Palette:** `#f0e5c6`, `#303544`, `#6f3a73`, `#fff7e2`

## Typography

- **Body:** `--font` = `'DM Sans', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Plus Jakarta Sans', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

**Collection finishing pass (8 December 2026):** original story figures and broad, uneven flat planes. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `planes` (entry `corporate-memphis` in `assets/study-profiles.js`).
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.corporate-memphis` scope.
- Verify any component visually on the Design System page: `showroom/system-corporate-memphis.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-objects` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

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

Illustration gives way to useful content. Illustration never pretends to be a data display or interactive control.

## Visual grammar

Original abstract figures sit outside generous flat panels with rounded geometry.

## Interaction

Illustration never pretends to be a data display or interactive control. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Keep illustration separate from data and interaction targets. | Make a decorative figure resemble a meaningful status display. |
| Illustration never pretends to be a data display or interactive control. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse treats its three functional groups as distinct objects. Archive keeps document objects beside an inspection area. The Daily presents stories as individually selectable reading objects.

The Design System page (`showroom/system-corporate-memphis.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Illustration can dominate a small workspace unless its role remains secondary.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-corporate-memphis.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 55 |
| Ornamentation | 75 |
| Information density | 60 |
| Physical materiality | 30 |
| Visual expressiveness | 80 |
| Geometric abstraction | 60 |
| Chromatic richness | 85 |

## Sources

- [WIRED — Why does every advert look the same? Blame Corporate Memphis](https://www.wired.com/story/corporate-memphis-design-tech/)
- [BUCK — Facebook Alegria, project account](https://buck.co/work/facebook-alegria)
- [Wikipedia — Corporate Memphis (reference context)](https://en.wikipedia.org/wiki/Corporate_Memphis)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
