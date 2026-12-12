# Input package documentation

## V1 contract

V1 exposes the locations of the versioned input assets:

| Export | Meaning |
|---|---|
| `version` | Version identifier (`v1`) |
| `inputRoot` | Root directory for V1 input |
| `dataRoot` | V1 data directory |
| `sourceOfTruthRoot` | V1 source-of-truth directory |
| `apiConfigPath` | Path to `api.json` |
| `treeConfigPath` | Path to `source-of-truth/tree.json` |
| `openApiConfigPath` | Path to `source-of-truth/openapi.json` |

The package exports a frozen default V1 object and named path exports from
`@keshavsoft/json-api-builder-input/v1`. The package root exports it as `v1`.

## Consumer example

```js
import fs from "node:fs";
import { v1 } from "@keshavsoft/json-api-builder-input";

const tree = JSON.parse(
  fs.readFileSync(v1.treeConfigPath, "utf8")
);
```

Pass the parsed configuration to the relevant builder API. The input package
does not execute builders or generate output itself.

## Validation

Run `npm run test:v1` to verify the package exports and the presence and
parseability of the V1 JSON input files.
