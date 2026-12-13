# Interfaces — The collection

An independent digital publication and functional design laboratory. Same function. Different forms. Different ways of seeing.

## Open the website

Build the site once with `make dist` (or `make generate`), then serve `dist/` — for example with `make serve` (Docker Compose) or any static file server pointed at `dist/`. No database, network API or backend is required. The checkout itself is a source tree: generated `styles/` and `journal/` pages exist only in `dist/`, so open the built site, not the repo root. JavaScript is needed for interactive specimens and discovery tools; editorial content is ordinary HTML. Keep the directory structure intact.

Alternatively run the site locally with Docker Compose and Make:

```sh
make serve
```

Open `http://localhost:8000/`. This is optional; the server does not run application logic.

`make serve` builds the static site into `dist/`, serves that directory in the foreground and reloads the browser after successful edits. Source files are mounted read-only. Only `dist/` is writable. Docker Compose provides Python and uv. Stop with Ctrl+C. Use `make serve PORT=8080` to change the port.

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
| `make generate` | Rebuild `dist/` and refresh the committed catalogue (`assets/catalog.js`). |
| `make check` | Validate publication sources and the committed catalogue snapshot. |
| `make test` | Run the publication check and regression suite. |

Design commands and the last four commands require local uv. Preview capture and registration also require Chrome or Chromium and macOS `sips` for canonical sizing. The generated `dist/` tree is disposable and excluded from Git. Keep original files outside it.

## Docker and Dokploy

With Docker running and Compose installed, use `make run` to build the Nginx image and serve it at `http://localhost:8000/`. Compose runs in the foreground with automatic restart disabled. Ctrl+C stops the container; `make down` removes the containers and network. Use `make run PORT=8080` to choose another local port, or `make build` to build only. Local file edits require another build when using Docker; rerun `make run` to rebuild.

In Dokploy, create an application connected to this repository, select **Dockerfile** as the build type, use the repository root as the build context and `Dockerfile` as the Dockerfile path, then deploy. Add your domain with path `/` and container port **80**. Dokploy handles HTTPS through its proxy; no host port mapping or environment variables are required. See the [Dokploy build settings](https://docs.dokploy.com/docs/core/applications/build-type) and [domain settings](https://docs.dokploy.com/docs/core/domains).

The Dockerfile builds the publication from source with the locked Python dependencies. The final image copies only the contents of `dist/` into the Nginx document root. There is no host build or committed `dist/` prerequisite.

## What is included

- Eighty-five style monographs, original SVG composition studies and eighty-five Markdown implementation guides.
- Four fictional applications (Pulse, The Daily, Archive, Design System), composed across eighty-five visual languages: 340 standalone application pages. Design System renders all twelve component categories on one page per style.
- Twelve functional component categories across eighty-five styles (1,020 combinations).
- Thematic collections and seven-dimensional Visual DNA filters, explicitly labelled as subjective editorial assessments. See [the classification rubric](docs/classification.md).
- Self-hosted latin-subset fonts per style (SIL OFL/Apache licensed, provenance in `assets/fonts/README.md`, mapping in [docs/fonts.md](docs/fonts.md)); specimen pages preload only their own faces; journal essays set article text in the self-hosted Source Serif 4 (SIL OFL 1.1, `assets/fonts/sourceserif4/`); all other publication pages keep system fonts.
- A contact-sheet showroom: static captured previews of all 340 application specimens with Open and Compare links, a live stage, and a dense matrix view. Every specimen page has a static no-JavaScript fallback with a preview image and description.
- Side-by-side comparison with named scenario presets, subsequent action synchronisation, swap, reset, viewport controls; grid overlay and left accent experiment in an Inspect panel; CSS token export.
- Four original editorial essays, grouped local search with aliases, catalogue filtering, curated collection rooms, timeline and related-style links.
- Static `sitemap.xml`, `robots.txt` and a useful `404.html`. Regenerate the sitemap with `uv run --locked python tools/make_sitemap.py` (after a dist build) and the previews with `python3 tools/capture_previews.py` (development tools).
- Documentation for design, goals, architecture, editorial standards, contribution and testing.

## Start here for development

Read `AGENTS.md`, `docs/goals.md`, `docs/design.md`, `docs/architecture.md` and `docs/editorial.md`. Edit `content/styles/<id>/article.md` and `metadata.json` for monographs. Edit `content/catalog.json` for catalogue order, application labels, assessment context and other search entries. Run `make generate` and `make test` before committing source changes together with `assets/catalog.js`; generated `styles/` and `journal/` pages are built into `dist/` only and served from there. See [the publishing workflow](docs/contributing.md). Other pages and specimens remain ordinary static files.

## Boundaries

All application data and newspaper stories are fictional; no real service is contacted. The expanded collection is not an exhaustive design taxonomy. Speculative labels are explicitly identified. No third-party photos are bundled. Giscardpunk uses a locally bundled VT323 terminal face under SIL OFL 1.1; its [licence and provenance](assets/fonts/vt323/README.md) are included. Other styles and the publication retain their existing system typography. Some advanced concepts (additional overlays, full design-token editing, graph and full WCAG audit) remain future enhancements; see `docs/goals.md`.

## Rights

The archive contains original example code, text and graphic plates; third-party sources are linked, not reproduced. A project owner should choose and add an explicit code and content licence before public distribution. External links remain subject to their own terms. The journal essay illustration `assets/journal/scifi-hero.webp` is original artwork created for this edition (provenance in `assets/journal/README.md`).
