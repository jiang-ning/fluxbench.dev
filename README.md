# FluxBench

FluxBench is a static catalog of tools for BPMN and DMN. FlowDelta has its own static product site and browser-based comparator.

The catalog's [More from the maker section](./site/catalog/index.html) links to Inneroutliner and CherryQuery. It uses CherryQuery's logo from its [public site source](https://github.com/jiang-ning/ cherry_site/blob/main/src/assets/logo.svg) and a local outline icon for Inneroutliner until the official logo is available.

## Build and preview

Run `node build.mjs` with Node.js 22 or later. No package install or sibling checkout is required. The comparison engine is copied into `site/delta/compare/core`; update those first-party CSS and JavaScript files from FlowDelta when needed, retaining the web-specific viewer-loading error message. The online comparator loads the pinned bpmn-js viewer and styles from jsDelivr, so an internet connection is needed for diagram viewing.

From the FluxBench folder, run `python -m http.server 8080 --bind 127.0.0.1 --directory dist` and visit `http://127.0.0.1:8080/catalog/` or `http://127.0.0.1:8080/delta/` directly. Cross-site links use the production hostnames, even in a local preview.

## Deploy

| Hostname | Static publish directory |
| --- | --- |
| `fluxbench.dev` | `dist/catalog` |
| `delta.fluxbench.dev` | `dist/delta` |

Configure these as separate static sites with HTTPS and directory-index support. FlowDelta's online tool is served at `https://delta.fluxbench.dev/compare/`; it reads files locally in the browser, with no back end.
Keep the bundled diagram viewer's [license](https://cdn.jsdelivr.net/npm/bpmn-js@18.33.1/LICENSE) and watermark intact.

The three store links on [the FlowDelta landing page](./site/delta/index.html) currently open searches. Once listings are available, replace those URLs with direct listings, update the button labels, and remove the
explanatory note.

The [Privacy Policy](./site/catalog/privacy/index.html), [Security page](./site/catalog/security/index.html), and [Terms of Use](./site/catalog/terms/index.html) are published on the catalog host at `/privacy/` `/security/`, and `/terms/`. Use `https://fluxbench.dev/privacy/` for the store privacy-policy URL. Before launch, confirm the hosting provider's request logging and retention, review the policy and terms for applicable requirements, and enable GitHub private vulnerability reporting or publish a dedicated private contact.
