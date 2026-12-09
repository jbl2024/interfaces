# Newspaper Editorial

**Classification:** Design tradition · Print tradition · digital adaptation
**Family:** Publishing · **Collections:** Foundations
**Specimens:** `showroom/pulse-editorial.html` · `showroom/daily-editorial.html` · `showroom/archive-editorial.html` · `showroom/system-editorial.html` (all twelve component categories on one page) · `showroom/component-editorial.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/studies.css` + `assets/refinements.css` + `assets/editorial.css`, scoped to `body.editorial`; canonical composition profile `base specimen layout` (`assets/study-profiles.js`).

## Overview

Columns, serif headlines, fine rules and a clear hierarchy of stories.

A way of arranging information through the language of publishing: mastheads, headlines, columns, captions, rules and a clear editorial hierarchy. Its digital interpretation balances browsing, scanning and deep reading.

## Design tokens

Current overrides live in `assets/editorial.css`, loaded after the legacy defaults in `assets/specimen.css`. Components must consume these variables, not hardcoded values.

| Token | Value | Role |
|---|---|---|
| `--accent` | `#8d3027` | Accent: selection, primary actions, emphasis |
| `--bg` | `#faf7ee` | Page background |
| `--edge` | `#c8c0b4` | Borders, rules, separators |
| `--fg` | `#23201c` | Primary text and foreground |
| `--focus` | `#286585` | Keyboard focus ring colour |
| `--font` | `Georgia, 'Times New Roman', serif` | Body font stack |
| `--font-display` | `var(--font)` | Display / heading font stack |
| `--on-accent` | `white` | Text/icon colour on accent fills |
| `--surface` | `#faf7ee` | Panel / raised surface |

**Palette:** `#faf7ee`, `#23201c`, `#8d3027`, `#c8c0b4`

## Typography

- **Body:** `--font` = `Georgia, 'Times New Roman', serif`
- **Display/headings:** `--font-display` = `var(--font)`
- Base sizes: finished specimens `16px/1.55`; individual reading surfaces retain style-specific measures (see `assets/specimen.css` / `assets/studies.css` `body` rules).
- The current study uses system serif reading faces and Arial utility labels. No font is fetched from the network at runtime.

## Layout and composition

**Supplied revision (9 December 2026):** all five entries load `assets/editorial.css` last. Dedicated renderers adapt `editorial-pulse.html`: a centred serif masthead, section index, transport lead, weather column, energy data desk, service digest, ruled controls and fine/double rules. System Georgia / Times New Roman and Arial follow the reference; the original hatched weather symbol and service drawings remain inline SVG. No external assets or runtime dependency are added. The neutral navigation stays outside the edition.

Pulse keeps the canonical twelve-reading arrays. Its weekly view is explicitly an illustrative interval sample rather than the supplied seven-day series. Bars, chart description, peak and exact readings derive from the same data; reset closes the disclosure. Archive, Daily and component layouts retain native task controls and share the same typographic hierarchy. The nearest contrast is Swiss: compare the same energy-period task to see the editorial headline/deck hierarchy against the Swiss numeric grid.


**Earlier collection finishing pass (superseded by the supplied revision):** a broadsheet with genuine lead, digest and reading columns. The canonical finishing rules live in `assets/refinements.css`, linked after the existing specimen styles. The reference app has a working twelve-section index, numbered component headings and explicit reset. Shared fixture actions remain in `assets/apps.js`; the publication shell is unaffected.

- Composition profile: `base specimen layout` — the original six styles use the base specimen layout in `assets/specimen.css`.
- Base container: `.study .wrap` — `max-width:1180px;padding:clamp(16px,3vw,40px)` (mobile `padding:16px` under 520px).
- No style-specific container override; use the base `.wrap`.
- Style-specific grids: `.editorial .pulse-layout{display:grid;grid-template-columns:1.25fr 1fr;gap:1.2rem}`; `.editorial .article-list{display:grid;grid-template-columns:1.6fr 1fr;gap:1rem}`; `.editorial .data-row{grid-template-columns:1fr auto}`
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

- Per-component styling lives in `assets/specimen.css` / `assets/studies.css` under the `.editorial` scope.
- Verify any component visually on the Design System page: `showroom/system-editorial.html`.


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

The page is an edited argument about what matters. A lead story deserves greater prominence than a routine update. Typography, grouping and placement create relationships that let readers choose their own path.

## Visual grammar

Combine expressive serif headlines with compact sans-serif labels, fine rules, off-white paper and asymmetric columns. Keep paragraphs at a readable measure. Use distinct headline, deck, byline and caption treatments.

## Interaction

Use legible links, section navigation and discreet utility controls. Keep the reading position stable when switching sections. Forms should feel like functional instruments rather than typographic ornaments.

## Do and do not

| Do | Do not |
|---|---|
| Edit the hierarchy before designing the grid. | Use tiny text to mimic a physical newspaper. |
| Use rules to separate groups instead of boxing every item. | Make every headline the same size. |
| Allow mobile reading to flow in one clear column. | Confuse a serif font with editorial composition. |

## Application translations

Pulse leads with the transport disruption beside weather, followed by an energy data desk and service digest. The Daily presents a lead story beside a secondary news column. Archive pairs an annotated bibliography with catalogue notes. Design System uses a reference edition with a numbered contents index and working studies.

The Design System page (`showroom/system-editorial.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

This is an original contemporary interpretation for a fictional collection, not a historical reconstruction or emulator; see the monograph for scope caveats.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-editorial.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Subjective editorial assessments of these software interpretations (0–100), not objective measurements of the historical movement.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 90 |
| Ornamentation | 20 |
| Information density | 90 |
| Physical materiality | 30 |
| Visual expressiveness | 60 |
| Geometric abstraction | 60 |
| Chromatic richness | 10 |

## Sources

- [Smashing Magazine — What Newspapers Can Teach Us About Web Design](https://www.smashingmagazine.com/2019/11/newspapers-teach-web-design/)
- [Wikipedia — News design](https://en.wikipedia.org/wiki/News_design)
