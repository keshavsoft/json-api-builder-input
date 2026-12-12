# Usage guide

## Install

```bash
npm install json-api-builder-input
```

Node.js 20 or later is required.

## Use the current default (V3)

```js
import input from "json-api-builder-input";

console.log(input.version); // v3
```

The root import is an alias for V3. The object includes the version root and filesystem paths:

```js
import fs from "node:fs";
import input from "json-api-builder-input";

const api = JSON.parse(fs.readFileSync(input.apiConfigPath, "utf8"));
const tree = JSON.parse(fs.readFileSync(input.treeConfigPath, "utf8"));
const openapi = JSON.parse(fs.readFileSync(input.openApiConfigPath, "utf8"));
```

V3 also makes the parsed configuration and templates available directly:

```js
import input from "json-api-builder-input";

const { openapiJson, treeJson } = input.content;
const { routesJson, endPointsJson } = input.templates;
```

## Pin a version

```js
import v2 from "json-api-builder-input/v2";
import v3 from "json-api-builder-input/v3";
```

Use explicit version imports when a consumer must stay on a known input contract, even if the root default advances later.

## Pass inputs to a builder

The input package deliberately does not prescribe a builder function signature. Read the assets or use the parsed V3 content, then pass the values required by your selected builder.

```js
import input from "json-api-builder-input";

const builderInputs = {
  apiConfigPath: input.apiConfigPath,
  treeConfigPath: input.treeConfigPath,
  openApiConfigPath: input.openApiConfigPath,
  templates: input.templates
};

// Supply builderInputs to the builder used by your application.
```

The builder remains responsible for generation, output paths, file writing, and runtime behavior.
