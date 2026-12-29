import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { STRINGS, t, HI_REVIEW_NEEDED } from "../i18n.js";
import { DESK_HI } from "../desk-hi.js";

const RULES_DIR = new URL("../../rules/", import.meta.url);
const source = readFileSync(new URL("fraud-rules.js", RULES_DIR), "utf8");
const placeholders = (s) => (s.match(/\{\w+\}/g) ?? []).sort();
const numbers = (s) => (s.match(/\d+(?:,\d+)*/g) ?? []).sort();
const HTML = /<\/?[a-z!][^>]*>|&#?\w+;/i;

test("both languages have the same keys", () => {
  assert.deepEqual(Object.keys(STRINGS.hi).sort(), Object.keys(STRINGS.en).sort());
});

test("placeholders match and no string is empty", () => {
  for (const [key, en] of Object.entries(STRINGS.en)) {
    assert.ok(STRINGS.hi[key]?.trim(), key);
    assert.deepEqual(placeholders(STRINGS.hi[key]), placeholders(en), key);
  }
});

test("no string contains HTML", () => {
  const all = [...Object.values(STRINGS.en), ...Object.values(STRINGS.hi), ...Object.entries(DESK_HI).flat()];
  for (const text of all) assert.doesNotMatch(text, HTML);
});

test("every DESK_HI key is a whole string in the rules source", () => {
  for (const key of Object.keys(DESK_HI)) assert.ok(source.includes(JSON.stringify(key)), key);
});

test("amounts, dates and paragraph numbers stay as digits", () => {
  for (const [en, hi] of Object.entries(DESK_HI)) {
    // "Jan" and "June" are words, so only the digits are compared.
    assert.deepEqual(numbers(hi), numbers(en), en);
  }
  for (const [key, en] of Object.entries(STRINGS.en)) assert.deepEqual(numbers(STRINGS.hi[key]), numbers(en), key);
});

test("the review list covers every Hindi key", () => {
  assert.deepEqual([...HI_REVIEW_NEEDED].sort(), Object.keys(STRINGS.hi).sort());
});

test("t() gives Hindi, fills placeholders and the language switch reads English", () => {
  assert.equal(t("hi", "switchLang"), "English");
  assert.match(t("hi", "estimate", { amount: 17000 }), /₹17000/);
  assert.equal(t("fr", "back"), STRINGS.en.back);
});
