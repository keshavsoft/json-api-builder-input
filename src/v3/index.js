import path from "node:path";
import { fileURLToPath } from "node:url";
import openapiJson from "./source-of-truth/openapi.json" with {type: "json"};
import treeJson from "./source-of-truth/tree.json" with {type: "json"};
import routesJson from "./source-of-truth/templates/routes.estree.json" with {type: "json"};
import endPointsJson from "./source-of-truth/templates/end-points.estree.json" with {type: "json"};

const versionRoot = path.dirname(fileURLToPath(import.meta.url));

const v3 = Object.freeze({
  version: "v3",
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
    routesJson, endPointsJson
  }
});

export const version = v3.version;
export const inputRoot = v3.inputRoot;
export const dataRoot = v3.dataRoot;
export const sourceOfTruthRoot = v3.sourceOfTruthRoot;
export const apiConfigPath = v3.apiConfigPath;
export const treeConfigPath = v3.treeConfigPath;
export const openApiConfigPath = v3.openApiConfigPath;

export default v3;