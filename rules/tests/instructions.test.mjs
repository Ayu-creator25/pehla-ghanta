// The assistant must not turn a conditional rule into a promise. Checks the built network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const network = readFileSync(new URL("../pehla_ghanta_rules.network.json", import.meta.url), "utf8");

test("the assistant is told never to say liability is zero", () => {
  assert.match(network, /Never tell (a|the) visitor that their liability is zero/);
});

test("the desk does not guess how it happened", () => {
  assert.match(network, /Never guess stolen_credentials/);
  assert.match(network, /result\.verdict\.headline/);
});

test("the desk puts the dates first and stays short", () => {
  assert.match(network, /Put the deadlines straight after the headline/);
});
