import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import inputV4 from "../../src/v4/index.js";

test("V4 exposes the shared app, routes and endpoints templates", () => {
  assert.equal(inputV4.version, "v4");
  assert.ok(inputV4.templates.appJson);
  assert.ok(inputV4.templates.routesJson);
  assert.ok(inputV4.templates.endPointsJson);
  assert.ok(fs.existsSync(inputV4.treeConfigPath));
  assert.ok(fs.existsSync(inputV4.openApiConfigPath));
  assert.ok(fs.existsSync(new URL("../../src/v4/source-of-truth/templates/app.json", import.meta.url)));
  assert.equal(inputV4.templates.appJson.type, "Program");
});
