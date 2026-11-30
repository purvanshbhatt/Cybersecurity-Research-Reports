// Run with: npm test
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const server = fileURLToPath(new URL("./server.mjs", import.meta.url));
const pluginsDir = fileURLToPath(new URL("../plugins/", import.meta.url));
const skillCount = readdirSync(pluginsDir)
  .flatMap((p) => (existsSync(`${pluginsDir}${p}/skills`) ? readdirSync(`${pluginsDir}${p}/skills`) : []))
  .length;

// Send raw lines to a fresh server and return its replies keyed by id.
async function exchange(lines) {
  const child = spawn(process.execPath, [server]);
  let out = "";
  child.stdout.on("data", (d) => (out += d));
  child.stdin.end(`${lines.map((l) => (typeof l === "string" ? l : JSON.stringify({ jsonrpc: "2.0", ...l }))).join("\n")}\n`);
  await new Promise((resolve) => child.on("close", resolve));
  return new Map(out.trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)).map((r) => [r.id, r]));
}

test("serves every skill as a tool result and a prompt", async () => {
  const r = await exchange([
    { id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "0" } } },
    { method: "notifications/initialized" },
    { id: 2, method: "tools/list" },
    { id: 3, method: "tools/call", params: { name: "list_skills", arguments: {} } },
    { id: 4, method: "tools/call", params: { name: "list_skills", arguments: { query: "phishing" } } },
    { id: 5, method: "tools/call", params: { name: "get_skill", arguments: { name: "incident-response" } } },
    { id: 6, method: "tools/call", params: { name: "get_skill", arguments: { name: "nope" } } },
    { id: 7, method: "prompts/list" },
    { id: 8, method: "prompts/get", params: { name: "threat-modeling", arguments: { task: "Model our login API" } } },
  ]);
  assert.equal(r.size, 8, "the notification must not get a reply");
  assert.equal(r.get(1).result.protocolVersion, "2025-06-18");
  assert.deepEqual(r.get(2).result.tools.map((t) => t.name), ["list_skills", "get_skill"]);
  assert.equal(r.get(3).result.content[0].text.split("\n").length, skillCount);
  assert.match(r.get(4).result.content[0].text, /it-ticket-resolution/);
  assert.match(r.get(5).result.content[0].text, /^---\nname: incident-response\n/);
  assert.equal(r.get(6).result.isError, true);
  assert.equal(r.get(7).result.prompts.length, skillCount);
  assert.match(r.get(8).result.messages[0].content.text, /Task: Model our login API$/);
});

test("returns JSON-RPC errors for bad input", async () => {
  const r = await exchange([
    "{not json",
    { id: 1, method: "initialize", params: { protocolVersion: "1999-01-01" } },
    { id: 2, method: "resources/list" },
    { id: 3, method: "tools/call", params: { name: "rm_rf", arguments: {} } },
    { id: 4, method: "prompts/get", params: { name: "nope" } },
  ]);
  assert.equal(r.get(null).error.code, -32700);
  assert.equal(r.get(1).result.protocolVersion, "2025-11-25");
  assert.equal(r.get(2).error.code, -32601);
  assert.equal(r.get(3).error.code, -32602);
  assert.equal(r.get(4).error.code, -32602);
});
