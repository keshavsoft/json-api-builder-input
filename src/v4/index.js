import path from "node:path";
import { fileURLToPath } from "node:url";
import openapiJson from "./source-of-truth/openapi.json" with {type: "json"};
import treeJson from "./source-of-truth/tree.json" with {type: "json"};
import routesJson from "./source-of-truth/templates/routes.estree.json" with {type: "json"};
import endPointsJson from "./source-of-truth/templates/end-points.estree.json" with {type: "json"};
import appJson from "./source-of-truth/templates/app.json" with {type: "json"};

const versionRoot = path.dirname(fileURLToPath(import.meta.url));

const v4 = Object.freeze({
  version: "v4",
  inputRoot: versionRoot,
  dataRoot: path.join(versionRoot, "data"),
  sourceOfTruthRoot: path.join(versionRoot, "source-of-truth"),
  apiConfigPath: path.join(versionRoot, "api.json"),
  treeConfigPath: path.join(versionRoot, "source-of-truth", "tree.json"),
  openApiConfigPath: path.join(versionRoot, "source-of-truth", "openapi.json"),
  content: {
    openapiJson, treeJson
  },
  templates: {
    appJson, routesJson, endPointsJson
  }
});

export const version = v4.version;
export const inputRoot = v4.inputRoot;
export const dataRoot = v4.dataRoot;
export const sourceOfTruthRoot = v4.sourceOfTruthRoot;
export const apiConfigPath = v4.apiConfigPath;
export const treeConfigPath = v4.treeConfigPath;
export const openApiConfigPath = v4.openApiConfigPath;

export default v4;