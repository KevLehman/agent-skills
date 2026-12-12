const assert = require("node:assert/strict");
const test = require("node:test");
const { inventory } = require("./inventory.cjs");

test("reports availability without returning private transport or plugin settings", () => {
  const report = inventory(section => section === "mcp" ? [
    { name: "local", enabled: true, transport: { type: "stdio", command: process.execPath, env: { key: "private" } } },
    { name: "remote", enabled: true, transport: { type: "streamable_http", url: "private" } },
  ] : { installed: [{ pluginId: "sample@mine", version: "1", enabled: true, source: "private" }] });
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.servers.map(s => s.executableAvailable), [true, null]);
  assert.equal(report.plugins[0].pluginId, "sample@mine");
  assert.doesNotMatch(JSON.stringify(report), /private/);
});

test("keeps partial results and hides raw errors", () => {
  const report = inventory(section => {
    if (section === "plugin") throw Error("private");
    return [{ name: "missing", enabled: true, transport: { type: "stdio", command: __filename + "/absent" } }];
  });
  assert.equal(report.servers[0].executableAvailable, false);
  assert.deepEqual(report.errors, ["Plugin inventory unavailable"]);
});
