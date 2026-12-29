import test from "node:test";
import assert from "node:assert/strict";
import v23 from "../../src/index.js";

test("v23 exposes symmetric hono and node CRUD templates", () => {
  assert.equal(v23.version, "v23");
  assert.deepEqual(Object.keys(v23.templates.crud).sort(), ["hono", "node"]);
  assert.deepEqual(Object.keys(v23.templates.crud.node).sort(), ["create", "delete", "read", "update"]);
  assert.deepEqual(Object.keys(v23.templates.crud.hono).sort(), [
    "create",
    "createAndRedirect",
    "delete",
    "read",
    "update"
  ]);
});

test("v23 exposes strictly separated hono and node app templates and starterFiles", () => {
  assert.deepEqual(Object.keys(v23.templates.app).sort(), ["hono", "node"]);
  assert.equal(v23.templates.app.hono.simple.type, "Program");
  assert.equal(v23.templates.app.node.simple.type, "Program");
  assert.equal(v23.templates.app.simple, undefined);

  assert.deepEqual(Object.keys(v23.files).sort(), ["hono", "node"]);
  assert.deepEqual(Object.keys(v23.files.hono).sort(), [".env", ".env.local", "README.md", "package.json"]);
  assert.deepEqual(Object.keys(v23.files.node).sort(), [".env", ".env.local", "README.md", "package.json"]);
  assert.ok(v23.files.hono["package.json"].dependencies.hono);
  assert.deepEqual(v23.files.node["package.json"].dependencies, {});
  assert.match(v23.files.node["README.md"], /my-node-json-api/);
  assert.match(v23.files.hono["README.md"], /my-hono-json-api/);
});
