// Checks the Rules Desk's page object, its actions, its bridge and its published files.
// Run: node --test "tests/*.test.mjs"   (Node 22 does not accept a bare folder.)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { App } from "../script.js";
import { registerActions as registerPage } from "../site-actions.js";
import { registerActions as registerBridge } from "../bridge/bridge-actions.js";
import { AssistantMount } from "../site.js";
import { assessCase } from "../fraud-rules.js";
import { ActionRegistry, checkSchema, validateData } from "../runtime/actions.js";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const manifest = JSON.parse(read("agent-manifest.json"));
const network = JSON.parse(read("pehla_ghanta_rules.network.json"));
const collect = (register) => { const defs = []; register({ register: (d) => defs.push(d) }); return defs; };
const CASE = { txnDate: "2027-01-03", amountInr: 20000, bankType: "commercial", scenario: "coerced" };

App.fixedToday = "2027-01-04";

test("the page's actions are exactly the manifest's agentTools, and all only read", () => {
  const defs = collect(registerPage);
  assert.deepEqual(defs.map((d) => d.name).sort(), [...manifest.actions.agentTools].sort());
  for (const d of defs) {
    assert.equal(d.effect, "read", `${d.name} must be a read`);
    assert.ok(d.description.length > 40 && !d.description.includes("TODO"));
    assert.equal(d.inputSchema.type, "object");
  }
});

test("the bridge shares the same reads with every site, and nothing that writes", () => {
  const defs = collect(registerBridge);
  assert.deepEqual(defs.map((d) => d.name).sort(), [...manifest.actions.agentTools].sort());
  for (const d of defs) {
    assert.equal(d.effect, "read");
    assert.equal(d.availability, "bridge");
    assert.deepEqual(d.callerOrigins, ["*"]);
  }
});

test("assess_case uses the site's clock: a caller cannot set today's date", () => {
  const def = collect(registerPage).find((d) => d.name === "assess_case");
  assert.ok(!("today" in def.inputSchema.properties));
  assert.equal(def.inputSchema.additionalProperties, false);
  const sneaky = def.execute({ ...CASE, today: "2026-01-01" });
  assert.equal(sneaky.today, "Monday, 2027-01-04");
});

test("the page action and the bridge action give the same answer as the engine", () => {
  const page = collect(registerPage).find((d) => d.name === "assess_case").execute(CASE);
  const bridge = collect(registerBridge).find((d) => d.name === "assess_case").execute(CASE);
  assert.deepEqual(page, bridge);
  assert.deepEqual(page, assessCase({ ...CASE, today: "2027-01-04" }));
  assert.equal(page.deadlines[0].date, "2027-01-08");
  assert.equal(page.compensation.estimateInr, 17000); // the window is open, so it holds if the visitor reports in time
  assert.equal(page.compensation.conditionalOnReporting, true);
});

test("bad input is refused with a reason and a field, and the desk stays unchanged", () => {
  const def = collect(registerPage).find((d) => d.name === "assess_case");
  const r = def.execute({ ...CASE, txnDate: "2027-02-31" });
  assert.equal(r.ok, false);
  assert.equal(r.field, "txnDate");
  assert.equal(def.execute(CASE).ok, true);
});

test("every enum in the schema is accepted by the engine", () => {
  const def = collect(registerPage).find((d) => d.name === "assess_case");
  const props = def.inputSchema.properties;
  for (const bankType of props.bankType.enum) for (const scenario of props.scenario.enum) {
    assert.equal(def.execute({ ...CASE, bankType, scenario }).ok, true, `${bankType} ${scenario}`);
  }
  for (const accountKind of props.accountKind.enum) {
    assert.equal(def.execute({ ...CASE, accountKind }).ok, true, accountKind);
  }
});

test("reporting steps say which steps are in the RBI text and which need checking", () => {
  const steps = App.page.steps();
  assert.ok(steps.steps.some((s) => s.id === "helpline_1930" && s.basis === "rbi_text"));
  assert.ok(steps.steps.some((s) => s.basis === "secondary"));
  assert.equal(steps.helpline, "1930");
});

