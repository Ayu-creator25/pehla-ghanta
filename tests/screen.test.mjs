import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildDrafts } from "../drafts.js";
import { draftDetails, niceDate } from "../flow.js";

const load = (name) => {
  const data = JSON.parse(readFileSync(new URL(`../../rules/fixtures/${name}.json`, import.meta.url)));
  return data.output ?? data;
};
const sent = { txnDate: "2026-12-01", amountInr: 125000, bankType: "commercial", scenario: "stolen_credentials" };

test("amount and what happened are filled, under old rules too", () => {
  const made = buildDrafts({ assessment: load("old_4_to_7_working_days_savings_cap"), details: draftDetails(sent, {}) });
  assert.match(made.callScript.text, /Rs 1,25,000/);
  assert.match(made.bankComplaint.text, /without my approval/);
  assert.doesNotMatch(made.callScript.text, /\[amount\]|\[what happened/);
  assert.equal(made.compensationApplication, null);
});

test("'unsure' and a bad amount keep the placeholders", () => {
  const assessment = load("old_4_to_7_working_days_savings_cap");
  const text = buildDrafts({ assessment, details: { amountInr: -5, scenario: "unsure" } }).callScript.text;
  assert.match(text, /\[amount\]/);
  assert.match(text, /\[what happened/);
});

test("the compensation form gets the amount paid", () => {
  const made = buildDrafts({ assessment: load("new_coerced_window_open"), details: { amountInr: 20000 } });
  assert.match(made.compensationApplication.text, /Amount of payment: Rs 20,000/);
});

test("dates read as words", () => assert.equal(niceDate("2027-01-08"), "8 January 2027"));

test("no digit sits right before a Hindi full stop (\"4।\" reads like 41)", async () => {
  const { t } = await import("../i18n.js");
  const made = buildDrafts({ assessment: load("new_coerced_window_open"), details: { amountInr: 20000 }, lang: "hi" });
  const texts = [t("hi", "days", { date: "8", weekday: "x", days: 4 }), t("hi", "estimate", { amount: "17,000" }),
    ...Object.values(made).filter(Boolean).map((draft) => draft.text)];
  for (const text of texts) assert.doesNotMatch(text, /\d।/);
});

test("compensation text is not passed off as the bank's form", () => {
  const text = buildDrafts({ assessment: load("new_coerced_window_open"), details: {} }).compensationApplication.text;
  assert.match(text, /NOT the bank's form/);
  assert.match(text, /false or repeated/);
});

test("a note is shown once, and not when it is already under the headline", async () => {
  const { notes } = await import("../lang.js");
  const r = { scope: { note: "A" }, verdict: { detail: "A" }, warnings: ["A", "B"], assumptions: ["B", "C"] };
  assert.deepEqual(notes(r), ["B", "C"]);
});

test("the top card does not lead with zero liability under the old rules", async () => {
  const { dueCard } = await import("../lang.js");
  const [first] = load("old_third_party_within_3_working_days").deadlines;
  for (const lang of ["en", "hi"]) {
    const card = dueCard(lang, first);
    assert.doesNotMatch(card.title, /zero|liability/i);
    assert.equal(card.lines.length, 2);
  }
  assert.equal(dueCard("en", first).title, "Report to your bank now");
  assert.match(dueCard("en", first).lines[1], /third-party breach/);
});

test("the top card for the new rules is unchanged", async () => {
  const { dueCard } = await import("../lang.js");
  const [first] = load("new_coerced_window_open").deadlines;
  const card = dueCard("en", first);
  assert.equal(card.title, first.label);
  assert.equal(card.lines.length, 1);
});

test("every line on the consent card says what it answers", async () => {
  const { consentLines } = await import("../lang.js");
  const answers = { txnDate: "2026-12-29", amountInr: 20000, bankType: "unsure", scenario: "unsure" };
  const lines = consentLines("en", answers);
  assert.equal(lines[2], "Your bank: I am not sure");
  assert.equal(lines[3], "What happened: I am not sure");
  assert.ok(consentLines("hi", answers).every((line) => line.includes(": ")));
});

test("no bank's name is shown on screen (contest video rule)", async () => {
  const { STRINGS } = await import("../i18n.js");
  assert.doesNotMatch(JSON.stringify(STRINGS), /SBI|HDFC|ICICI/);
});
