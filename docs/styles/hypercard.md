# HyperCard

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation

**Typography:** specimens use self-hosted IBM Plex Sans, data Space Mono (latin subset; see docs/fonts.md).

**Collection:** Forgotten Computers

A contemporary software interpretation. A monochrome stack window shows one card at a time, with a labelled card count, a working index and explicit previous/next commands.

## Context

Each application is a stack: one card visible at a time, a card index (01, 02, 03…) with a pressed state, a "Card n of m" status line, and previous/next card buttons that wrap around. Filters and search re-order the stack; reset returns to the first card. The card metaphor changes browsing structure without introducing invisible hotspots.

## Principles

Browse a stack of related cards. Use linked headings and explicit return actions instead of hidden hotspots.

## Visual grammar

A white stack window with a 2px black frame and hard offset shadow sits on a near-white desktop. Inside, the card count and index use the monospaced data face; the visible card is separated from the index by a dotted rule; commands are rounded rectangles with a 2px shadow that collapses when pressed.

## Interaction

Use linked headings and explicit return actions instead of hidden hotspots. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse is a three-card stack (Weather, Systems, Energy). Archive is a stack of record cards driven by search, category and sort. The Daily is an edition stack of four full story cards with save actions.

## Limitations

Card boundaries should not split a continuous text merely to imitate a physical stack.

## Do and do not

| Do | Do not |
|---|---|
| Keep the card index and return actions discoverable. | Hide navigation in unlabelled regions of a card. |
| Use linked headings and explicit return actions instead of hidden hotspots. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 25 |
| Information density | 60 |
| Physical materiality | 45 |
| Visual expressiveness | 40 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Palette

`#fafafa`, `#181818`, `#777777`, `#ffffff`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-cards` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — HyperCard (reference context)](https://en.wikipedia.org/wiki/HyperCard)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
