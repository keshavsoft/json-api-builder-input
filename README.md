# json-api-builder-input

**Versioned input assets for the KeshavSoft JSON API Builder.**

This repository is the input layer in the JSON API Builder workflow. It keeps the JSON configuration, sample data, source-of-truth tree, and ESTree templates in versioned folders so a builder can consume a stable contract without reaching into another repository's internal paths.

[Documentation](https://keshavsoft.github.io/json-api-builder-input/) · [npm package](https://www.npmjs.com/package/json-api-builder-input) · [GitHub repository](https://github.com/keshavsoft/json-api-builder-input)

## The story

An API builder needs more than a collection of JSON files. It needs a predictable agreement about **where its inputs live**, **which version it is reading**, and **which templates belong to that version**.

This package provides that agreement:

1. **Keep inputs together** — API configuration, data, source-of-truth JSON, and templates live in one versioned input directory.
2. **Expose a small contract** — import a version object and use its paths and parsed content rather than hard-coding paths.
3. **Let versions evolve independently** — V2 and V3 are isolated under `src/v2/` and `src/v3/`.
4. **Keep responsibilities separate** — this package supplies inputs; a separate builder package consumes them and creates the output.

The package root points to **V3**, the current default. V2 remains available through an explicit subpath import.

## Install

```bash
npm install json-api-builder-input
```

Requires **Node.js 20 or later**.

## Quick start

```js
import input from "json-api-builder-input";

console.log(input.version);          // "v3"
console.log(input.inputRoot);
console.log(input.apiConfigPath);
console.log(input.treeConfigPath);
console.log(input.openApiConfigPath);
```

Read the JSON files when you need filesystem paths:

```js
import fs from "node:fs";
import input from "json-api-builder-input";

const api = JSON.parse(fs.readFileSync(input.apiConfigPath, "utf8"));
const tree = JSON.parse(fs.readFileSync(input.treeConfigPath, "utf8"));
const openapi = JSON.parse(fs.readFileSync(input.openApiConfigPath, "utf8"));

console.log({ api, tree, openapi });
```

V3 also exposes parsed source-of-truth content and the ESTree templates:

```js
import input from "json-api-builder-input";

const { openapiJson, treeJson } = input.content;
const { routesJson, endPointsJson } = input.templates;
```

## Select a version explicitly

```js
// Current default (V3)
import v3 from "json-api-builder-input";

// Explicit V3
import v3 from "json-api-builder-input/v3";

// Explicit V2
import v2 from "json-api-builder-input/v2";
```

The root entry is intentionally an alias for V3. If an application must remain pinned to a specific input contract, use the explicit version subpath.

## What the package contains

```text
src/
  index.js                 # Root entry: re-exports V3
  v2/
    index.js
    api.json
    data/
    source-of-truth/
      tree.json
      openapi.json
      templates/
  v3/
    index.js
    api.json
    data/
    source-of-truth/
      tree.json
      openapi.json
      templates/
        routes.estree.json
        end-points.estree.json
docs/                      # Documentation site and guides
test/
  v2/
  v3/
archive/                   # Historical V1 reference; not a public entry
```

## Version contract

| Version | Import | Contract |
|---|---|---|
| V2 | `json-api-builder-input/v2` | Versioned paths plus parsed OpenAPI and tree configuration |
| V3 | `json-api-builder-input` or `/v3` | V2-style paths and content, plus parsed ESTree route and endpoint templates |

Every version exposes:

- `version`
- `inputRoot`
- `dataRoot`
- `sourceOfTruthRoot`
- `apiConfigPath`
- `treeConfigPath`
- `openApiConfigPath`
- default frozen version object

V3 additionally exposes `content.openapiJson`, `content.treeJson`, `templates.routesJson`, and `templates.endPointsJson`.

## Responsibility boundary

This package **does not** generate an API, create folders, write endpoint files, start a server, or execute the templates. It publishes the input contract and assets. The consuming builder owns generation and runtime behavior.

## Validate locally

```bash
npm test
```

Run an individual version's tests:

```bash
npm run test:v2
npm run test:v3
```

## Versioning policy

- Put each new contract in its own `src/vN/` directory.
- Do not silently change the meaning of an existing version.
- Keep the root entry pointed at the intended current default.
- Add an explicit package export for every supported version.
- Add tests that verify the exported contract and every declared input file.
- Keep the builder dependent on this package API, not another repository's private folder layout.

## Links

- **Documentation hub:** https://keshavsoft.github.io/json-api-builder-input/
- **Usage guide:** https://keshavsoft.github.io/json-api-builder-input/usage.html
- **Architecture:** https://keshavsoft.github.io/json-api-builder-input/architecture.html
- **Versioning:** https://keshavsoft.github.io/json-api-builder-input/versioning.html
- **npm:** https://www.npmjs.com/package/json-api-builder-input
- **Source:** https://github.com/keshavsoft/json-api-builder-input

## License

MIT — see [LICENSE](./LICENSE).
# json-api-builder-input-templates
