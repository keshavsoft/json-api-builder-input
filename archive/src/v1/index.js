import path from "node:path";
import { fileURLToPath } from "node:url";

const versionRoot = path.dirname(fileURLToPath(import.meta.url));

const v1 = Object.freeze({
  version: "v1",
  inputRoot: versionRoot,
  dataRoot: path.join(versionRoot, "data"),
  sourceOfTruthRoot: path.join(versionRoot, "source-of-truth"),
  apiConfigPath: path.join(versionRoot, "api.json"),
  treeConfigPath: path.join(versionRoot, "source-of-truth", "tree.json"),
  openApiConfigPath: path.join(versionRoot, "source-of-truth", "openapi.json")
});

export const version = v1.version;
export const inputRoot = v1.inputRoot;
export const dataRoot = v1.dataRoot;
export const sourceOfTruthRoot = v1.sourceOfTruthRoot;
export const apiConfigPath = v1.apiConfigPath;
export const treeConfigPath = v1.treeConfigPath;
export const openApiConfigPath = v1.openApiConfigPath;

export default v1;
