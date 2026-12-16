# Glassmorphism

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation
**Family:** Digital-native · **Collections:** Contemporary Digital
**Specimens:** `showroom/pulse-glass.html` · `showroom/daily-glass.html` · `showroom/archive-glass.html` · `showroom/system-glass.html` (all twelve component categories on one page) · `showroom/component-glass.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/glass.css`, scoped to `body.glass`; canonical composition profile `orbital` (`assets/study-profiles.js`).

## Overview

Translucent panels, blurred backgrounds and visually separated layers.

The wallpaper comes from the supplied Pulse implementation. Its ribbons and circle remain sharp in the gaps. A translucent tint and backdrop blur soften their edges behind text. Browsers without backdrop filtering use a solid surface.

## Design tokens

Single source of truth: the custom-property block `.glass` in `assets/studies.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#17566c` | Accent: selection, primary actions, emphasis |
| `--bg` | `#bbcfeb` | Page background |
| `--edge` | `#536e84` | Borders, rules, separators |
| `--fg` | `#132f43` | Primary text and foreground |
| `--focus` | `#163f5b` | Keyboard focus ring colour |
| `--font` | `'Inter', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'Inter', Arial, Helvetica, sans-serif` | Display / heading font stack |
| `--on-accent` | `#ffffff` | Text/icon colour on accent fills |
| `--surface` | `#eef5fa` | Panel / raised surface |

**Palette:** `#bbcfeb`, `#132f43`, `#17566c`, `#eef5fa`

## Typography

- **Body:** `--font` = `'Inter', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'Inter', Arial, Helvetica, sans-serif`
- Base sizes: finished specimens `16px/1.3`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

## Layout and composition

The dedicated renderer and CSS live in `src/styles/glass/`. The supplied SVG is stored in `assets/glass-wallpaper.svg`. The masthead uses 14px blur. The reading panels use 24px blur and a stronger tint. The shell is at most 1120px wide.

Pulse pairs the weather and energy readings above a service strip. The Daily places the illustrated lead beside a digest. Archive retains the result list beside an inspector. These columns stack at 820px. The twelve component examples move from three columns to two at 1000px and one at 680px.

Opaque surfaces affects only the current specimen and survives changes to the readings, filters and selections. Reset restores the default. Reduced transparency and forced colours override the setting and remove the redundant switch.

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

- Per-component styling lives in `assets/glass.css` under the `.glass` scope.
- Verify any component visually on the Design System page: `showroom/system-glass.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-orbital` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/glass.css`; application composition is in `assets/apps.js`.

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

Layers remain visible through their framing. Always provide an opaque fallback and preserve contrast without blur support.

## Visual grammar

The wallpaper is visible through the gaps. A stronger tint beneath text keeps small captions distinct from the ribbon.

## Interaction

Always provide an opaque fallback and preserve contrast without blur support. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Do and do not

| Do | Do not |
|---|---|
| Check captions against the lightest and darkest parts of the wallpaper. | Depend on blur or transparency for text contrast. |
| Always provide an opaque fallback and preserve contrast without blur support. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Application translations

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily places its filters above the illustrated edition.

The Design System page (`showroom/system-glass.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

Layering becomes ambiguous when too many translucent surfaces overlap.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-glass.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 60 |
| Ornamentation | 45 |
| Information density | 55 |
| Physical materiality | 45 |
| Visual expressiveness | 60 |
| Geometric abstraction | 60 |
| Chromatic richness | 60 |

## Sources

- [HYPE4 — Glassmorphism generator and account of the term](https://hype4.academy/tools/glassmorphism-generator)
- [Microsoft — Acrylic material, transparency and fallbacks](https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic)
- [Wikipedia — Glassmorphism (reference context)](https://en.wikipedia.org/wiki/Glassmorphism)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
