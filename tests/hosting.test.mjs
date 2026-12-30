// Checks the _headers file that the static host reads. It cannot check the live host.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const site = new URL("../", import.meta.url);
const text = readFileSync(new URL("_headers", site), "utf8");
const rules = new Map();
let path = "";
for (const line of text.split(/\r?\n/).filter((l) => l.trim())) {
  if (line.startsWith("/")) {
    path = line.trim();
    assert.ok(!rules.has(path), `path listed twice (the host would join the values): ${path}`);
    rules.set(path, []);
  } else rules.get(path).push(line.trim());
}

test("every public network file can be read by other sites", () => {
  const files = readdirSync(site).filter((f) => f.endsWith(".network.json"));
  assert.equal(files.length, 1);
  files.push("agent-manifest.json", "links.json", "agent-mcp.json");
  files.push(...readdirSync(new URL(".well-known/", site)).map((f) => `.well-known/${f}`));
  for (const f of files) assert.deepEqual(rules.get(`/${f}`), ["Access-Control-Allow-Origin: *"], f);
});

test("every listed path is a real file", () => {
  for (const p of rules.keys()) assert.ok(existsSync(new URL(`.${p}`, site)), p);
});

test("the bridge page stays frameable", () => {
  assert.doesNotMatch(text, /X-Frame-Options|frame-ancestors/i);
});

test("the sandbox worker is locked down", () => {
  assert.match(rules.get("/runtime/sandbox-worker.js").join(), /default-src 'none'.*connect-src 'none'/);
});

test("the Helper points at one public https Rules Desk everywhere", () => {
  const read = (f) => readFileSync(new URL(f, site), "utf8");
  const desk = /export const DESK = "([^"]+)"/.exec(read("flow.js"))[1];
  assert.match(desk, /^https:\/\/[^/]+$/);
  assert.ok(JSON.parse(read("agent-manifest.json")).allowed_peers.includes(desk), "allowed_peers");
  for (const f of ["pehla_ghanta_helper.hocon", "pehla_ghanta_helper.network.json"]) {
    assert.ok(read(f).includes(`${desk}/pehla_ghanta_rules`), f);
    assert.doesNotMatch(read(f), /127\.0\.0\.1|localhost/, f);
  }
});
