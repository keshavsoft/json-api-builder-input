# json-api-builder-input

[![npm version](https://img.shields.io/npm/v/json-api-builder-input.svg)](https://www.npmjs.com/package/json-api-builder-input)
[![node](https://img.shields.io/node/v/json-api-builder-input.svg)](https://nodejs.org/)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f52ba)](https://keshavsoft.github.io/json-api-builder-input/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/json-api-builder-input)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](./package.json)

Single Source of Truth for **KeshavSoft JSON API Builder** — versioned pure JSON assets covering backend templates, AST hook snippets, placement guidelines, starter files, mappings, rules, and frontend `public/` specs.

---

## Quick Links

- **Docs (GitHub Pages):** [https://keshavsoft.github.io/json-api-builder-input/](https://keshavsoft.github.io/json-api-builder-input/)
- **npm:** [https://www.npmjs.com/package/json-api-builder-input](https://www.npmjs.com/package/json-api-builder-input)
- **GitHub:** [https://github.com/keshavsoft/json-api-builder-input](https://github.com/keshavsoft/json-api-builder-input)
- **Guides:** [Usage](./docs/usage.html) · [Architecture](./docs/architecture.html) · [Versioning](./docs/versioning.html) · [Monaco Viewer](./docs/monaco/index.html)

---

## The Story (`src/v21/` · `1.21.1`)

Everything in `json-api-builder-input` is **pure data and ESTree/DOM JSON** — no generators, no disk writes, no server startup. Every CLI tool in the ecosystem consumes this one contract without hardcoding filenames, imports, routes, or HTML pages.

**Every `src/v21/` folder is 100% standalone** (zero imports from older `v16`–`v20` folders).

### What `v21` exports

| Property | Purpose |
| :--- | :--- |
| `version` | `"v21"` |
| `templates` | ESTree `Program` JSON templates (`app`, `routes`, `dataStore`, `handlers`, `crud.hono` including `createAndRedirect` exporting `createAndRedirect` and redirecting to `"show/index.html"`) |
| `snippets` | AST snippets for hooking (`crud.import`, `crud.{create,read,update,delete,createAndRedirect}.consume`, `routes.guidelines`, `routes.{import,consume}`, `handlers.read`) |
| `files` | Starter project text files (`package.json`, `.env`, `.env.local`, `README.md`) |
| `mappings` | Valid key → filename dictionary (`app`, `routes`, `endpoints`, `create`, `read`, `update`, `delete`, `createAndRedirect`) |
| `rules` | Allowed `canHook` rules per host (`app`, `routes`, `endpoints`) |
| `public` | Pure JSON frontend assets: `"create.html"` (DOM spec) and `show: { "index.html" (loads json-to-dom v42 + run-instructions v25), "index.js" (ESTree calling table.bodyOnlyNoBase into #table-body-id), "columns.json" }` |

---

## Install

```bash
npm install json-api-builder-input
```

Requires **Node.js >= 20**.

## Quick Start

```javascript
import input from "json-api-builder-input";

console.log(input.version);                    // "v21"
console.log(Object.keys(input.mappings));      // ["app", "routes", "endpoints", "create", ...]
console.log(Object.keys(input.snippets.crud)); // ["import", "create", "read", "update", "delete", "createAndRedirect"]
console.log(input.snippets.routes.guidelines); // import & consume placement rules
console.log(Object.keys(input.public));        // ["create.html", "show"]
```

---

## Package Structure

```text
json-api-builder-input/
├── src/
│   ├── index.js                         # Re-exports ./v21/index.js
│   ├── v15/ .. v20/                     # Preserved versions
│   └── v21/                             # Standalone current version (0 cross-version imports)
│       ├── index.js
│       ├── mappings.json
│       ├── rules.json
│       ├── readStarterFile.js
│       ├── starterFiles/                # package.json, .env, .env.local, README.md
│       ├── snippets/                    # AST snippets + routes/guidelines.json
│       ├── templates/                   # ESTree Program JSON templates
│       └── public/                      # create.json + show/{index.json, index.estree.json, columns.json}
├── scripts/sync-latest-json.mjs         # Exports docs/json/v20/index.json
├── docs/                                # GitHub Pages site + versioned JSON bundles
└── test/
```

## Build & Test

```bash
npm run build:json   # Generates docs/json/v21/index.json
npm test
```

---

## Ecosystem

| Package | Role |
| :--- | :--- |
| [`json-api-builder-init`](https://www.npmjs.com/package/json-api-builder-init) | Backend boilerplate (`package.json`, `.env`, `.env.local`, `README.md`, `app.js`, `data/`, `dataStore/`) |
| [`json-api-builder-templates-app`](https://www.npmjs.com/package/json-api-builder-templates-app) | Place app-layer template files |
| [`json-api-builder-templates-app-crud`](https://www.npmjs.com/package/json-api-builder-templates-app-crud) | Place CRUD template files |
| [`js-hook-file`](https://www.npmjs.com/package/js-hook-file) | Pure AST wiring of a single `raka` key into a `poka` key |
| [`json-api-builder-hook-app`](https://www.npmjs.com/package/json-api-builder-hook-app) | Batch-hook eligible files into `app.js` |
| [`json-api-builder-templates-public`](https://www.npmjs.com/package/json-api-builder-templates-public) | Create `public/` and compile `input.public` JSON (`.html`, `.js`, `.json`) |
| [`json-to-html-zero`](https://www.npmjs.com/package/json-to-html-zero) | Zero-dependency JSON → HTML5 compiler |
| [`estree-printer`](https://www.npmjs.com/package/estree-printer) | ESTree JSON → JavaScript printer |

## License

MIT — see [LICENSE](./LICENSE).
