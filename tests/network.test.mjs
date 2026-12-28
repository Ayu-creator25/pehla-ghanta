import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DESK } from "../flow.js";
import { registerActions } from "../bridge/bridge-actions.js";
import { checkSchema } from "../runtime/actions.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the network calls only the Rules Desk the page calls", () => {
  assert.ok(read("pehla_ghanta_helper.hocon").includes(`"${DESK}/pehla_ghanta_rules"`));
  assert.deepEqual(JSON.parse(read("agent-manifest.json")).allowed_peers, [DESK]);
});

test("the one action is a read with a schema the runtime accepts", () => {
  const found = [];
  registerActions({ register: (action) => found.push(action) });
  assert.deepEqual(found.map((a) => [a.name, a.effect]), [["get_emergency_steps", "read"]]);
  checkSchema(found[0].inputSchema);
});
