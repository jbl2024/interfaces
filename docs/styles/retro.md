# Giscardpunk

**Classification:** Speculative interpretation · 1970s optimism / 1980s telematics reference
**Family:** Speculative futurism · **Collections:** Futures That Never Happened, Foundations
**Specimens:** `showroom/pulse-retro.html` · `showroom/daily-retro.html` · `showroom/archive-retro.html` · `showroom/system-retro.html` (all twelve component categories on one page) · `showroom/component-retro.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/retro.css`, scoped to `body.retro`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

## Overview

French domestic telematics: numbered services, character displays and function keys.

An original Interfaces interpretation of French domestic télématique: a warm terminal housing, a character-led service screen and physical function keys. It connects 1970s technological optimism with later Minitel and videotex references, without claiming a documented historical movement.

Minitel provides a concrete reference for French domestic telematics: information services reached through a dedicated terminal, with character-based pages and labelled function keys. This study carries that service-oriented logic into the three fictional applications. Its mix of 1970s industrial optimism and later videotex references is deliberately speculative, not a reconstruction of a particular terminal or service.

## Design tokens

Single source of truth: the custom-property block `.retro` in `assets/retro.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#f4c078` | Accent: selection, primary actions, emphasis |
| `--bg` | `#d4c6a9` | Page background |
| `--edge` | `#887b60` | Borders, rules, separators |
| `--fg` | `#303229` | Primary text and foreground |
| `--focus` | `#833a1d` | Keyboard focus ring colour |
| `--font` | `'Barlow Condensed', Arial, Helvetica, sans-serif` | Body font stack |
| `--font-display` | `'VT323', ui-monospace, Menlo, Consolas, monospace` | Display / heading font stack |
| `--on-accent` | `#172019` | Text/icon colour on accent fills |
| `--surface` | `#e7dcc1` | Panel / raised surface |
| `--terminal-font` | `'Interfaces Videotex','Courier New',monospace` | Terminal / character-display font stack |

**Palette:** `#d4c6a9`, `#303229`, `#f4c078`, `#1b251e`

## Typography

- **Body:** `--font` = `'Barlow Condensed', Arial, Helvetica, sans-serif`
- **Display/headings:** `--font-display` = `'VT323', ui-monospace, Menlo, Consolas, monospace`
- **Terminal/character display:** `--terminal-font` = `'Interfaces Videotex','Courier New',monospace`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- Faces are self-hosted WOFF2 (latin subset) under `assets/fonts/`, declared in `assets/fonts/fonts.css`; licences and provenance are in each family directory and `docs/fonts.md`. No font is fetched from the network at runtime.

The terminal display uses VT323 by Peter Hull / The VT323 Project Authors, under SIL OFL 1.1. It is based on DEC VT320 glyphs, not the Minitel ROM. Font bytes are embedded in `assets/retro.css` and the graphic plate for reliable direct-file use. Original font, licence, source metadata, retrieval date and SHA-256 are in `assets/fonts/vt323/`. The housing uses restrained system sans-serif lettering. No other specimen or publication typography changes.

## Layout and composition

**Supplied Pulse revision (8 December 2026):** all five Giscardpunk entries load `assets/giscardpunk.css` last. `giscardPulse()` adapts `giscardpunk-pulse.html`: ivory housing, a dark instrument face, amber energy screen, separate seven-segment temperature display, olive service modules and a physical control deck. Inline SVG digits and the chart derive from shared state. The working knob toggles units; labelled unit keys provide direct selection. System Helvetica Neue / Arial and Courier New follow the reference; Archive uses an amber record register beside olive query/inspection modules. The Daily uses an amber bulletin beside selection and saved-story information. Design System and standalone components share numbered working register modules and a contents panel. The neutral navigation stays outside the housing. Visible controls and labels are English.

The week view keeps the canonical twelve illustrative readings rather than the supplied seven-day series. Exact values and chart bars use the same array; reset closes the disclosure. The nearest contrast is Braun: compare the period task to see the amber register and separate instrument deck against Braun’s recessed energy display. This remains a speculative software interpretation, not a reconstruction of a named historical product.


