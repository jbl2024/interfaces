# Contributing

## Edit a monograph

Set `pageTitle` in the style’s `metadata.json` for the HTML title and social previews. Lead with the style name and describe something readers can explore on the page. Keep `name` short for the visible heading and catalogue.

Use `make serve` for a live preview. The Swiss layout in `templates/monograph.html.tmpl` applies to every style. The four plates use the canonical images and their actual dimensions. The embedded Pulse frame precedes the article. Its full-screen link retains the standalone navigation.

- Edit prose in `content/styles/<id>/article.md`. Start with an introduction. Keep the ten core level-two headings in Swiss order and preserve their explicit `{#anchor}` suffixes for existing links. Extra sections may have their own anchors. Anchored level-three headings appear in Contents. The Markdown renderer permits trusted inline HTML.
- Link the source, object or work directly in the passage it supports. Keep the full citation under References & further reading. A link to a specific PDF page can share the citation for the whole document.
- Link the four application names in the prose to the working specimens, for example `[Pulse](../showroom/pulse-memphis.html)`. Use the IDs `pulse`, `daily`, `archive` and `system`.
- Pair each related monograph with a task in the comparison tool, for example `[Swiss Style](swiss.html) — [scan the dates](../laboratory.html?app=archive&left=memphis&right=swiss).` Use the current style on the left. The generator extracts the related monographs and bibliography for the catalogue.
- Put the title, classification, period, revision date, palette, scores, typography, aliases and paired guidance in `metadata.json`. Leave the Do & do not and Visual DNA headings in Markdown. Their tables come from metadata. Optional `searchDescriptions` override the generated search summaries.
- Edit `content/catalog.json` for style order, shared app names, DNA review history and non-style search entries. The browser continues to use the generated `assets/catalog.js`.
- Run `make generate` and `make test` before committing sources together with the regenerated `assets/catalog.js` and the specimen snapshots assembled from `src/` (`assets/apps.js`, the three shared stylesheets, `assets/<id>.css`). The local preview and production Docker build always read the sources and write `dist/`; generated `styles/` and `journal/` pages are not committed, so serve `dist/` rather than the checkout.

## Add a style

Run `make list-styles` to see the registered IDs and unpublished drafts. Use the same ID throughout the following example.

1. `make new-style STYLE=paper-clock NAME="Paper Clock"` creates the source files in `drafts/paper-clock/`. Drafts are excluded from the generated site and production image.
2. Complete the Markdown article, implementation guide, metadata and CSS. Supply an original `plate.svg`. Choose an existing family and collection. Pick a working composition from `assets/study-profiles.js` or implement a dedicated renderer in `src/styles/<id>/renderer.js` (the assembled `assets/apps.js` is generated from `src/`). Include the nearest contrast, comparison scenario and any font licences.
3. `make style-previews STYLE=paper-clock` renders all four app previews in the draft. Inspect the screenshots under `previews/`. On an existing style this command updates the canonical captures instead. Preview capture uses Chrome or Chromium, Playwright through uv, and macOS `sips` for final sizing.
4. `make add-style STYLE=paper-clock` checks the draft, creates its five specimen pages, updates profiles, discovery pages, selectors, counts and fallback navigation, captures previews, regenerates the monographs and sitemap, and runs tests in a temporary checkout. It applies the changes locally only after the checks pass. Use the registered sources for future edits. The draft stays outside the publication.
5. Review the diff, run `make test` and inspect the result with `make serve`. Check shared tasks, reference links, comparison synchronisation, keyboard access and both narrow and desktop screens. Record the results. Registration never commits or deploys.

## Add an application

Define fictional fixtures, supported tasks, state transitions and reset. Add renderer branches for each supported style. The Design System app (`showroom/system-<style>.html`, `data-app="system"`) reuses the twelve `componentHTML` categories from the shared `src/shared/js` slices (assembled into `assets/apps.js`) stacked on one page; keep component demos scoped per `.component-demo` block. Record unsupported combinations explicitly; do not add dead links. Expand the matrix, metadata, contact sheet and local search. Test parity across style implementations.

## Style implementation guides

`docs/styles/<id>.md` is the complete implementation guide for one style (tokens, typography, layout, components, states, colour variants, motion, accessibility, plus the editorial chapters). All 85 guides follow the same 18-chapter pattern, asserted by the test suite; keep level-two headings exactly as they are and put detail in level-three subsections and tables.

