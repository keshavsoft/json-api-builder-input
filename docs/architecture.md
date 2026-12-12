# Architecture

## One package, one responsibility

`json-api-builder-input` is the **input distribution layer** for the KeshavSoft JSON API Builder.

It gives consuming packages a stable, version-aware way to locate and read the assets that describe an API and the source files that a builder may use as templates.

```text
Application / orchestration
          |
          v
     API builder  <------ owns generation and file writing
          |
          v
 json-api-builder-input  <------ owns versioned input assets
          |
          +-- api.json
          +-- data/
          +-- source-of-truth/tree.json
          +-- source-of-truth/openapi.json
          +-- source-of-truth/templates/
```

## Why versioned folders?

A builder contract changes over time. Isolating inputs under `src/v2/` and `src/v3/` prevents a new contract from silently changing files expected by an older consumer.

Each version has its own:

- API configuration (`api.json`)
- sample data (`data/`)
- source-of-truth tree (`tree.json`)
- OpenAPI-style configuration (`openapi.json`)
- version-specific source templates

## The entry-point rule

`src/index.js` re-exports V3. This makes the package root convenient for new consumers:

```js
import input from "json-api-builder-input";
```

Consumers that need a pinned contract can import the explicit version:

```js
import inputV2 from "json-api-builder-input/v2";
import inputV3 from "json-api-builder-input/v3";
```

## Boundary: inputs are not execution

This package does not:

- generate folders or JavaScript files
- execute ESTree templates
- create or start an HTTP server
- implement CRUD endpoints

Those actions belong to the builder or runtime package. Keeping that boundary clear makes the input package reusable and easier to test.
