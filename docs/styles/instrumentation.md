# Instrumentation Design

**Classification:** Design tradition · Reference tradition / contemporary interpretation

**Typography:** specimens use self-hosted Barlow Condensed, data IBM Plex Mono (latin subset; see docs/fonts.md).

**Collection:** Systems of Order

A contemporary software interpretation. Group controls by operation. Engraved-style labels, framed meters and separate annunciator rows organise readings.

## Context

Operational panels separate readings, settings and annunciation. This specimen uses engraved-style headings and distinct measurement wells to make that separation visible. The same task grouping carries into document search and reading.

## Principles

Group controls by operation. Every warning includes text and every state can be reset.

## Visual grammar

Engraved-style labels, framed meters and separate annunciator rows organise readings.

## Interaction

Every warning includes text and every state can be reset. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse separates an instrument readout from a measurement and status bank. Archive places query keys beside a recessed results well. The Daily separates selection controls from its reading display.

## Limitations

Instrument density is useful only while labels remain large enough to scan.

## Do and do not

| Do | Do not |
|---|---|
| Group controls according to the operation they affect. | Create a warning lamp with no corresponding textual state. |
| Every warning includes text and every state can be reset. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 85 |
| Ornamentation | 35 |
| Information density | 65 |
| Physical materiality | 85 |
| Visual expressiveness | 40 |
| Geometric abstraction | 55 |
| Chromatic richness | 20 |

## Palette

`#393c39`, `#f2e5c4`, `#efb657`, `#454b43`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-instrument` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Control panel (engineering) (reference context)](https://en.wikipedia.org/wiki/Control_panel_(engineering))

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
