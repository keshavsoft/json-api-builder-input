# Usage guide

## 1. Install the package

```bash
npm install @keshavsoft/json-api-builder-input
```

## 2. Import the version

```js
import { v1 } from "@keshavsoft/json-api-builder-input";
```

## 3. Read the configuration

```js
import fs from "node:fs";

const tree = JSON.parse(fs.readFileSync(v1.treeConfigPath, "utf8"));
const api = JSON.parse(fs.readFileSync(v1.apiConfigPath, "utf8"));
```

## 4. Supply it to a builder

```js
import createFolders from "json-api-builder-create-folders";

createFolders({
  tree,
  outputRoot: "./output"
});
```

The builder remains responsible for its own generation behavior. This package
only supplies the versioned input assets and their paths.
