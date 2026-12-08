# HyperCard

**Classification:** Interface paradigm · Reference tradition / contemporary interpretation

**Typography:** specimens use self-hosted IBM Plex Sans, data Space Mono (latin subset; see docs/fonts.md).

**Collection:** Forgotten Computers

A contemporary software interpretation. Browse a stack of related cards. A monochrome stack gives contents and the selected record separate card surfaces.

## Context

A stack links a collection index to a selected card. Here opening a record reveals explicit previous and next commands within the filtered results. The card metaphor changes browsing structure without introducing invisible hotspots.

## Principles

Browse a stack of related cards. Use linked headings and explicit return actions instead of hidden hotspots.

## Visual grammar

A monochrome stack gives contents and the selected record separate card surfaces.

## Interaction

Use linked headings and explicit return actions instead of hidden hotspots. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse is a stack of labelled information cards. Archive places the selected record next to its index and offers previous/next card commands within filtered results. The Daily becomes a stack of readable story cards.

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

`#cccccc`, `#181818`, `#303030`, `#ffffff`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-stack` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — HyperCard (reference context)](https://en.wikipedia.org/wiki/HyperCard)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
