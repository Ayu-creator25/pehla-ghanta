import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { RulesDeskClient } from "../flow.js";

const fixture = (name) => JSON.parse(readFileSync(new URL(`../../rules/fixtures/${name}.json`, import.meta.url)));
function fake(reply, log) {
  return () => ({
    connect: async () => log.push("connect"),
    request: async (type, body) => { log.push(body.args); if (reply instanceof Error) throw reply; return reply; },
    dispose: () => log.push("dispose"),
  });
}
const input = { txnDate: "2027-01-03", amountInr: 20000, bankType: "commercial", scenario: "coerced" };

test("nothing is sent without consent", async () => {
  const log = [];
  await assert.rejects(new RulesDeskClient(null, fake({}, log)).assess(input, false));
  assert.deepEqual(log, []);
});

test("only case fields leave the page, never names or today", async () => {
  const log = [];
  const reply = { ok: true, deadlines: [], actions: [] };
  await new RulesDeskClient(null, fake(reply, log)).assess({ ...input, fullName: "A", today: "2020-01-01", recoveredInr: "" }, true);
  assert.deepEqual(log, ["connect", input, "dispose"]);
});

test("a refusal comes back, a timeout or odd reply throws, the bridge is closed", async () => {
  const refusal = fixture("refusal_future_date").output ?? fixture("refusal_future_date");
  assert.equal((await new RulesDeskClient(null, fake(refusal, [])).assess(input, true)).ok, false);
  for (const bad of [new Error("timed out"), { hello: 1 }]) {
    const log = [];
    await assert.rejects(new RulesDeskClient(null, fake(bad, log)).assess(input, true));
    assert.equal(log.at(-1), "dispose");
  }
});
