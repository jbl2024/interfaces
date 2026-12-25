# Interfaces — The collection

An independent design publication by Jérôme Blondon. Compare the same task across working interpretations of design movements, computing environments and imagined futures.

[Browse the public source](https://github.com/jbl2024/interfaces) or [report a correction](https://github.com/jbl2024/interfaces/issues). Include the page URL and a source for historical corrections, or the steps and browser for a software defect.

## Open the website

With Docker Compose and Make installed, run `make serve` and open [localhost:8000](http://localhost:8000/). Compose supplies Python and uv, builds the site into `dist/` and reloads the browser after successful rebuilds. It mounts the source tree read-only and lets the builder write to `dist/`. Use `make serve PORT=8080` to change the port. Stop with Ctrl+C.

For a one-off build with local uv, run `make dist` and point any static file server at `dist/`. The generated monographs and Journal pages exist only there. Individual specimens in `showroom/` can also open directly from a checkout.

The published site needs no database, network API or backend. Editorial pages are readable without JavaScript. Interactive specimens and discovery tools use JavaScript.

## Publishing commands

| Command | Result |
| --- | --- |
| `make serve` | Generate, serve and watch the local site with Compose. |
| `make run` | Build and serve the production Nginx image locally. |
| `make build` | Build the production image without starting it. |
| `make down` | Remove the Compose service and network. |
| `make list-styles` | List registered designs and unpublished drafts. |
| `make new-style STYLE=paper-clock NAME="Paper Clock"` | Start an isolated design under `drafts/`. |
| `make style-previews STYLE=paper-clock` | Capture the four applications for a draft or registered design. |
| `make add-style STYLE=paper-clock` | Register a finished draft locally after staging and testing it. |
| `make dist` | Generate the standalone site in `dist/` using local uv. |
| `make generate` | Rebuild `dist/` and refresh the tracked catalogue, specimen JavaScript and CSS in `assets/`. |
| `make homepage` | Alias for `make generate`, including the two newest Journal essays on the homepage. |
| `make check` | Validate publication sources and check that the tracked catalogue and specimen files match their sources. |
| `make test` | Run `make check` and the Python regression suite. |
| `make test-browser` | Build and check the site, then run browser journeys and specimen smoke tests. |
| `make test-release` | Build and check the site, audit the rendered pages and save screenshots, contact sheets and reports in `release-qa/`. |
| `make substack` | List Journal essays available for local export. |
| `make indexnow ARGS="--previous ../before/dist"` | Preview the canonical pages that changed since an earlier build. |

Run `make help` for the command list. The design, generation, test and export commands use local uv. Preview capture, design registration and `make test-browser` need Chrome or Chromium. Set `CHROME` to the executable if needed. Canonical preview sizing also requires macOS `sips`. For `make test-release`, install Playwright Chromium or select another supported engine as described in the [testing guide](docs/testing.md).

### Refresh previews and the sitemap

Run `make generate` first so that the standalone specimens use the current code. Use `make style-previews STYLE=swiss` for one registered design. To replace all 340 previews, run the following command. Omitting `--force` captures only missing files. Pulse uses Playwright to capture the full page.

```sh
uv run --locked --with playwright python tools/capture_previews.py --force
```

When published routes change, run `uv run --locked python tools/make_sitemap.py` after building the site. Run `make dist` again to copy the updated sitemap and previews into the publication.

### Notify search engines

On pushes to `main`, [IndexNow](https://github.com/jbl2024/interfaces/actions/workflows/indexnow.yml) compares the two builds and waits for production before sending new, changed and removed canonical URLs. The [sitemap](https://interfaces.apps.jbl2024.com/sitemap.xml) remains the full inventory. Check the workflow log for receipt and [Bing Webmaster Tools](https://www.bing.com/webmasters/) for indexing status.

To preview a specific selection, run `make indexnow ARGS="/ /journal.html"`. Add `--send` inside the quotes only for changes already live that the workflow missed. For deletions, use `--previous` with the previous build’s `dist/` directory. See [deployment checks](docs/architecture.md#indexnow).

### Export a Journal essay

Run `make substack ARGS="dark-mode"` to write Markdown, metadata and images to the ignored `substack-export/` directory. The export runs locally without credentials. Use the metadata for the title and canonical URL when publishing manually in Substack. See the [publishing workflow](docs/contributing.md).

## Docker and Dokploy

With Docker running and Compose installed, use `make run` to build the Nginx image and serve it at `http://localhost:8000/`. Compose runs in the foreground with automatic restart disabled. Ctrl+C stops the container; `make down` removes the containers and network. Use `make run PORT=8080` to choose another local port, or `make build` to build only. Rerun `make run` after local edits to rebuild the production image.

In Dokploy, create an application connected to this repository, select **Dockerfile** as the build type, use the repository root as the build context and `Dockerfile` as the Dockerfile path, then deploy. Add your domain with path `/` and container port **80**. Dokploy handles HTTPS through its proxy; no host port mapping or environment variables are required. See the [Dokploy build settings](https://docs.dokploy.com/docs/core/applications/build-type) and [domain settings](https://docs.dokploy.com/docs/core/domains).

The Dockerfile builds the publication from source with the locked Python dependencies. The final image copies only the contents of `dist/` into the Nginx document root. There is no host build or committed `dist/` prerequisite.

## What is included

- Eighty-five style monographs, original SVG composition studies and eighty-five Markdown implementation guides.
- Three fictional applications (Pulse, The Daily and Archive) across eighty-five visual languages give 255 application specimens. The 85 Design System pages each present all twelve component categories.
- Twelve functional component categories across eighty-five styles (1,020 combinations).
- Thematic collections and seven-dimensional Visual DNA filters, explicitly labelled as subjective editorial assessments. See [the classification rubric](docs/classification.md).
- Self-hosted latin-subset fonts per style (SIL OFL/Apache licensed, provenance in `assets/fonts/README.md`, mapping in [docs/fonts.md](docs/fonts.md)); specimen pages preload only their own faces; journal essays set article text in the self-hosted Source Serif 4 (SIL OFL 1.1, `assets/fonts/sourceserif4/`); all other publication pages keep system fonts.
- A contact-sheet showroom: static captured previews of all 255 application specimens and 85 design systems with Open and Compare links, a live stage, and a dense matrix view. Without JavaScript, application and Design System pages show a captured preview and description. Standalone component pages show the style’s SVG composition study and a description.
- Side-by-side comparison with named scenario presets, subsequent action synchronisation, swap, reset, viewport controls; grid overlay and left accent experiment in an Inspect panel; CSS token export.
- Journal essays, grouped local search with aliases, catalogue filtering, curated collection rooms, timeline and related-style links.
- Static `sitemap.xml`, `robots.txt` and a custom `404.html`.
- Documentation for design, goals, architecture, editorial standards, contribution and testing.

## Subscribe

The [feeds page](https://interfaces.apps.jbl2024.com/feeds.html) lists three subscriptions. Choose one format per subscription.

| Subscription | RSS 2.0 | Atom |
| --- | --- | --- |
| All of Interfaces | [RSS](https://interfaces.apps.jbl2024.com/feed.xml) | [Atom](https://interfaces.apps.jbl2024.com/atom.xml) |
| Full Journal essays | [RSS](https://interfaces.apps.jbl2024.com/journal/feed.xml) | [Atom](https://interfaces.apps.jbl2024.com/journal/atom.xml) |
| Collection previews and monograph links | [RSS](https://interfaces.apps.jbl2024.com/styles/feed.xml) | [Atom](https://interfaces.apps.jbl2024.com/styles/atom.xml) |

The static build generates the six XML files in `dist/`. The feeds use absolute production URLs so links and illustrations work in external readers.

## How the comparisons work

The fictional records, stories, energy readings and initial state are defined in `src/shared/js/0010-setup.js`. Each interpretation uses the same tasks and data. A renderer in `src/styles/<id>/renderer.js` can supply its own layout and local interactions. The shared runtime in `src/shared/js/9990-runtime.js` applies actions such as selecting a record and resetting the specimen. Compare forwards actions between two frames when synchronisation is enabled. See the [application contracts](docs/architecture.md#application-contracts).

The showroom entry pages and root HTML shells are maintained directly. The Python build uses Python-Markdown to render the monographs and Journal from `content/`, fills the shared navigation and Journal listings, generates the search catalogue and assembles the specimen JavaScript and CSS from `src/`. All of this happens before publication. Browser captures supply the preview images.

## Start here for development

Start with the [repository instructions](AGENTS.md), [goals](docs/goals.md), [design rules](docs/design.md), [architecture](docs/architecture.md) and [editorial guidelines](docs/editorial.md).

| Location | What lives here |
| --- | --- |
| `content/styles/<id>/` | Monograph text in `article.md` and style details in `metadata.json`. |
| `content/catalog.json` | Catalogue order, application labels, assessment context and additional search entries. |
| `content/journal/<slug>/` | Journal essay sources. |
| `templates/` | Shared page templates for generated content. |
| `src/shared/` and `src/styles/<id>/` | Shared specimen logic and styles, plus each design’s CSS and optional renderer. |
| Root HTML files and `showroom/` | Hand-maintained publication pages and standalone specimen shells. |
| `assets/` | Publication scripts and styles, fonts, artwork, previews and tracked build outputs. |
| `tools/` and `tests/` | Build and capture tools, regression tests and browser checks. |
| `dist/` | Disposable, Git-ignored publication output. Keep original files elsewhere. |

Edit specimen code in `src/`. The build assembles `assets/apps.js` and the specimen CSS from those sources. Run `make generate` and `make test` before committing. Review and commit any regenerated bundles and `assets/catalog.js` alongside their sources. For browser changes, run `make test-browser` and review the affected layouts at narrow and wide widths.

## Editorial process

Jérôme Blondon sets the brief, tries the software, selects what to publish and takes responsibility for corrections. AI assists with research leads, drafting, illustrations, implementation and testing. The [author’s account](https://interfaces.apps.jbl2024.com/journal/2026-12-12-built-with-ai.html) describes that division of work.

Check historical details against manuals, institutional collections or contemporary sources and link to the evidence in the monograph. Distinguish documented conventions from decisions made for the browser. Review the rendered pages alongside their references and exercise the same tasks in each interpretation. Automated checks cannot establish historical fidelity or certify accessibility. See the [editorial guidelines](docs/editorial.md) and [test records](docs/testing.md) for expectations and limits.

## Rights

Interfaces is available under the [MIT licence](LICENSE.txt), copyright © 2026 Jérôme Blondon. This covers the project’s code, writing and original artwork. Include the copyright and permission notices in all copies or substantial portions of the work.

Third-party material retains its own terms. See the [font inventory](assets/fonts/README.md), [typeface notes](docs/fonts.md) and [Journal credits](assets/journal/README.md), including the Creative Commons photographs of Minitel terminals, the AI-generated illustration for the author’s essay and supplied screenshots. Consult the individual source and licence before reusing an asset.
