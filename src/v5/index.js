import path from "node:path";
import { fileURLToPath } from "node:url";
import openapiJson from "./source-of-truth/openapi.json" with {type: "json"};
import treeJson from "./source-of-truth/tree.json" with {type: "json"};
import routesJson from "./source-of-truth/templates/routes.estree.json" with {type: "json"};
import endPointsJson from "./source-of-truth/templates/end-points.estree.json" with {type: "json"};
import appJson from "./source-of-truth/templates/app.json" with {type: "json"};

import routeImportJson from "./source-of-truth/snippets/route-import.json" with {type: "json"};
import routeMountJson from "./source-of-truth/snippets/route-mount.json" with {type: "json"};

const versionRoot = path.dirname(fileURLToPath(import.meta.url));

const v5 = Object.freeze({
  version: "v5",
  inputRoot: versionRoot,
  dataRoot: path.join(versionRoot, "data"),
  sourceOfTruthRoot: path.join(versionRoot, "source-of-truth"),
  content: {
    openapiJson, treeJson
  },
  templates: {
    appJson, routesJson, endPointsJson
  },
  snippets: {
    routeImportJson, routeMountJson
  }
});

export default v5;