// The fixtures are the contract between the Rules Desk and anything that calls it.
// This test recomputes every fixture with the engine. If it fails, either the engine changed
// (then update the fixtures on purpose and bump ENGINE_VERSION, and tell the other workstreams)
// or the fixture was edited by hand (do not).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { assessCase } from "../fraud-rules.js";

const dir = new URL("../fixtures/", import.meta.url);
const names = JSON.parse(readFileSync(new URL("index.json", dir), "utf8")).cases;

test("the fixture index lists every fixture file", () => {
  const files = readdirSync(dir).filter((f) => f.endsWith(".json") && f !== "index.json").map((f) => f.replace(/\.json$/, "")).sort();
  assert.deepEqual([...names].sort(), files);
});

for (const name of names) {
  test(`fixture ${name} matches the engine`, () => {
    const fx = JSON.parse(readFileSync(new URL(`${name}.json`, dir), "utf8"));
    assert.deepEqual(JSON.parse(JSON.stringify(assessCase(fx.input))), fx.output);
  });
}
