# Art Deco

**Classification:** Historical reference · 1925 · Paris exhibition
**Family:** Modernism · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-art-deco.html` · `showroom/daily-art-deco.html` · `showroom/archive-art-deco.html` · `showroom/system-art-deco.html` (all twelve component categories on one page) · `showroom/component-art-deco.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/art-deco.css`, scoped to `body.art-deco`; canonical composition profile `ceremony` (`assets/study-profiles.js`).

## Overview

Stepped geometry, symmetry, ornamental rules and architectural lettering.

A contemporary software interpretation. A measured sequence of entrances. A stepped jade surround frames ivory reading bays, copper rules and architectural lettering.

This contemporary interpretation uses a stepped crown and plinth to frame a household report. Double rules separate weather, electricity and services; geometric ornament marks transitions without adding non-functional controls.

## Design tokens

The current instrument tokens live in `assets/art-deco.css`, loaded last after the legacy defaults in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#2c5654` | Accent: selection, primary actions, emphasis |
| `--bg` | `#ded6c2` | Page background |
| `--edge` | `#ae9671` | Borders, rules, separators |
| `--fg` | `#203b3e` | Primary text and foreground |
| `--focus` | `#197b92` | Keyboard focus ring colour |
| `--font` | `'Avenir Next', 'Century Gothic', Futura, 'Trebuchet MS', Arial, sans-serif` | Body font stack |
| `--font-display` | `var(--font)` | Display / heading font stack |
| `--on-accent` | `#fff5df` | Text/icon colour on accent fills |
| `--surface` | `#fff5df` | Panel / raised surface |

**Palette:** `#ded6c2`, `#203b3e`, `#2c5654`, `#fff5df`

## Typography

- **Body:** `--font` = `'Avenir Next', 'Century Gothic', Futura, 'Trebuchet MS', Arial, sans-serif`
- **Display/headings:** `--font-display` = `var(--font)`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- The current study uses system fonts. The Pulse wordmark is original inline SVG from the supplied implementation. No font is fetched from the network at runtime.

## Layout and composition

**Supplied instrument revision (8 December 2026):** all five entries load `assets/art-deco.css` and dedicated renderers in `apps.js`. The jade surround, stepped crown and plinth, double rules, ivory face, geometric weather drawing, architectural Pulse wordmark and cut-corner service marks follow the supplied HTML. Original inline SVG and CSS textures require no asset downloads. System Avenir Next / Century Gothic / Futura / Trebuchet MS / Arial replace the former font mapping. The shell is light; weather is an inverse jade reading field. The neutral specimen navigation stays outside the instrument.

Pulse keeps the twelve canonical readings and shared actions. The weekly view is explicitly an illustrative interval sample rather than the supplied seven-day series. Exact readings and bar heights derive from the same array; reset closes the disclosure. Archive, Daily and component layouts retain native task controls. The nearest contrast is Braun: compare Pulse’s period task to see Art Deco’s balanced ruled bays against Braun’s separated display and key plate.


**Earlier collection finishing pass (superseded by the supplied revision):** stepped geometry, tall lettering, calm central axis. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `ceremony` (entry `art-deco` in `assets/study-profiles.js`).
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.art-deco .wrap{border:6px double var(--accent);margin:18px auto;max-width:min(1120px,calc(100% - 32px))}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.art-deco` scope.
- Verify any component visually on the Design System page: `showroom/system-art-deco.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-ceremony` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## States and feedback

- Base focus rule: `:focus-visible{outline:3px solid var(--focus);outline-offset:3px}` (`assets/specimen.css`).
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme with an inverse jade weather field** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- No style-specific transitions or animations. The global `@media (prefers-reduced-motion: reduce)` rule disables animation and smooth scrolling; every state change must also be observable through text or a status region, not motion alone.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

A measured sequence of entrances. Ornament marks thresholds; controls remain plainly labelled.

## Visual grammar

A stepped jade surround frames ivory reading bays, copper rules and architectural lettering.

## Interaction

Ornament marks thresholds; controls remain plainly labelled. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Use stepped rules to mark a change in hierarchy. | Use gold decoration as a substitute for readable contrast. |
| Ornament marks thresholds; controls remain plainly labelled. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse balances weather, electricity and services in three ruled bays. Archive pairs a record register with an inspection slip. The Daily places a centred lead above a three-column digest. Design System presents twelve numbered studies with a working section index.

The Design System page (`showroom/system-art-deco.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Wide tracking and formal spacing are expensive on narrow screens; allow headings to wrap.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-art-deco.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 65 |
| Information density | 35 |
| Physical materiality | 45 |
| Visual expressiveness | 65 |
| Geometric abstraction | 90 |
| Chromatic richness | 25 |

## Sources

- [V&A — Art Deco in the home](https://www.vam.ac.uk/articles/art-deco-in-the-home)
- [Metropolitan Museum of Art — Art Deco Paris](https://www.metmuseum.org/exhibitions/listings/2004/art-deco-paris)
- [Wikipedia — Art Deco (reference context)](https://en.wikipedia.org/wiki/Art_Deco)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
