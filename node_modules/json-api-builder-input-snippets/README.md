# json-api-builder-input-snippets

Pure, versioned ESTree AST splice snippets for KeshavSoft JSON API Builder.

## The Story

- **v1** — Started as local flat ESTree JSON files under `src/v1/` (`app`, `routes`, and `end-points`, each with `import` and `mount` nodes).
- **v2 (Latest)** — Moved snippet authoring to standalone npm packages. Currently powered by [`json-api-builder-input-snippets-routes-js`](https://www.npmjs.com/package/json-api-builder-input-snippets-routes-js), exporting `snippets.routes.import` and `snippets.routes.consume` and bundled into `docs/json/v2/index.json`.
- **Monaco v3** — A streamlined JSONPath playground that loads the published `json/v2/index.json` bundle directly.

## Links

- **npm (this package):** https://www.npmjs.com/package/json-api-builder-input-snippets
- **npm (`routes` dependency):** https://www.npmjs.com/package/json-api-builder-input-snippets-routes-js
- **GitHub:** https://github.com/keshavsoft/json-api-builder-input-snippets
- **Issues:** https://github.com/keshavsoft/json-api-builder-input-snippets/issues
- **GitHub Pages:** https://keshavsoft.github.io/json-api-builder-input-snippets/
- **Monaco Studio:** https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/
  - **v3 (npm-backed JSONPath viewer):** https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v3/
  - **v2 (Latest editors):** https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v2/
    - [Complete JSON (JSONPath)](https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v2/json/)
    - [`app` snippets](https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v2/app/)
    - [`routes` snippets](https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v2/routes/)
    - [`end-points` snippets](https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v2/end-points/)
  - **v1 (Legacy editors):** https://keshavsoft.github.io/json-api-builder-input-snippets/monaco/v1/
- **JSON Bundle (`v2` / Latest):** https://keshavsoft.github.io/json-api-builder-input-snippets/json/v2/index.json
- **JSON Bundle (`v1`):** https://keshavsoft.github.io/json-api-builder-input-snippets/json/v1/index.json
- **Companion Templates Repo:** https://github.com/keshavsoft/json-api-builder-input-templates

## Install & Usage

```bash
npm install json-api-builder-input-snippets
```

```js
import snippetsPackage from "json-api-builder-input-snippets";

const { snippets } = snippetsPackage;
// v2 (default): snippets.routes.import / snippets.routes.consume
// sourced from npm package: json-api-builder-input-snippets-routes-js
```

To use the legacy `v1` flat snippets explicitly:

```js
import v1 from "json-api-builder-input-snippets/v1";
// v1.snippets.app / v1.snippets.routes / v1.snippets.endPoints
```

Or fetch the published bundle directly from GitHub Pages in the browser:

```js
import bundle from "https://keshavsoft.github.io/json-api-builder-input-snippets/json/v2/index.json" with { type: "json" };
```

## Structure

- `src/v2/index.js`: Composes `v2` snippets from npm (`json-api-builder-input-snippets-routes-js`)
- `src/v1/`: Legacy local ESTree JSON files (`app/`, `routes/`, `end-points/`)
- `docs/json/`: Published JSON bundles (`v2/index.json`, `v1/index.json`, and `index.json`)
- `docs/monaco/`: Self-contained Monaco editors (`v3/`, `v2/`, and `v1/`)

## Scripts

```bash
npm run build:json   # exports highest src/v* bundle to docs/json/
npm test             # validates snippet AST nodes
```