Technical chapters are generated, prose chapters (Principles, Visual grammar, Interaction, Do and do not, Application translations, Limitations, Sources, Implementation acceptance) are preserved from the existing guide. Regenerate after changing catalog metadata, per-style CSS, renderers or study profiles:

- `make style-docs STYLE=my-style` (or `uv run --locked --with playwright python tools/build_style_docs.py my-style`) captures **computed styles from live renders** of all four application pages at 390/768/1440px via `tools/style_specs.py` (headless Chrome, development Playwright). The guide then states resolved per-application tokens, type scales, grid geometry, component styling and probed interaction states (keyboard focus, hover, pressed, disabled), so it cannot drift from the real cascade. A provenance line records the capture date, browser and viewports.
- `python3 tools/build_style_docs.py my-style` without Playwright falls back to regex scraping of `assets/specimen.css` / `studies.css` / `retro.css` and says so in the provenance line. Prefer the rendered capture; the fallback exists for environments without a browser.

Generation is idempotent: re-running never duplicates preserved prose or generated lines. Curated prose belongs in the prose chapters only — hand edits to technical chapters are overwritten. Computed values depend on the rendering machine (system font stacks, Chrome version); recapture on the reference macOS Chrome setup after rendering changes, and treat the guide as a snapshot, not a live measurement.

## Add an article

Create `content/journal/<slug>/article.md` — a short lowercase hyphenated slug — and put the article's own images in `assets/journal/YYYY-MM-DD-slug/`. The file starts with Obsidian-style properties in a `---` block (scalar `key: value` pairs; quote values with double quotes; `published` is a bare ISO date):

```text
---
title: "Article title"
description: "One-sentence deck used in search, the index card and the meta description."
category: "Criticism"
published: 2026-12-12
legacy: "old-name.html"
aliases: "search keywords"
hero: "hero.webp"
heroAlt: "..."
heroCaption: "..."
---
```

Only `key: value` lines are accepted (no inline comments); `legacy`, `aliases`, `hero`/`heroAlt`/`heroCaption` and `lede` are optional, `hero` is a file name from the dated asset folder.

The body is Markdown prose (headings, paragraphs, lists, links); figures, comparison/collection blocks and the editorial note stay as raw HTML blocks. Reference article images as `../assets/journal/YYYY-MM-DD-slug/...`. The publication date is fixed when published and fixes the URL `journal/YYYY-MM-DD-slug.html`; editing an article does not change its date or URL.

For interactive figures, an optional `article.css` in the dated asset folder loads only on that essay. Scope its rules to the figures and keep the text meaningful without the stylesheet in feed readers.

### Prepare the illustration and publish on Home

1. Supply a 2:1 landscape WebP or PNG original. The existing illustrations measure 1774 × 887px. Use a lowercase filename such as `hero.webp` and set `hero` to that filename. The homepage frame is 2:1, so check that the composition fits. Describe the image in `heroAlt`, write a credit in `heroCaption` and record the source and reuse terms in `assets/journal/README.md`. For a text-only essay omit all three fields.
2. Run `make homepage` from the repository root. This runs `make generate`, which uses the local `cwebp` executable from libwebp to create missing 480px and 800px WebPs beside the original. It only generates widths smaller than the source and preserves its proportions. For a 1774 × 887px illustration the copies measure 480 × 240 and 800 × 400px. The filenames include a digest of the original. Replacing it creates a fresh set. Review and remove obsolete copies before committing.
3. Open `dist/index.html`, `dist/journal.html` and the dated article at 390px and 1440px. The homepage automatically shows the two newest essays by `published` date, breaking ties by slug in alphabetical order. Older essays stay in the Journal. No separate homepage edit is needed. The article can use the full-size image on large screens. Social metadata and feeds retain the original. Check the illustration, title link, keyboard focus, date and summary with JavaScript enabled and disabled.
4. Run `make test`. Its read-only check reports missing copies. Commit the Markdown, original, both generated sizes when applicable, credits, `assets/catalog.js` and any sitemap changes. Generated HTML stays in `dist/`.

`legacy` creates a refresh alias with a complete static article fallback, `noindex,follow` and an absolute canonical link to the dated page. Aliases are excluded from the sitemap and catalogue. Keep old route files so bookmarks continue to open the article on the hosted site. Keep image provenance beside the article assets, and record licences. The two newest essays are promoted on the homepage automatically. Keep the editorial shell unchanged.

## Smaller Pulse images for discovery

Home, Collection and Showroom can use a compressed WebP copy of a Pulse capture at its original dimensions. Keep each original in place. The build looks for copies beside it using the first 12 hexadecimal digits of the original file's SHA-256 digest. If the original changes, the build ignores the old copies. Nginx caches these versioned images for 30 days.

