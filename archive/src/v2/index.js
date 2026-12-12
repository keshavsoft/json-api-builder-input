import path from "node:path";
import { fileURLToPath } from "node:url";
import openapiJson from "./source-of-truth/openapi.json" with {type: "json"};
import treeJson from "./source-of-truth/tree.json" with {type: "json"};

const versionRoot = path.dirname(fileURLToPath(import.meta.url));

const v2 = Object.freeze({
  version: "v2",
  inputRoot: versionRoot,
  dataRoot: path.join(versionRoot, "data"),
  sourceOfTruthRoot: path.join(versionRoot, "source-of-truth"),
  apiConfigPath: path.join(versionRoot, "api.json"),
  treeConfigPath: path.join(versionRoot, "source-of-truth", "tree.json"),
  openApiConfigPath: path.join(versionRoot, "source-of-truth", "openapi.json"),
  content: {
    openapiJson, treeJson
  }
});

export const version = v2.version;
export const inputRoot = v2.inputRoot;
export const dataRoot = v2.dataRoot;
export const sourceOfTruthRoot = v2.sourceOfTruthRoot;
export const apiConfigPath = v2.apiConfigPath;
export const treeConfigPath = v2.treeConfigPath;
export const openApiConfigPath = v2.openApiConfigPath;

export default v2;
