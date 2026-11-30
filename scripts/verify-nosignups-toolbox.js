"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const catalog = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "integrations", "no-signups-toolbox.json"), "utf8"));
assert.equal(catalog.schema_version, "1.0");
assert.equal(catalog.source.url, "https://nosignups.net/");
assert.equal(catalog.count, 30);
assert.equal(catalog.tools.length, 30);
const ids = new Set();
for (const tool of catalog.tools) {
  assert.ok(tool.id && !ids.has(tool.id), "tool IDs must be unique");
  ids.add(tool.id);
  assert.match(tool.url, /^https:\/\//);
  assert.match(tool.repository, /^https:\/\/github\.com\//);
  assert.ok(tool.name && tool.description && tool.capability);
  assert.equal(tool.status, "catalogued-not-executable");
  assert.equal(tool.integration_mode, "external-browser-reference");
}
for (const id of ["cyberchef","brouter-web","circuitjs1","kicanvas","python-tutor","cryptpad","subtitle-edit","svg-edit","opencut","method-draw"]) assert.ok(ids.has(id), "missing selected directory entry: " + id);
assert.ok(!ids.has("photopea"), "Photopea was not in the reviewed NoSignups listing");
assert.ok(ids.has("method-draw"), "Method Draw replaces the earlier mistaken Photopea entry");
console.log("nosignups-toolbox: verified 30 unique source-linked reference entries and non-executable status");
