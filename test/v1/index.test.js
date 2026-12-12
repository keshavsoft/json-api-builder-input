import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import inputV1, {
    version,
    inputRoot,
    dataRoot,
    sourceOfTruthRoot,
    apiConfigPath,
    treeConfigPath,
    openApiConfigPath
} from "../../src/v1/index.js";
import { v1 } from "../../src/index.js";

test("V1 exports its versioned paths", () => {
    assert.equal(version, "v1");
    assert.equal(inputV1.version, "v1");
    assert.equal(v1.version, "v1");
    assert.equal(inputRoot, inputV1.inputRoot);
    assert.equal(dataRoot, inputV1.dataRoot);
    assert.equal(sourceOfTruthRoot, inputV1.sourceOfTruthRoot);
});

test("V1 exposes existing input files and directories", () => {
    for (const target of [inputRoot, dataRoot, sourceOfTruthRoot, apiConfigPath, treeConfigPath, openApiConfigPath]) {
        assert.ok(fs.existsSync(target), `Expected path to exist: ${target}`);
    }
});

test("V1 JSON configuration files are valid JSON", () => {
    for (const target of [apiConfigPath, treeConfigPath, openApiConfigPath]) {
        assert.doesNotThrow(() => JSON.parse(fs.readFileSync(target, "utf8")), target);
    }
});

test("V1 paths resolve inside the V1 version directory", () => {
    const here = path.dirname(fileURLToPath(import.meta.url));
    assert.ok(inputRoot.endsWith(path.join("src", "v1")));
    assert.ok(fs.statSync(here).isDirectory());
});