test("the network gives the front agent only this desk's three tools and no partner", () => {
  const front = network.tools.find((t) => t.name === "rules_desk_assistant");
  assert.deepEqual([...front.tools].sort(), ["website_assess_case", "website_get_reporting_steps", "website_get_rules_summary"]);
  assert.deepEqual(manifest.allowed_peers, []);
  const rules = network.commondefs.replacement_strings.grounding_rules;
  assert.ok(front.instructions.includes("{grounding_rules}"));
  assert.ok(rules.includes("Never ask for OTPs, PINs"));
  assert.ok(rules.includes("Never work out dates"));
  assert.ok(rules.includes("Never promise a refund"));
});

test("the page, the greeting and the dialogs have no TODO, and the assistant mount is in place", () => {
  const html = read("index.html");
  assert.ok(!html.includes("TODO"));
  for (const id of ["case-form", "result", "agent-app", "assistant-status", "assistant-heading"]) assert.ok(html.includes(`id="${id}"`), id);
  assert.ok(!AssistantMount.GREETING.includes("TODO"));
  assert.deepEqual(AssistantMount.DIALOGS, {});
  assert.ok(html.includes("Do not type OTPs"), "the page warns not to type secrets");
});

test("the page script does no network call and writes no HTML from data", () => {
  const src = read("script.js") + read("fraud-rules.js") + read("reporting-steps.js");
  assert.ok(!/\bfetch\(|XMLHttpRequest|innerHTML|localStorage|sessionStorage|document\.cookie/.test(src));
});

test("a demo date in the address sets today, and a bad one is ignored", () => {
  const saved = App.fixedToday;
  App.fixedToday = null;
  globalThis.location = { search: "?today=2027-01-04" };
  assert.equal(App.today(), "2027-01-04");
  globalThis.location = { search: "?today=tomorrow" };
  assert.match(App.today(), /^\d{4}-\d{2}-\d{2}$/);
  assert.notEqual(App.today(), "tomorrow");
  delete globalThis.location;
  App.fixedToday = saved;
});

test("every action schema passes the runtime's own schema check and validates real input", () => {
  for (const register of [registerPage, registerBridge]) {
    for (const d of collect(register)) {
      assert.doesNotThrow(() => checkSchema(d.inputSchema), `${d.name}: the runtime would refuse this schema and the assistant would not load`);
    }
  }
  const def = collect(registerPage).find((d) => d.name === "assess_case");
  assert.doesNotThrow(() => validateData(def.inputSchema, CASE));
  assert.throws(() => validateData(def.inputSchema, { ...CASE, txnDate: "03/01/2027" }));
  assert.throws(() => validateData(def.inputSchema, { ...CASE, bankType: "hacked" }));
  assert.throws(() => validateData(def.inputSchema, { amountInr: 5 }));
});

test("the real runtime registry accepts every page and bridge action, and runs them", async () => {
  const scope = { base: "http://127.0.0.1:8090/", network: "pehla_ghanta_rules" };
  const refs = [];
  // The page and the bridge frame are separate registries in the browser, so use one each.
  const pageRegistry = new ActionRegistry();
  for (const d of collect(registerPage)) refs.push(pageRegistry.register(scope, d));
  const bridgeRegistry = new ActionRegistry();
  for (const d of collect(registerBridge)) refs.push(bridgeRegistry.register(scope, d));
  assert.equal(refs.length, 6);
  const entry = [...bridgeRegistry.entries.values()].find((e) => e.name === "assess_case");
  assert.equal(entry.availability, "bridge");
  assert.deepEqual(entry.callerOrigins, ["*"]);
  const out = await entry.execute(CASE);
  assert.equal(out.ok, true);
  assert.equal(out.deadlines[0].date, "2027-01-08");
});

test("the page names no bank (contest video rule)", async () => {
  const { readFileSync } = await import("node:fs");
  assert.doesNotMatch(readFileSync(new URL("../index.html", import.meta.url), "utf8"), /SBI|HDFC|ICICI/);
});
