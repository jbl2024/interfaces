# AGENTS.md — Interfaces

## Read before modifying

- `docs/goals.md`: product goals, scope and release status.
- `docs/design.md`: visual identity, style authenticity, page and interaction rules.
- `docs/architecture.md`: static architecture, domain contracts and messaging.
- `docs/editorial.md`: content model, sourcing and anti-slop rules.
- `docs/contributing.md`: adding a style, specimen or article.
- `docs/testing.md`: acceptance and regression checks.
- `docs/styles/<id>.md`: the design language relevant to your task.

## Non-negotiable constraints

1. Static HTML, native CSS and ordinary JavaScript. No build step, framework, backend, package manager or external runtime dependency without an explicit decision from the project owner.
2. All editorial pages must remain readable without JS. Interactive application specimens may require JS. All paths must work relative to the project root and from a subdirectory on static hosting. Do not fetch local JSON at runtime; support direct file opening.
3. English throughout. Use specific, economical editorial language. Do not invent historical facts, designers, references, statistics or claims of authenticity. Distinguish documented history from our interpretation.
4. The editorial publication is monochrome, paper-like and typographically driven. Exhibits are allowed to be radically different; their styles must not leak into the publication.
5. Share domain fixtures and action contracts, not a mandatory presentation structure. A style is more than colours, fonts and border radius. Preserve equivalent tasks and data across all interpretations.
6. No inert controls, fake search, dummy charts, unexplained icons or pretend live data. All fictional data must be labelled. Make all state changes observable and resettable.
7. Use semantic native elements, visible focus, explicit labels, meaningful status and keyboard access. Respect reduced motion. Do not claim accessibility compliance without an audit.
8. No tracking, login, telemetry or network APIs. No unsolicited dependencies. Prefer original graphics and licensed assets with recorded provenance.
9. Keep changes scoped. Do not rewrite unrelated pages or introduce speculative abstractions. Update documentation and metadata when behaviour changes.
10. Run browser checks, test narrow and wide layouts, verify links and report unresolved issues. Visual quality is a separate acceptance criterion from passing tests.

## Avoid generic AI design

No default gradients, glass, pastel-purple palettes, gratuitous shadows, rounded-card grids, excessive hero marketing copy, decorative badges or generic iconography. Exceptions must be justified by the specific visual language (e.g. tactile depth in skeuomorphism). Never turn every application into the same dashboard.

## Mandatory UX and design rules (from docs/interfaces-review.md §12)

- Preserve the publication's neutral editorial shell; isolate specimen visual languages.
- Treat the visitor's context as Style × Object × Mode. Changing one coordinate must preserve the others where applicable.
- Never reduce an independent visual language to a colour/font reskin of a shared card layout. Document the distinguishing composition and interaction model.
- Preserve the shared fictional dataset and semantic task contract; do not introduce fabricated live data or unsupported functions.
- Every visible control must work, have a meaningful label and keyboard access. Decorative graphics must not imply actions.
- Use actual specimen previews for discovery, lazy-load live frames, and provide useful static fallback content.
- Do not load dozens of live specimens or all fonts at once. Self-host appropriately licensed assets; document provenance.
- Do not invent historical sources, relationships, typeface fidelity, or Visual DNA precision. Unknown is not zero.
- Keep canonical implementations separate from experiments. Changes must be resettable and shareable when relevant.
- Every new style must include its nearest contrast pair and a scenario demonstrating meaningful difference.
- Do not claim browser, accessibility, performance or interaction validation unless executed and recorded.
- Run semantic, responsive, keyboard and screenshot checks against all affected application/style combinations.
- Reject generic AI UI defaults unless justified by the specific style. Prefer editorial structure and actual task hierarchy over decorative marketing patterns.

## Git commits

- Use Conventional Commits messages, such as `feat: add a specimen` or `fix: correct catalogue filtering`.
- Do not add `Co-authored-by` trailers or other co-author attribution to commits.

## Definition of done

Correct content, meaningful stylistic decisions, functional controls, equivalent application capabilities, responsive layout, keyboard access, local operation, documented limitations and passing smoke checks. Do not mark unimplemented work as complete.

## Publication architecture and navigation

- Preserve existing public routes and canonical style/app IDs (`system` stays the Design System ID in URLs).
- Use `assets/catalog.js` for all metadata and counts and `assets/routes.js` (`window.InterfacesRoutes`) for link construction, availability checks and validated return contexts (`?return=` accepts only `showroom.html`/`styles.html` with recognised query keys).
- Changing a specimen's style preserves its application; changing application preserves its style. Discrete navigation (app, style, filters, view, sort, pane) uses `history.pushState`; search text uses `replaceState`; `popstate` re-applies URL state without writing new entries. Keep validated browsing context across navigation.
- Keep publication and specimen CSS isolated. Standalone specimens render the neutral `spec-nav` shell (fixed paper/ink palette, inserted outside `#app`); `?embed=1` hides it inside comparison panes and preview captures. Do not theme `.spec-nav` per style.
- Page layout modes: `browse` (max 1600px), `reading` (max 1240px, 70ch measure), `workspace` (full width, Compare). Publication shell classes live on `<body>`; do not restyle specimen interiors.
- Monographs are visual-first: metadata block, four specimen plates and the live preview precede the article; the article uses a contents rail plus 70ch column.
- Use real screenshots from the canonical capture (`tools/capture_previews.py`, `?embed=1`, default fixture state) shared by showroom, monographs and homepage. Pulse uses a 1280x800 base viewport and captures the full document at natural height, downscaled to 800px wide; this preserves complete compositions without unused tall backgrounds. Other apps use 1280x2000 viewport samples, downscaled to 800x1250, with a live-specimen link.
- Keep primary controls visible and advanced controls progressively disclosed (`<details>`).
- Keep homepage scope limited to its existing sections and controls.
- Do not add frameworks, services, accounts, speculative metadata or new features to solve layout or copy problems.
- Test existing application tasks and synchronisation before declaring a change complete. Report untested capabilities and known limitations explicitly.
