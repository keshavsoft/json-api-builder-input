# @keshavsoft/json-api-builder-input

Versioned input package for the KeshavSoft JSON API Builder.

## Structure

```text
src/
  index.js
  v1/
    index.js
    api.json
    data/
    source-of-truth/
```

The contents of `src/v1/` are copied from the existing
`json-api-builder-orchestrator/test/v3/input/` folder. The input files are
preserved without changing their contents.

## Usage

```js
import { v1 } from "@keshavsoft/json-api-builder-input";

console.log(v1.inputRoot);
console.log(v1.dataRoot);
console.log(v1.sourceOfTruthRoot);
console.log(v1.apiConfigPath);
console.log(v1.treeConfigPath);
console.log(v1.openApiConfigPath);
```

Or import the version directly:

```js
import inputV1 from "@keshavsoft/json-api-builder-input/v1";
```

Future input versions should live in separate directories (for example,
`src/v2/`) and expose their own version-specific paths. V1 should remain
independent of later versions.
# json-api-builder-input
