import { test } from "node:test";
import assert from "node:assert/strict";
import { canSpeak, hush, readAloud } from "../speak.js";

function fake(voices) {
  const said = [];
  return {
    said,
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    speechSynthesis: { getVoices: () => voices, speak: (u) => said.push(u), cancel: () => said.push("cancel") },
  };
}

test("no speech support: the page can hide the button", () => {
  assert.equal(canSpeak({}), false);
  assert.doesNotThrow(() => hush({}));
});

test("reads every line in Hindi, says 1930 digit by digit and reports the end", () => {
  const win = fake([{ lang: "en_US" }, { lang: "hi_IN" }]);
  let ended = false;
  assert.equal(readAloud(["1930 पर कॉल करें।", "सबूत संभालें।"], "hi", () => { ended = true; }, win), true);
  const parts = win.said.filter((x) => x !== "cancel");
  assert.equal(parts.length, 2);
  assert.match(parts[0].text, /^1 9 3 0 /);
  assert.equal(parts[0].voice.lang, "hi_IN");
  parts[1].onend();
  assert.ok(ended);
});

test("says so when the device has no voice for the language", () => {
  const win = fake([{ lang: "en-US" }]);
  assert.equal(readAloud(["x"], "hi", () => {}, win), false);
  assert.equal(win.said.length, 0);
});

test("still tries when the voice list has not loaded yet", () => {
  assert.equal(readAloud(["x"], "en", () => {}, fake([])), true);
});
