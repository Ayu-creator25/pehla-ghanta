// Runs script.js on a tiny stand-in page: the whole flow, switching language on the way.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

class Node_ {
  children = []; dataset = {}; textContent = "";
  append(...n) { this.children.push(...n); }
  replaceChildren(...n) { this.children = n; }
  focus() {}
  scrollIntoView() {}
  *all() { for (const c of this.children) { yield c; if (c.all) yield* c.all(); } }
}
const app = new Node_(), switcher = new Node_();
const find = (test_) => [...app.all()].find(test_);
globalThis.document = {
  documentElement: {},
  createElement: (tag) => Object.assign(new Node_(), { tag }),
  querySelector: (q) => ({ "#app": app, "#lang": switcher, "#app form": find((n) => n.tag === "form") })[q],
  querySelectorAll: () => [],
};
globalThis.location = { search: "" };
globalThis.FormData = class { constructor(form) { return [...form.all()].filter((n) => n.name).map((n) => [n.name, n.value]); } };

const fixture = JSON.parse(readFileSync(new URL("../../rules/fixtures/new_coerced_window_open.json", import.meta.url)));
const { desk } = await import("../script.js");
desk.assess = async () => fixture.output ?? fixture;

const press = async (text) => { await find((n) => n.tag === "button" && n.textContent === text).onclick(); };
const input = (name) => find((n) => n.name === name);
const submit = () => find((n) => n.tag === "form").onsubmit({ preventDefault() {} });
const words = () => [...app.all()].map((n) => n.textContent).join("\n");

test("switching keeps typed words and shows Hindi", async () => {
  await press("I already lost money");
  input("txnDate").value = "2027-01-03";
  input("amountInr").value = "20000";
  switcher.onclick();
  assert.equal(document.documentElement.lang, "hi");
  assert.equal(input("amountInr").value, "20000");
  submit();
  await press("मैं सहमत हूँ");
  assert.match(words(), /8 जनवरी 2027 \(शुक्रवार\)/);
  assert.match(words(), /नए नियमों में/);
  assert.match(words(), /शिकायत करें। /);
  const at = (test_) => [...app.all()].findIndex(test_);
  const call = find((n) => n.href === "tel:1930");
  assert.ok(call, "a button that dials 1930");
  assert.ok(at((n) => n.textContent === "अभी ये 3 काम करें") < at((n) => /नए नियमों में/.test(n.textContent)), "steps come before the rules");
  const why = find((n) => n.tag === "details");
  assert.ok([...why.all()].some((n) => /पैरा|\(4\(15A\)\)|4\(15A\)/.test(n.textContent)), "paragraph numbers are folded under Why");
  assert.ok(![...why.all()].some((n) => /₹17,000/.test(n.textContent)) && /₹17,000/.test(words()), "the estimate stays in view");
  await press("तैयार संदेश");
  input("fullName").value = "Test Person";
  switcher.onclick();
  assert.equal(input("fullName").value, "Test Person");
  submit();
  assert.match(words(), /Hello, I want to report/);
  switcher.onclick();
  assert.ok([...app.all()].some((n) => n.tag === "pre" && /[\u0900-\u097F]/.test(n.textContent) && n.textContent.includes("Test Person")));
});
