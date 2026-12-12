# @keshavsoft/json-api-builder-input

Versioned input package for KeshavSoft JSON API Builder.

## Purpose

This package publishes the input files consumed by the JSON API Builder. Each
input version is isolated under `src/vN/`, so future versions can evolve
without changing earlier versions.

## Repository structure

```text
src/
  index.js
  v1/
    index.js
    api.json
    data/
    source-of-truth/
      tree.json
      openapi.json
      templates/
docs/
test/
  v1/
```

## Install

```bash
npm install @keshavsoft/json-api-builder-input
```

For local sibling-repository development, add:

```json
"json-api-builder-input": "file:../json-api-builder-input"
```

Then run `npm install` in the consuming repository.

## Usage

```js
import { v1 } from "@keshavsoft/json-api-builder-input";

console.log(v1.inputRoot);
console.log(v1.dataRoot);
console.log(v1.apiConfigPath);
console.log(v1.treeConfigPath);
console.log(v1.openApiConfigPath);
```

Or import V1 directly:

```js
import inputV1 from "@keshavsoft/json-api-builder-input/v1";
```

The exported paths point to the installed package's V1 files. Read JSON files
from those paths with Node's `node:fs` APIs.

## Tests

```bash
npm test
```

Or run only the V1 package test:

```bash
npm run test:v1
```

## Versioning policy

- Keep each version's input files inside its own `src/vN/` directory.
- Do not silently change V1 when introducing V2.
- Expose new versions through `src/index.js` and `package.json` exports.
- Builders should depend on the package API rather than hard-coded paths into
  another repository's test directory.
