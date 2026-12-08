# Material Design

**Classification:** Contemporary aesthetic · Reference tradition / contemporary interpretation

**Typography:** specimens use self-hosted Roboto (latin subset; see docs/fonts.md).

**Collection:** Contemporary Digital

A contemporary software interpretation. Surfaces express task ownership. A navigation rail and raised content sheets distinguish controls, results and inspection.

## Context

Surfaces can express ownership: navigation, results and inspection belong to different task areas. This interpretation explores that layered organisation using restrained elevation. It does not claim to implement the entire Material Design system.

## Principles

Surfaces express task ownership. This is an interpretation, not a complete implementation of Google's system.

## Visual grammar

A navigation rail and raised content sheets distinguish controls, results and inspection.

## Interaction

This is an interpretation, not a complete implementation of Google's system. Native controls, visible keyboard focus and explicit selected states preserve the shared tasks.

## Translation

Pulse separates navigation, readings and status across layered work surfaces. Archive gives query, results and inspection distinct panes. The Daily puts controls beside its reading sheet.

## Limitations

Too many raised surfaces flatten the intended hierarchy into a uniform grid.

## Do and do not

| Do | Do not |
|---|---|
| Use elevation only where it explains ownership or separation. | Apply a floating card and shadow to every piece of text. |
| This is an interpretation, not a complete implementation of Google's system. | Override native reading or focus behaviour for a decorative effect. |
| Keep supplied fixtures and the complete task contract. | Present this software translation as a historical reconstruction or an emulation. |

## Visual DNA

Subjective editorial assessment of these software implementations, not objective measurements or historical claims. Scale: 0–100.

| Dimension | Assessment |
|---|---|
| Structural rigidity | 80 |
| Ornamentation | 25 |
| Information density | 60 |
| Physical materiality | 30 |
| Visual expressiveness | 45 |
| Geometric abstraction | 70 |
| Chromatic richness | 30 |

## Palette

`#faf8ff`, `#1c1b22`, `#4c5daa`, `#e1e3f8`

## Component guidance

Use the same native control contracts as the other specimens: labelled inputs, explicit pressed states, a real dialog, observable progress, sortable rows and resettable notices. The composition class `composition-sheets` describes a layout vocabulary, not a required DOM template. Canonical styling is in `assets/studies.css`; application composition is in `assets/apps.js`.

## Sources

- [Wikipedia — Material Design (reference context)](https://en.wikipedia.org/wiki/Material_Design)

All graphics are original SVG and CSS. References supply context; no historical screen assets, copyrighted screenshots or external fonts are required.
