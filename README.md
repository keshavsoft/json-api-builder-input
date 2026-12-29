# json-api-builder-input

[![npm version](https://badge.fury.io/js/json-api-builder-input.svg)](https://www.npmjs.com/package/json-api-builder-input)
[![node](https://img.shields.io/node/v/json-api-builder-input.svg)](https://nodejs.org/)
[![GitHub Pages](https://img.shields.io/badge/docs-GitHub%20Pages-0f52ba)](https://keshavsoft.github.io/json-api-builder-input/)
[![GitHub](https://img.shields.io/badge/repo-GitHub-181717)](https://github.com/keshavsoft/json-api-builder-input)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)](./package.json)

Single Source of Truth for **KeshavSoft JSON API Builder** — versioned pure JSON assets covering symmetric **`hono`** and zero-dependency **`node:http`** runtimes: backend templates, AST hook snippets, placement guidelines, starter files, declarative runner `steps/`, mappings, rules, and frontend `public/` specs.

## Quick Links

- **Docs (GitHub Pages):** [https://keshavsoft.github.io/json-api-builder-input/](https://keshavsoft.github.io/json-api-builder-input/)
- **npm:** [https://www.npmjs.com/package/json-api-builder-input](https://www.npmjs.com/package/json-api-builder-input)
- **GitHub:** [https://github.com/keshavsoft/json-api-builder-input](https://github.com/keshavsoft/json-api-builder-input)
- **Guides:** [Usage](./docs/usage.html) · [Architecture](./docs/architecture.html) · [Versioning](./docs/versioning.html) · [Monaco Viewer](./docs/monaco/index.html)

## Current Version (`src/v24/` · `1.24.1`)

Every runtime lives in its own clean `{ hono, node }` folder with zero loose fallback files:

| Property | Shape / Purpose |
| :--- | :--- |
| `version` | `"v24"` |
| `files` | `starterFiles/{hono, node}/{package.json, .env, .env.local, README.md}` (`node` has `dependencies: {}`) |
| `templates.app` | `app/{hono, node}/simple.json` (`node` includes native static `public/` serving + route matcher) |
| `templates.crud` | `crud/{hono, node}/*.json` (`hono` adds `createAndRedirect`; `node` is pure `node:http`) |
| `snippets` | `crud.import`, `crud.*.consume`, and `routes.guidelines` (`fallbackBefore: ["server.listen", "exports.defaultExport"]`) |
| `steps` | `steps/{hono, node}.json` — ordered `npx` commands consumed by `json-api-builder-run` (`v3+`) |
| `mappings` & `rules` | Key → filename dictionary and `canHook` rules per host (`app`, `routes`, `endpoints`) |
| `public` | Pure JSON frontend specs (`create.html`, `show/{index.html, index.js, columns.json}`) |

## Install & Usage

```bash
npm install json-api-builder-input
```

```javascript
import input from "json-api-builder-input";

console.log(input.version);                // "v24"
console.log(Object.keys(input.files));     // ["hono", "node"]
console.log(Object.keys(input.steps));     // ["hono", "node"]
console.log(Object.keys(input.templates.crud)); // ["hono", "node"]
```

## Ecosystem

| Package | Role |
| :--- | :--- |
| [`json-api-builder-run`](https://www.npmjs.com/package/json-api-builder-run) | Executes `input.steps[runtime]` (or `--steps <file>`) step by step |
| [`json-api-builder-init`](https://www.npmjs.com/package/json-api-builder-init) | Scaffolds `input.files[runtime]` + `input.templates.app[runtime].simple` |
| [`json-api-builder-templates-app-crud`](https://www.npmjs.com/package/json-api-builder-templates-app-crud) | Expands `input.templates.crud[runtime]` per `schemas/*.json` table |
| [`js-hook-file`](https://www.npmjs.com/package/js-hook-file) | Pure AST wiring for Hono and `node:http` hosts |
| [`js-hook-files`](https://www.npmjs.com/package/js-hook-files) | Auto-hooks root or `schemas/<table>/*.js` files into `app.js` |
| [`json-api-builder-templates-public`](https://www.npmjs.com/package/json-api-builder-templates-public) | Compiles `input.public` per `schemas/*.json` (or `./schema.json`) |
| [`estree-printer`](https://www.npmjs.com/package/estree-printer) | Pure ESTree → JS printer |

## License

MIT — see [LICENSE](./LICENSE).
