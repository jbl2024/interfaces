# Skeuomorphism

**Classification:** Interface paradigm · Graphical interfaces · 2000s–2010s revival

**Typography:** specimens use self-hosted IBM Plex Sans, display Lora (latin subset; see docs/fonts.md).

A design approach that carries familiar characteristics of physical objects into digital interfaces. A notebook, instrument, shelf or switch can suggest both a use and an expected behaviour.

## Principles

Material cues should communicate how an object behaves. A switch indicates a binary state; a recessed well suggests a region containing information. The metaphor is a bridge, not an obligation to reproduce every physical limitation.

## Visual grammar

Build recognisable objects rather than a uniform beige skin: wood enclosures, glazed brass-rimmed meters, metal key banks and cream index cards. Keep highlights above and to the left, shadows below, and texture away from reading surfaces.

## Interaction

Raised keys depress when pressed; selected keys stay recessed. A native checkbox becomes a sliding switch with an explicit text status. The temperature dial is a read-only Celsius instrument; labelled unit buttons change its numerical readout, not the sampled temperature.

## Translation

Pulse pairs a glazed Celsius meter with a recessed energy display in a wooden case. Archive places searchable index cards in a metal drawer beside a ruled record slip. The Daily uses a bound paper folio and bookmark-like save buttons, without page-turn effects.

## Do and do not

| Do | Do not |
|---|---|
| Make depth correspond to affordance. | Imitate leather stitching without a conceptual purpose. |
| Provide real text labels and native controls. | Require dragging as the only way to operate a dial. |
| Keep materials and lighting coherent. | Make digital reading obey arbitrary physical constraints. |

## Palette
`#754a30`, `#302a22`, `#75412d`, `#f7efdc`

## Sources
- [Apple — iOS 7 announcement (2013)](https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/)
- [Apple — iOS 7 UI Transition Guide](https://developer.apple.com/library/archive/documentation/UserExperience/Conceptual/TransitionGuide/)
- [LogRocket — Skeuomorphism in UX design: examples and practices](https://blog.logrocket.com/ux-design/skeuomorphism-ux-design-examples/)
- [Aesthetics Wiki — Skeuomorphism (community visual overview)](https://aesthetics.fandom.com/wiki/Skeuomorphism)
- [Wikipedia — Skeuomorph](https://en.wikipedia.org/wiki/Skeuomorph)

## Implementation acceptance

- Pulse uses a fixed Celsius scale from −10 to 30. Its needle indicates the fixture's 12°C; switching units changes the readout to 54°F without moving the needle. The meter is a display, not a draggable control.
- Upper-left highlights and lower contact shadows distinguish wood cases, metal trays, paper and glazed displays. Selected keys remain depressed; hover and keyboard focus remain distinct.
- Archive's category and sort controls operate the same six fixtures. Record cards sit inside a drawer; selection reveals a separate paper slip. There are no decorative drawer handles presented as controls.
- The Daily's folio reflows to a single reading column on narrow screens. Bookmark buttons retain explicit save labels and pressed state. No page-flip animation or simulated pagination.
- Component examples retain native inputs, labels, dialogs and progress semantics. The sliding checkbox has an observable text status and works with Space.
- Materials and illustrations are original CSS and SVG, with no external image, font or runtime dependencies. The cited examples inform the material approach; their screenshots are not redistributed.

## Visual DNA

Subjective editorial assessments (0–100), not objective measurements.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 75 |
| Ornamentation | 70 |
| Information density | 60 |
| Physical materiality | 95 |
| Visual expressiveness | 60 |
| Geometric abstraction | 65 |
| Chromatic richness | 30 |