**Collection finishing pass (8 December 2026):** preserve the service screen, give the reference a contents route. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- Style-specific container rules: `.retro .wrap,.skeuo .wrap{margin:5px auto;max-width:calc(100% - 10px)}`; `.retro .wrap{max-width:980px;margin:20px auto;padding:clamp(16px,3vw,34px);border:2px solid #a6997d;border-bottom:10px solid #96876c;border-radius:22px 22px 8px 8px;background:linear-gradient(110deg,#ede2c5,#cfc1a2);box-shadow:inset 0 2px #fff5dc,0 6px 12px #3932242b}`
- Style-specific grids: `.retro .videotex-mark{display:grid;grid-template-columns:repeat(2,8px);grid-template-rows:repeat(3,10px);gap:2px;flex-shrink:0}`; `.retro .telematic-contents{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 20px;margin-bottom:24px;padding-bottom:20px;border-bottom:1px solid #66775b}`; `.retro .videotex-mark{grid-template-columns:repeat(2,6px);grid-template-rows:repeat(3,8px)}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.retro` scope.
- Verify any component visually on the Design System page: `showroom/system-retro.html`.


## States and feedback

- Style-specific focus rule: `.borland .retro-command-strip a:focus-visible{outline:2px solid #000077;outline-offset:3px;background:#ffff55}`; `.retro :focus-visible{outline:3px solid var(--focus);outline-offset:4px}`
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

The terminal is a shared information appliance. The screen should explain what service is available, how its contents are organised and how to return. Physical warmth belongs to the housing; information belongs to the character grid.

## Visual grammar

Use an ivory enclosure around a deep olive-black screen. Numbered contents, mosaic-like separators, enlarged terminal headings and inverse-video selection establish hierarchy. Keep a near-character-grid rhythm without forcing a fixed 40-column viewport that clips modern text.

## Interaction

Contents links jump to real service sections; Guide opens native instructions. Labelled keys change units, reporting period, filters and saved state, while Reset restores fixtures. Avoid fake dial-up states, service numbers, blinking cursors or nonfunctional replicas of Minitel keys.

## Do and do not

| Do | Do not |
|---|---|
| Build hierarchy from service codes, numbered contents and character-led type. | Present Giscardpunk as a historically certified movement or this font as a Minitel ROM face. |
| Keep display fields distinct from the physical-feeling function keys. | Draw fake connection progress, telephone charges or inactive function keys. |
| Use a locally bundled, licensed typeface and preserve readable fallbacks. | Force a historical screen resolution, scanlines or tiny fixed-width text. |

## Application translations

Pulse pairs an amber energy register with a separate seven-segment weather display and a working unit knob. Archive pairs an amber record directory with olive query and inspection modules. The Daily puts its bulletin on the amber display beside selection and saved-story information. Design System pairs twelve numbered working studies with a contents panel.

The Design System page (`showroom/system-retro.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

The appliance metaphor makes service boundaries and return paths explicit. A terminal face can lose readability when used too small, so the display uses generous text sizes and reflows on narrow screens. This is not a Minitel emulator or a pixel-accurate character ROM reproduction.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-retro.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 40 |
| Information density | 75 |
| Physical materiality | 90 |
| Visual expressiveness | 65 |
| Geometric abstraction | 85 |
| Chromatic richness | 25 |

## Sources

- [Wikipedia — Minitel](https://en.wikipedia.org/wiki/Minitel)
- [Wikipedia — Videotex character set](https://en.wikipedia.org/wiki/Videotex_character_set)
- [Forum des images — How to use a Minitel? (1985 documentary excerpt)](https://www.youtube.com/watch?v=7u-Q0kJqEVg)
- [Centre Pompidou — Design français 1960–1990](https://cataloguedesexpositions.centrepompidou.fr/Design_Fran%C3%A7ais_1960-1990)
- [Centre Pompidou — Unbuilt proposals from the 1970s](https://www.centrepompidou.fr/en/pompidou-plus/magazine/article/flying-saucer-giant-egg-the-centre-pompidous-you-never-got-to-see)
- [Design Museum — Dieter Rams](https://designmuseum.org/designers/dieter-rams)
- [Wikipedia — Retrofuturism (related context; not a Giscardpunk history)](https://en.wikipedia.org/wiki/Retrofuturism)
- [Peter Hull / Google Fonts — VT323 source and licence](https://github.com/google/fonts/tree/main/ofl/vt323)
