# Architecture

## Static source layout

```text
index.html, styles.html, showroom.html, laboratory.html, specimens.html
journal.html, timeline.html, search.html, about.html
styles/                 # six static monographs
journal/                # four static essays
showroom/               # standalone application and component HTML entry points
assets/site.css         # editorial design system
assets/specimen.css     # isolated style rules and tokens
assets/catalog.js       # structured catalogue and local search index
assets/site.js          # discovery, showroom and laboratory orchestration
assets/apps.js          # deterministic fixtures, domain actions, visual renderers
assets/*.svg            # original graphic plates
docs/                   # product, design, editorial and implementation guidance
```

No framework, bundler, dependency manager, runtime fetch or application server. Static HTML is authoritative for editorial pages. `catalog.js` is a plain script rather than JSON fetched at runtime so local file URLs work. Keep index metadata aligned with the HTML content. All links use relative paths. Standalone apps declare `data-app` and `data-style` on body.

## Application contracts

| Application | Fixtures | Core actions |
|---|---|---|
| Pulse | Fictional weather, twelve energy samples, three system statuses | Temperature units, reporting period, show/hide travel notice, reset |
| Archive | Six fictional bibliographic records | Search, category, sort, inspect record, save/unsave, saved-only, reset |
| The Daily | Four fictional stories with authors and body text | Search, category, open/read/close, save/unsave, saved-only, reset |

State is session-local in each frame. `initial()` defines canonical state. `act()` changes state. `pulse()`, `archive()`, `daily()` define the independent presentation branches. Shared markup helpers implement small native controls, list items and fixtures; each style can introduce its own structure as required. Reset is deterministic. A style must not alter fixtures to improve its appearance.

## Components

`showroom/component-<style>.html?component=<category>` selects one of twelve examples. Native controls demonstrate state and functionality with a minimal client-side event layer. Source is `componentHTML` and component event handling in `apps.js`, with style rules in `specimen.css`.

## Messaging contract

Parent and iframe use a small same-origin `postMessage` protocol, allowing null origin for direct file opening only after checking the exact source window. Use the actual origin when served over HTTP(S), never send personal data. Messages: `interfaces:ready`, `interfaces:action` (allowlisted action and value), `interfaces:overlay` (boolean enabled), `interfaces:token` (allowlisted token and hex colour or null). Remote actions must not echo. The laboratory forwards actions only between its two frames and only when sync is enabled. Reset both for equal state. Do not introduce untrusted external frames; this is a local demo protocol, not an authentication boundary.

## Tokens and extensions

Canonical tokens live in CSS style classes (`--bg`, `--fg`, `--surface`, `--edge`, `--accent`, `--on-accent`, `--focus`, `--font`). Catalogue palettes are editorial samples, not necessarily every implementation token. The lab supports accent experimentation only; some nested readout styles have deliberate local overrides. Use CSS variables within a style, not as the only source of design differentiation.

## Deployment

`make serve` uses `compose.dev.yaml` to mount the source read-only and run the optional Python standard-library server in `tools/dev_server.py`. Development HTML responses include a script that polls a local revision endpoint once per second and reloads after file changes. Source HTML and production responses contain no reload script. `make run` uses the Nginx production image through `compose.yaml`; both services run in the foreground with restart disabled.

Copy the entire folder as-is to a static host. Preserve paths. HTTP hosting makes clipboard and history behaviour more predictable; direct file mode is supported with graceful fallbacks. No server-side configuration beyond serving static files is needed. Deployment-dependent absolute canonical URLs, RSS and sitemap can be added when a public domain is selected.
