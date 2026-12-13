# Japanese Functional Minimalism

**Classification:** Design tradition · Reference tradition / contemporary interpretation
**Family:** Physical & industrial · **Collections:** Systems of Order
**Specimens:** `showroom/pulse-japanese-minimalism.html` · `showroom/daily-japanese-minimalism.html` · `showroom/archive-japanese-minimalism.html` · `showroom/system-japanese-minimalism.html` (all twelve component categories on one page) · `showroom/component-japanese-minimalism.html?component=<category>`
**Styles:** `assets/specimen.css` + `assets/japanese-minimalism.css`, scoped to `body.japanese-minimalism`; canonical composition profile `quiet` (`assets/study-profiles.js`).

## Overview

Quiet typography, purposeful space and the understated precision of everyday Japanese objects..

On a household thermometer, the small degree sign belongs to the figure beside it. Move it a few centimetres away and a reading becomes a puzzle. The space between the two carries information.

This study draws on Japanese household objects, packaging, product catalogues and instruction sheets. Its references include MUJI, the graphic design of Kenya Hara and the industrial design of Naoto Fukasawa.

## Design tokens

The supplied `pulse-japanese-minimalism.html` provides the palette, four-square mark, line drawing of rain and Pulse layout. In `assets/japanese-minimalism.css`, paper (#f8f7f3) and ink (#252722) frame fine stone rules (#d0d1c9). Moss (#596d5c) marks normal service and peak consumption. Vermilion (#a2372a) marks section numbers, focus and a delay identified by a diamond and text.

## Typography

The Latin glyphs of M PLUS 1p carry the entire interface, including units, headings and controls. The local Latin subset includes weights 400, 500 and 700. See [font provenance](../../assets/fonts/mplus1p/README.md).

## Layout and composition

The content area spans up to 1056px including gutters. A 720px breakpoint stacks the main readings and turns byline columns into compact rows. Spacing separates tasks while keeping each reading close to its controls. Pulse uses the shared twelve energy samples in both periods. Weekly samples have ordinal labels because the fixture provides no daily totals.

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

- Per-component styling lives in `assets/specimen.css` / `assets/japanese-minimalism.css` under the `.japanese-minimalism` scope.
- Verify any component visually on the Design System page: `showroom/system-japanese-minimalism.html`.

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-quiet` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/japanese-minimalism.css`; application composition is in `assets/apps.js`.

## States and feedback

- Focus outlines use vermilion with an offset from the control.
- Required states: hover, keyboard focus, active/selected, disabled (not focusable, visibly muted) and error (textual message, never colour alone).
- Selection/active markers must remain visible without hover and be announced by accessible names or status text.

## Colour variants (dark/light)

This style defines a **single light colour scheme** (tokens above). No `prefers-color-scheme` switching is implemented in the specimens; do not add a dark/light variant without an explicit project decision. The publication shell around specimens stays monochrome and is not themed per style.

## Motion

- Colour and border changes take 120ms when the visitor allows motion.

## Accessibility

- All controls are native elements, keyboard-operable, with visible focus (`--focus` ring).
- Every input has a visible label; dynamic changes use a `role="status"` region.
- Do not claim WCAG conformance: contrast, focus and keyboard behaviour are test requirements, not audited guarantees.
- Respect reduced motion (see above) and keep touch targets at least 44px where the layout allows.

## Principles

An everyday object should be pleasant to use without constantly drawing attention to itself.

## Visual grammar

A fine rule separates readings. A shared baseline brings a label and its value together. Small section numbers help the eye find the same information on a second visit.

## Interaction

Keep a control beside the reading it changes. Give it a visible boundary, a precise label and an unmistakable selected state.

## Do and do not

| Do | Do not |
|---|---|
| Use space to establish meaningful relationships. | Introduce empty space purely to suggest luxury. |
| Establish identity through Japanese typography. | Add decorative kanji to manufacture cultural authenticity. |
| Use a measured, consistent underlying grid. | Confuse asymmetry with arbitrary positioning. |
| Keep functional labels visible and precise. | Hide essential controls in pursuit of visual purity. |
| Use fine rules, alignment and proximity. | Enclose every piece of information in a card. |
| Reserve colour for meaningful emphasis. | Apply beige indiscriminately to every surface. |
| Preserve sufficient contrast and visible focus. | Sacrifice accessibility for delicacy. |
| Draw inspiration from ordinary functional objects. | Reduce Japanese design to bamboo, cherry blossoms or Zen stereotypes. |
| Adapt information density to the task. | Force every application into a narrow reading column. |
| Preserve the character of Japanese Latin typography. | Replace it with a generic Western minimalist typeface. |

## Application translations

Pulse leads with weather and groups energy and service readings in a disclosure. Archive pairs results with record details. The Daily aligns bylines beside headlines. Design System pairs numbered labels with working controls.

The Design System page (`showroom/system-japanese-minimalism.html`) renders all twelve component categories together in this style; use it as the component-level reference.

## Limitations

A layout designed for a quick daily check can become frustrating during a long search. Small labels, faint dividers and widely separated controls all make the reader work harder.

## Implementation acceptance

- All four application pages (`pulse-`, `daily-`, `archive-`, `system-japanese-minimalism.html`) render and reset without errors.
- Every control is keyboard-operable with a visible focus ring (`--focus`).
- State changes are announced through text or a status region, never colour alone.
- The twelve component categories on the Design System page match the tokens above.
- Layout holds at 390px, 768px and 1440px without horizontal overflow.

## Visual DNA

Editorial assessment of the four revised specimens, 13 December 2026 (0–100).

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 5 |
| Information density | 45 |
| Physical materiality | 20 |
| Visual expressiveness | 30 |
| Geometric abstraction | 65 |
| Chromatic richness | 20 |

## Sources

- [MUJI — About MUJI](https://www.muji.eu/pages/about-muji.html)
- [MUJI — The Art of Simple Design](https://uk.muji.eu/pages/muji-stories/the-art-of-simple-design.html)
- [Kenya Hara — Hara Design Institute](https://hara.ndc.co.jp/en/about/)
- [Naoto Fukasawa — Official website](https://naotofukasawa.com/)
- [Japan House Los Angeles — A Perspective on the Japanese Concept of Ma](https://www.japanhousela.com/articles/a-perspective-on-the-japanese-concept-of-ma/)
- [Maxwell Bo — Subordinate Latin: The Latin inside Japanese fonts](https://maxbo.me/subordinate-latin)
- [Google Fonts — Japanese typography](https://googlefonts.github.io/japanese/)
- [M PLUS 1p — Google Fonts](https://fonts.google.com/specimen/M+PLUS+1p)
- [M PLUS Fonts — Official project](https://mplusfonts.github.io/)
- [Zen Kaku Gothic New](https://fonts.google.com/specimen/Zen+Kaku+Gothic+New)
- [BIZ UDPGothic](https://fonts.google.com/specimen/BIZ+UDPGothic)
- [Authentic Sans](https://authentic.website/)
