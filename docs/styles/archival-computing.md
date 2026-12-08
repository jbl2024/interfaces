# Archival Computing

**Classification:** Original study · Original Interfaces study

**Typography:** specimens use self-hosted Source Sans 3, data IBM Plex Mono (latin subset; see docs/fonts.md).

**Collection:** Original Studies

An original Interfaces study. Information carries its context into the interface. A fixture identifier column connects a persistent list to an adjacent reading slip.

## Context

Archival Computing keeps supplied context attached to the item being read. A persistent register and adjacent record slip make the relationship visible. The study treats metadata as part of the task rather than an optional decorative caption.

## Principles

Information carries its context into the interface. Represent only supplied metadata, never invented provenance links.

## Visual grammar

A fixture identifier column connects a persistent list to an adjacent reading slip.

## Interaction

Represent only supplied metadata, never invented provenance links. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse separates a status register from two reading columns. Archive maintains a list beside a selected record slip. The Daily separates edition information from story text.

## Limitations

Sparse metadata should remain sparse rather than being embellished into false authority.

## Do and do not

| Do | Do not |
|---|---|
| Keep the selected item and its supplied context together. | Invent provenance relations to make the archive look richer. |
| Represent only supplied metadata, never invented provenance links. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 95 |
| Ornamentation | 10 |
| Information density | 85 |
| Physical materiality | 35 |
| Visual expressiveness | 25 |
| Geometric abstraction | 70 |
| Chromatic richness | 0 |

## Palette

`#e9e2cd`, `#373d32`, `#655736`, `#faf5df`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-register` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Archival science (reference context)](https://en.wikipedia.org/wiki/Archival_science)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
