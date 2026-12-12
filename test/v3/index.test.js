import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import input, { version, inputRoot, dataRoot, sourceOfTruthRoot, apiConfigPath, treeConfigPath, openApiConfigPath } from "../../src/v3/index.js";
import rootInput from "../../src/index.js";

test("V3 exports its versioned input contract", () => {
  assert.equal(version, "v3");
  assert.equal(input.version, "v3");
  assert.equal(inputRoot, input.inputRoot);
  assert.equal(dataRoot, input.dataRoot);
  assert.equal(sourceOfTruthRoot, input.sourceOfTruthRoot);
  if ("v3" === "v3") assert.equal(rootInput.version, "v3");
});

test("V3 exposes all declared input files", () => {
  for (const target of [inputRoot, dataRoot, sourceOfTruthRoot, apiConfigPath, treeConfigPath, openApiConfigPath]) {
    assert.ok(fs.existsSync(target), `Missing input path: ${target}`);
  }
  for (const target of [apiConfigPath, treeConfigPath, openApiConfigPath]) {
    assert.doesNotThrow(() => JSON.parse(fs.readFileSync(target, "utf8")), target);
  }
});
