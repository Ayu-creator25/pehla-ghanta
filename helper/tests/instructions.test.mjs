// The assistant must not turn a conditional rule into a promise. Checks the built network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const network = readFileSync(new URL("../pehla_ghanta_helper.network.json", import.meta.url), "utf8");

test("the assistant is told never to say liability is zero", () => {
  assert.match(network, /Never tell (a|the) visitor that their liability is zero/);
});

test("the request to the desk starts with what happened", () => {
  assert.match(network, /Begin every request to the Rules Desk with what happened/);
});

test("the helper keeps the dates and says when a reply was cut off", () => {
  assert.match(network, /Copy every date in the Rules Desk's reply/);
  assert.match(network, /say it was cut off/);
});
