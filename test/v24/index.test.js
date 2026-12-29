import test from "node:test";
import assert from "node:assert/strict";
import v24 from "../../src/index.js";

test("v24 exports declarative steps for hono and node", () => {
  assert.equal(v24.version, "v24");
  assert.deepEqual(Object.keys(v24.steps).sort(), ["hono", "node"]);
  assert.deepEqual(v24.steps.hono.map((s) => s.id), ["init", "crud", "hook", "public", "install"]);
  assert.deepEqual(v24.steps.node.map((s) => s.id), ["init", "crud", "hook", "public"]);
  assert.ok(v24.steps.hono[0].args.includes("hono"));
  assert.ok(v24.steps.node[0].args.includes("node"));
});

test("v24 keeps symmetric starterFiles and templates", () => {
  assert.deepEqual(Object.keys(v24.files).sort(), ["hono", "node"]);
  assert.deepEqual(Object.keys(v24.templates.app).sort(), ["hono", "node"]);
  assert.deepEqual(Object.keys(v24.templates.crud).sort(), ["hono", "node"]);
});
