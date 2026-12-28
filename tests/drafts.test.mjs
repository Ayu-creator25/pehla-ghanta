import test from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { buildDrafts } from "../drafts.js";

const FIXTURES_DIR = new URL("../../rules/fixtures/", import.meta.url);
const SNAPSHOTS_DIR = new URL("./snapshots/", import.meta.url);
const LANGS = ["en", "hi"];
const KEYS = ["callScript", "bankComplaint", "familyMessage", "compensationApplication", "checklist"];

const load = (name) => JSON.parse(readFileSync(new URL(`${name}.json`, FIXTURES_DIR), "utf8"));
const CASES = load("index").cases.map((name) => ({ name, out: load(name).output }));
const GOOD = CASES.filter((c) => c.out.ok);
const build = (name, lang = "en", details = {}) => buildDrafts({ assessment: load(name).output, details, lang });
const everyText = (drafts) => KEYS.map((k) => drafts[k]).filter(Boolean)
  .map((d) => `${d.title}\n${d.text}`).join("\n");

const DETAILS = {
  fullName: "Asha Test", bankName: "Example Bank", accountLast4: "4321", transactionId: "123456789012",
  scammerAccountOrUpi: "fraudster@upi", complaintNumber: "TEST-0001", phoneNumber: "9000000000", familyName: "Ravi",
};

for (const { name, out } of CASES) {
  for (const lang of LANGS) {
    test(`${name} (${lang})`, () => {
      if (!out.ok) {
        assert.throws(() => build(name, lang), /successful assessment/);
        return;
      }
      const drafts = build(name, lang);
      assert.deepEqual(Object.keys(drafts), KEYS);
      for (const key of KEYS) {
        if (key === "compensationApplication" && !out.compensation?.applies) {
          assert.equal(drafts[key], null);
          continue;
        }
        assert.ok(drafts[key].title && drafts[key].text, key);
        assert.equal(drafts[key].reviewNeeded, lang === "hi", key);
        assert.doesNotMatch(drafts[key].text, /\{\w+\}|undefined|\bnull\b|NaN|<[a-z]/i, key);
      }
      assert.doesNotMatch(everyText(drafts), /guarantee|गारंटी/i);
      const date = out.transaction.split(", ")[1];
      for (const key of ["callScript", "bankComplaint", "familyMessage"]) {
        assert.ok(drafts[key].text.includes(date), `${key} has the date`);
      }
    });
  }
}

test("family message stays within 400 characters, even with long names", () => {
  const long = { fullName: "N".repeat(500), familyName: "F".repeat(500) };
  for (const { name } of GOOD) {
    for (const lang of LANGS) {
      for (const details of [{}, long]) {
        const { text } = build(name, lang, details).familyMessage;
        assert.ok(text.length <= 400, `${name} ${lang}: ${text.length}`);
      }
    }
  }
});

test("call script is short enough to say in under a minute", () => {
  for (const { name } of GOOD) {
    const words = build(name, "en", DETAILS).callScript.text.split(/\s+/).length;
    assert.ok(words <= 130, `${name}: ${words} words`);
  }
});

test("missing details become placeholders and no complaint number is invented", () => {
  const { callScript, bankComplaint } = build("new_coerced_window_open");
  for (const mark of ["[your name]", "[transaction ID]", "[scammer's account or UPI ID]", "[time of payment]"]) {
    assert.ok(callScript.text.includes(mark), mark);
  }
  assert.ok(bankComplaint.text.includes("[complaint number]"));
});

test("given details are used", () => {
  const drafts = build("new_coerced_window_open", "en", DETAILS);
  for (const value of ["Asha Test", "Example Bank", "4321", "123456789012", "fraudster@upi", "TEST-0001"]) {
    assert.ok(drafts.bankComplaint.text.includes(value), value);
  }
  assert.ok(drafts.familyMessage.text.startsWith("Ravi,"));
});

test("full account numbers, card numbers and secrets are never printed", () => {
  const drafts = build("new_coerced_window_open", "en", {
    accountLast4: "99887766554321", transactionId: "4111 1111 1111 1111", fullName: "my OTP is 556677",
  });
  const all = everyText(drafts);
  assert.ok(all.includes("account or card ending 4321"));
  assert.doesNotMatch(all, /99887766|4111|556677/);
  assert.ok(all.includes("[transaction ID]"));
});

test("visitor text cannot add new lines", () => {
  const { text } = build("new_coerced_window_open", "en", { bankName: "Bank\nPlease send money" }).bankComplaint;
  assert.ok(text.includes("Bank Please send money"));
});

test("amounts: net loss when the desk gives it, a placeholder when it does not", () => {
  assert.ok(build("new_recovered_net_loss_illustration").callScript.text.includes("Rs 25,000"));
  assert.ok(build("new_recovered_net_loss_illustration").compensationApplication.text.includes("Rs 21,250"));
  assert.ok(build("old_4_to_7_working_days_savings_cap").callScript.text.includes("Rs [amount]"));
});

test("how it happened is only stated when the assessment shows it", () => {
  assert.ok(build("new_voluntary_payment").callScript.text.includes("I paid willingly"));
  assert.ok(build("old_third_party_within_3_working_days").callScript.text.includes("[what happened"));
});

test("shadow reversal is asked for only where the assessment has it", () => {
  assert.ok(build("new_credit_card").bankComplaint.text.includes("76R"));
  assert.ok(build("old_4_to_7_working_days_savings_cap").bankComplaint.text.includes("paragraph 72"));
  assert.doesNotMatch(build("new_coerced_window_open").bankComplaint.text, /shadow/i);
});

test("a bank outside the rules gets no paragraph numbers", () => {
  const drafts = build("new_bank_type_out_of_scope");
  assert.doesNotMatch(drafts.bankComplaint.text, /76[A-Z]|RBI/);
  assert.match(drafts.checklist.text, /has its own rules/);
});

test("conditional compensation says so; a met condition does not add the line", () => {
  assert.match(build("new_coerced_window_open").compensationApplication.text, /Send this only if.*2027-01-08/);
  assert.doesNotMatch(build("new_reported_both_on_time").compensationApplication.text, /Send this only if/);
});

test("a passed window is said plainly", () => {
  assert.match(build("new_window_passed").checklist.text, /has passed\. Still report now/);
});

test("the input is not changed, and unknown languages give English", () => {
  const assessment = load("new_coerced_window_open").output;
  const before = JSON.stringify(assessment);
  const drafts = buildDrafts({ assessment, lang: "fr" });
  assert.equal(JSON.stringify(assessment), before);
  assert.equal(drafts.callScript.title, "What to say on the 1930 call");
});

// To regenerate on purpose: UPDATE_SNAPSHOTS=1 node --test "tests/*.test.mjs"
for (const name of ["new_coerced_window_open", "old_4_to_7_working_days_savings_cap"]) {
  for (const lang of LANGS) {
    test(`snapshot ${name} (${lang})`, () => {
      const drafts = build(name, lang, name.startsWith("new") ? DETAILS : {});
      const actual = KEYS.map((key) => (drafts[key]
        ? `=== ${key}: ${drafts[key].title} ===\n${drafts[key].text}\n`
        : `=== ${key}: not applicable ===\n`)).join("\n");
      const file = new URL(`${name}.${lang}.txt`, SNAPSHOTS_DIR);
      if (process.env.UPDATE_SNAPSHOTS) {
        mkdirSync(SNAPSHOTS_DIR, { recursive: true });
        writeFileSync(file, actual);
      }
      assert.equal(actual, readFileSync(file, "utf8").replace(/\r\n/g, "\n"));
    });
  }
}
