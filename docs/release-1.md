# Public Release 1.0

14 December 2026 · Local candidate · **Hold for author review and production verification**

The release freezes the collection at 85 designs. No new application, style or public service is in scope. This is a working-tree review, not a tag or deployment. The owner decides when to publish.

## Initial audit

The checkout already contained recent desktop work, an illustrated Journal, search journeys and a working contract suite. Several older test notes still describe intermediate counts, pre-refactor asset paths and uniform screenshot heights. Use the current sources and [test record](testing.md) for reproduction.

| Inventory | Evidence |
|---|---|
| 85 monographs and 85 implementation guides | Each directory in `content/styles/` has an article and metadata. Guides live in `docs/styles/`. Nine entries use Historical reference or Historical movement. Computing environments are mostly grouped under Interface paradigm. |
| 255 applications, 85 Design Systems and 85 standalone component shells | 425 HTML files under `showroom/`. Twelve component categories per design give 1,020 combinations. The shells share fixtures and actions. There are 29 dedicated renderer files, alongside the shared compositions. |
| 340 canonical captures | Four PNGs per design in `assets/previews/`. Pulse has natural height. The other three captures sample a tall viewport. Release contact sheets use separate mobile and desktop screenshots. |
| 528 HTML files, 524 sitemap entries | Four dated essays, three legacy redirects and a 404 page. The latter four files are excluded from the sitemap. The generated catalogue has 444 search records. |
| Shared fixtures | `src/shared/js/0010-setup.js` contains Northbank weather, twelve energy readings, six records and four stories. The period calculation lives in `0020-compositions.js`. The runtime applies local and comparison actions. Atompunk Pulse has a separate implementation of the protocol. |
| Editorial baseline | The catalogue listed 134 references across 113 distinct URLs. 67 entries had one link, 64 cited Wikipedia alone and 42 had a generic period. The same keyboard sentence occurred in 71 articles. |
| After the historical review | 169 references across 148 URLs. All nine historical entries and eight priority desktop environments had at least two links. The stock keyboard sentence was removed. |
| After the source review | 235 references across 210 distinct URLs. All 85 entries now include a source beyond Wikipedia. Three have a single specialist source and 35 still use the generic period. Counts cover References sections only. See the [verification record](testing.md#monograph-source-review) for external access limits. |

The [article inventory](release-1-inventory.md) identifies every entry, weak sourcing, generic openings, period gaps and duplicate assessments. The opening check finds a writing pattern, not a historical error. Original studies should identify adjacent sources as context. They need no invented origin story.

## Findings and decisions

| Priority and location | Evidence | Action and acceptance |
|---|---|---|
| P0 · About, README | The process and person behind the project were hard to find. | Revised eight sections with a working comparison and public Issues link. Author should approve first-person wording and contact details. |
| P0 · Amiga Pulse, Archive and System | Inverted scale, ambiguous weekly intervals, repeated chrome and duplicate ID. | Corrected the scale and sample labels, removed duplicates and refreshed previews. Keep the highest tick above zero and twelve values in both periods. |
| P0 · Cartographic and Spatial Computing Archive | The legend named weather and energy while showing bibliographic results. | Replaced the links with record destinations. Keyboard selection must reach the results and inspection areas. |
| P0 · Aqua companion pages | Pulse had a functioning window while the other routes lacked the same desktop. | Shared the working window, retained the inspector and reading sheet, isolated chart rules and refreshed four captures. Minimise, reopen and zoom must keep the selection and return focus. |
| P0 · Compare | A style change cleared both readiness flags. Reset left the scenario in the URL. The disruption preset hid the notice. | Track only changing panes, restore scenarios on history traversal and clear the reset URL. Six pairs must find the same record and restore the scenario on Back. |
| P0 · Rights and credits | No general project licence. Supplied Journal images have separate provenance. The font inventory mislabelled two families. | Bundled 51 missing family licence texts and recorded the WOFF2 notices. Confirm publication rights for supplied illustrations and comparisons. Decide whether to retain the current reuse restriction or issue a licence before announcing. |
| P0 · Hosted site | HTTPS and gzip work. A live missing URL returned the 153-byte default server response. | The local image now returns the publication 404 and revalidates unversioned code. After an authorised deployment, check the exact release, headers, nested error links, previews, sitemap and canonical URLs from outside the host. |
| P0 · Final inspection | Contact sheets show the first viewport. They cannot establish full-page readability, all focus paths or historical fidelity. | Review the eight homepage examples and priority desktops at reading size, including a long record and an open dialog. Resolve any critical clipping, inaccessible tasks or factual errors. Record author approval and availability. |
| P1 · Remaining articles | The 51 formerly Wikipedia-only entries now have additional sources and revised context. Web Brutalism, Anti-Design and Her each have one specialist reference. | Look for a distinct second perspective on those three. Replace generic periods only with defensible dates. |
| P1 · Design differentiation | Several printing studies share a narrow lead and similar record grids. Institutional Modernism and Ulm use similar blue numbered routes. | Compare the same search and reading task without the titles. Keep a shared convention where justified. Otherwise revise the hierarchy and confirm it is distinguishable without colour. |
| P1 · Visual DNA | Eleven groups still have identical vectors. Twenty-nine records have an editorial rescore. No independent review is asserted. | Use the [anchors](classification.md) on rendered tasks. Record date, applications and reasoning before changing status. Never manufacture numerical differences. |
| P1 · Browser coverage | Only Chromium covered every page and every interaction contract. | Expand Firefox and WebKit across the collection. Inspect contrast, screen-reader output, focus order and overlap manually. |
| P2 · After release | Additional styles, application types and finer scoring do not close a launch defect. | Revisit after reader feedback. Keep the release inventory fixed. |

## Visual review

Review in order of Pulse, Daily, Archive and System. Score identity and composition at 20% each, fidelity and interaction at 15% each, and type, coherence and responsive behaviour at 10% each. Multiply each 0–10 judgement by its percentage and divide the sum by ten. A score of 85 suggests a reference candidate, 70 a publication candidate, 55 targeted work and lower scores a redesign. Serious defects override the number. This rubric is separate from Visual DNA. A thumbnail alone cannot support a numerical score.

- Atompunk carries its instrument enclosure through the reader and library. Skeuomorphism differentiates the dial, folio and index drawer. The latter keeps the dial in Celsius when the numerical display changes.
- Memphis gives the story and inspection objects distinct shapes. Punk Zine preserves the cut-paper headings and coarse illustration. Constructivism leads with the angled transit interruption. Check how the smaller collage labels read at phone size.
- Solarpunk’s panorama recedes in the collection and component pages. Her uses a warm red weather field and quieter document surfaces. ISOTYPE’s pictures need the exact numeric key beside them.
- Aqua now shares working chrome across the four views. Macintosh uses stipple and compact windows. Atari keeps its directory beside a work surface while Amiga stacks labelled drawers. The blue desktop alone would not explain that difference.
- Windows 3.1 groups objects inside a parent window. Windows 95 gives work areas separate frames. NeXTSTEP uses a persistent inspector and OS/2 gives the objects more of the page. These are readings of selected conventions. None promises a desktop emulator.
- Swiss makes the measurement grid conspicuous. Bauhaus separates the circular reading from the rectangular series. De Stijl has strong planes in Pulse but comparatively little separation in the System heading. Inspect that hierarchy in a future pass.

## Release checklist

### Editorial

- [x] Motivation and author are visible.
- [x] The method distinguishes interpretation, reconstruction and emulation.
- [x] AI assistance and editorial responsibility are disclosed.
- [x] Priority historical entries contain multiple sources.
- [ ] Resolve remaining period and classification questions in the inventory.
- [ ] Confirm supplied asset rights and final reuse policy.

### Design

- [ ] Author review of homepage examples at reading size.
- [ ] Historical desktop sign-off after contact-sheet review.
- [x] Atari, Amiga and Skeuomorphism checked across applications.
- [ ] Final cross-application coherence review of the weaker clusters.
- [x] Affected canonical previews refreshed.
- [ ] Clear any remaining visual or keyboard blockers after manual review.

### Functionality

- [x] Public route and local file checks.
- [x] Shared application and component smoke tests.
- [x] Comparison, scenario, reset and navigation checks.
- [x] Search and Journal regression checks.
- [x] Responsive matrix and representative keyboard journeys.
- [ ] Complete cross-engine review before broad compatibility claims.

### Publication

- [x] Catalogue, generated counts and route inventory reconciled.
- [x] Public repository and current licence status stated.
- [x] Correction channel available.
- [ ] Author acceptance of the frozen candidate.
- [ ] Production deployment and verification.
- [ ] Author available for launch feedback.
