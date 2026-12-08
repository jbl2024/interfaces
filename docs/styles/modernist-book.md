# Modernist Book Design

**Classification:** Design tradition · Reference tradition / contemporary interpretation

**Typography:** specimens use self-hosted IBM Plex Sans, display Literata (latin subset; see docs/fonts.md).

**Collection:** The Printed Interface

A contemporary software interpretation. A sequence of well-measured pages. A quiet running head, chapter-like divisions and consistent text measure organise reading.

## Context

Book design establishes a repeatable relationship between running information, chapter openings and continuous text. This interpretation uses that sequence without fixed page sizes. Navigation remains linked and long passages remain freely scrollable.

## Principles

A sequence of well-measured pages. Reflow the page; do not simulate pagination that hides content.

## Visual grammar

A quiet running head, chapter-like divisions and consistent text measure organise reading.

## Interaction

Reflow the page; do not simulate pagination that hides content. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse is a sequence of chapter-like sections. Archive becomes a linked reference page. The Daily uses a book-like reading measure without simulated pagination.

## Limitations

A measured page must still adapt to larger text and narrow screens.

## Do and do not

| Do | Do not |
|---|---|
| Keep a consistent reading measure and chapter hierarchy. | Force continuous text into fake pages or page-turn effects. |
| Reflow the page; do not simulate pagination that hides content. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 15 |
| Information density | 55 |
| Physical materiality | 40 |
| Visual expressiveness | 30 |
| Geometric abstraction | 40 |
| Chromatic richness | 5 |

## Palette

`#f4f1e6`, `#272722`, `#7b3424`, `#f4f1e6`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-book` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Book design (reference context)](https://en.wikipedia.org/wiki/Book_design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