These optional commands reproduce a Pulse copy with `cwebp` 1.6.0. Set `image` to the original capture.

```sh
image=assets/previews/pulse-her.png
digest=$(shasum -a 256 "$image" | cut -c1-12)
cwebp -q 88 -sharp_yuv -m 5 "$image" -o "${image%.png}-$digest.webp"
```

Run `make generate`, compare the output with the original at phone and desktop sizes and commit the copies with the source. Remove obsolete copies when replacing an illustration or refreshing a capture.

## Export an essay for Substack (dev-only, local files only)

Substack's Terms of Use prohibit automated access and credential sharing, and the official Developer API (terms updated 2026-01-08) is read-only — there is no supported way to create or publish posts programmatically, and tools driving undocumented endpoints risk the account. So publishing is manual: export locally, paste into Substack's own editor.

Run `make substack ARGS="dark-mode"` (or `uv run --locked python -m tools.substack_export dark-mode`). It writes `substack-export/` (gitignored): `<slug>.md` (Substack-ready Markdown — relative links made absolute, figures flattened to `![alt](url)` images, hero first), `<slug>.meta.json` (title, subtitle, slug, canonical URL) and `<slug>-assets/` (every referenced image). No network call is made and no credentials are involved.

In the Substack editor: set title and subtitle from the meta file, paste the Markdown body (Substack converts pasted Markdown and re-hosts `![alt](url)` images), optionally upload images from the assets folder instead of relying on the deployed URLs, set the canonical URL to the Interfaces article page, and publish. The exporter is excluded from the Docker build context and adds no dependency.

## Review checklist

- No external runtime dependencies or missing local assets.
- Real controls and deterministic state; no dead-end navigation.
- Meaningful stylistic distinction in hierarchy, composition and interaction.
- Factual claims attributed; original interpretations identified.
- Responsive layout, visible keyboard focus and clear labels.
- Documentation and search index updated.
- Test results and any remaining limitations reported.

## Collection and assessment consistency

When adding a study, update `collections.html`, its collection and DNA metadata, the technical Markdown guide, every selector, the component index and the showroom availability matrix. Every style must expose four real applications (including the all-components Design System page) and all twelve component categories. Keep reference context distinct from original interpretation; related Wikipedia pages must not be presented as dedicated histories of new descriptive names. See `classification.md`.


Pulse preview sizing: canonical captures now use a 1280×800 base viewport and full document height, scaled to 800px wide. Homepage images retain their intrinsic proportions within each frame. Complete specimen content stays visible without a long unused background. Other application previews retain their 1280×2000 viewport sample. Pulse capture uses the optional development Playwright installation already used for browser checks.

## Release acceptance for a revised design

Review one task across Pulse, The Daily, Archive, the Design System and standalone components. Check the keyboard path, visible state, reset, comparison and the narrowest layout. Explain the distinguishing composition in the monograph and guide. Verify dates and reference objects with primary or institutional sources, and record reuse terms before copying images. Check palette, search descriptions, family, timeline and the current DNA review record. Regenerate snapshots and canonical previews, then inspect mobile and desktop contact sheets from the [release checks](release-1.md). A passing suite cannot establish historical or visual quality.

## Publishing to the feeds

The site build creates matching RSS and Atom feeds for the Journal, the Collection and the combined publication. Run `make dist` to preview them locally via `feeds.html`. The XML files are generated in `dist/` and stay out of Git.

- For a new monograph, check `published` in `metadata.json` before registration. The draft starts with the creation date. Set it to the first publication date in YYYY-MM-DD format and keep it stable. The original 85 entries use 8 December 2026, the day their HTML pages first appeared in Git.
- Set `revision` when publishing a substantial change. The historical `date` and `era` describe the design. Feed ordering uses the later of publication and revision. The canonical page URL identifies the entry across revisions, so readers can update it in place. Some RSS readers only surface new items.
- Journal entries use the essay’s `published` date and canonical URL. Keep the date and slug stable. The feed includes the introduction, hero and full body. Check illustrations and inline links in the rendered essay before publishing.

## Timeline

Set `era` to the visible reference period and name the work, release or tradition it describes. Cite the reference in the monograph. Set `date` to the first year shown (use 1950 for the 1950s), or JSON `null` for an undated interpretation. Original studies with a null date have their own final section. The build groups entries and sorts ties by name. Collection’s “Recently added” uses `published` independently.
