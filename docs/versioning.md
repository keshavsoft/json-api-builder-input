# Versioning contract

## Supported public versions

| Contract | Package import | Root default |
|---|---|---|
| V2 | `json-api-builder-input/v2` | No |
| V3 | `json-api-builder-input/v3` | Yes |

The package root (`json-api-builder-input`) currently resolves to V3.

## Shared exports

V2 and V3 expose the following named exports and the corresponding properties on the default object:

| Export | Meaning |
|---|---|
| `version` | Version identifier |
| `inputRoot` | Version directory |
| `dataRoot` | Version data directory |
| `sourceOfTruthRoot` | Source-of-truth directory |
| `apiConfigPath` | Absolute path to `api.json` |
| `treeConfigPath` | Absolute path to `source-of-truth/tree.json` |
| `openApiConfigPath` | Absolute path to `source-of-truth/openapi.json` |

The default object is frozen.

## V3 additions

V3 includes parsed content:

- `content.openapiJson`
- `content.treeJson`
- `templates.routesJson`
- `templates.endPointsJson`

These additions let consumers use the parsed JSON directly when appropriate, while the path exports remain available for filesystem-based workflows.

## Adding V4

When a future version is introduced:

1. Create a complete `src/v4/` input directory.
2. Add `src/v4/index.js` with the version contract.
3. Add a package export for `./v4`.
4. Add tests for its paths, JSON assets, and exported content.
5. Decide deliberately whether the package root should move to V4.
6. Preserve V2 and V3 behavior and files.

Do not repurpose an existing version directory for a new contract.
