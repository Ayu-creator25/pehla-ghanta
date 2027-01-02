// The Helper's screens. Text is always set as text, never HTML.
import { RulesDeskClient, DESK, DETAIL_KEYS, draftDetails } from "./flow.js";
import { buildDrafts } from "./drafts.js";
import { t } from "./i18n.js";
import { canSpeak, hush, readAloud } from "./speak.js";
import { deskText, actionText, notes, dueCard, consentLines } from "./lang.js";

let lang = "en";
let current = () => start(); // redraws the screen in view, for the language switch
let drafted = false;
const T = (key, vars) => t(lang, key, vars);
const D = (text) => deskText(lang, text);
const pinned = /^\d{4}-\d{2}-\d{2}$/.exec(new URLSearchParams(location.search).get("today"))?.[0] ?? null;
export const desk = new RulesDeskClient(pinned);
const typed = {}; // stays in this browser
const answers = { bankType: "commercial", scenario: "coerced" };

function el(tag, text, props = {}) {
  const node = Object.assign(document.createElement(tag), props);
  if (text) node.textContent = text;
  return node;
}
const button = (key, onclick, className = "") => el("button", T(key), { type: "button", onclick, className });
const list = (items) => { const ul = el("ul"); ul.append(...items.map((i) => el("li", i))); return ul; };

const callLink = () => el("a", T("callButton"), { href: "tel:1930", className: "big call" });

/** A Listen / Stop button, or nothing if this browser cannot speak. */
function listen(lines) {
  if (!canSpeak()) return [];
  const note = el("p", "", { role: "status" });
  let turn = 0;
  const node = button("listen", () => {
    const mine = ++turn;
    if (node.textContent === T("stop")) {
      hush();
      node.textContent = T("listen");
    } else if (readAloud(lines, lang, () => { if (mine === turn) node.textContent = T("listen"); })) {
      node.textContent = T("stop");
    } else note.textContent = T("noVoice");
  }, "big listen");
  return [node, note];
}

function show(...nodes) {
  hush();
  const app = document.querySelector("#app");
  app.replaceChildren(...nodes);
  app.focus();
}

function start() {
  current = start;
  show(button("lost", () => form(), "big"), button("call", () => safety("safeCall"), "big"), button("otp", () => safety("safeOtp"), "big"));
}

function safety(key) {
  current = () => safety(key);
  show(el("h2", T(key)), ...listen([T(key)]), button("left", () => form(), "big"), callLink(), button("back", start));
}

function field(labelKey, name, control) {
  const label = el("label", T(labelKey));
  control.name = name;
  control.required = true;
  control.value = answers[name] ?? "";
  label.append(control);
  return label;
}

function select(keys) {
  const node = el("select");
  node.append(...keys.map((value) => el("option", T(value), { value })));
  return node;
}

function form(error) {
  current = () => form(error);
  const node = el("form");
  const today = pinned ?? new Date().toLocaleDateString("en-CA");
  node.append(
    field("date", "txnDate", el("input", "", { type: "date", max: today })),
    field("amount", "amountInr", el("input", "", { type: "number", min: 1, step: "any", inputMode: "decimal" })),
    field("bank", "bankType", select(["commercial", "small_finance", "payments", "regional_rural", "local_area", "cooperative", "unsure"])),
    el("p", T("bankHint")),
    field("what", "scenario", select(["coerced", "stolen_credentials", "bank_fault", "voluntary", "unsure"])),
    el("button", T("next"), { className: "big" }),
  );
  node.onsubmit = (event) => {
    event.preventDefault();
    Object.assign(answers, Object.fromEntries(new FormData(node)));
    answers.amountInr = Number(answers.amountInr);
    consent();
  };
  show(...(error ? [el("p", D(error), { className: "warn", role: "alert" })] : []), node, button("back", start));
}

function consent() {
  current = consent;
  show(el("p", T("consent", { desk: DESK })),
    list(consentLines(lang, answers)),
    button("agree", check, "big"),
    button("notNow", notNow),
    button("back", () => form()));
}

function notNow() {
  current = notNow;
  show(el("h2", T("steps")), button("back", consent), button("again", start));
}

function waiting() {
  current = waiting;
  show(el("p", T("wait"), { role: "status" }));
}

async function check() {
  waiting();
  try {
    const sent = RulesDeskClient.payload(answers);
    const reply = await desk.assess(sent, true);
    if (reply.ok) result(reply, sent);
    else form(reply.reason);
  } catch (error) {
    failed(error);
  }
}

function failed(error) {
  current = () => failed(error);
  show(el("p", T("failed", { error: error.message }), { className: "warn", role: "alert" }), el("h2", T("steps")),
    button("retry", check, "big"), button("back", consent));
}

// What to do comes first; the rules behind it are folded under "Why?".
function result(r, sent) {
  current = () => result(r, sent);
  const steps = ["step1", "step2", "step3"].map((key) => T(key));
  const ol = el("ol");
  ol.append(...steps.map((step) => el("li", step)));
  const first = r.deadlines[0];
  const due = first ? dueCard(lang, first) : null;
  const spoken = [T("nowTitle"), ...steps, T("noMore"), ...(due ? [due.title, ...due.lines] : [])];
  const nodes = [el("h2", T("nowTitle")), ol, el("p", T("noMore"), { className: "warn" }), callLink(), ...listen(spoken)];
  if (due) {
    const box = el("section", "", { className: "due" });
    box.append(el("h2", due.title), ...due.lines.map((line) => el("p", line)));
    nodes.push(box);
  }
  nodes.push(button("drafts", () => drafts(r, sent), "big"), el("h3", D(r.verdict.headline)));
  // A bank this tool does not cover, and any warning, must not be folded away.
  const inScope = r.scope.inScope;
  const loud = new Set([inScope ? "" : r.scope.note, ...r.warnings].filter((x) => x && x !== r.verdict.detail));
  if (!inScope) nodes.push(el("p", D(r.verdict.detail)));
  nodes.push(...[...loud].map((line) => el("p", D(line), { className: "warn" })));
  if (sent.bankType === "unsure") nodes.push(el("p", T("bankUnsure"), { className: "warn" }));
  const why = el("details");
  why.append(el("summary", T("why")));
  if (inScope) why.append(el("p", D(r.verdict.detail)));
  const c = r.compensation;
  if (c) {
    nodes.push(el("h3", T("money")), el("p", c.applies ? T("estimate", { amount: c.estimateInr.toLocaleString("en-IN") }) : T("noMoney")));
    if (c.applies && c.conditionalOnReporting) nodes.push(el("p", T("onlyIf"), { className: "warn" }));
    why.append(el("h3", T("money")), list([...c.conditions.map((x) => `${x.met ? "✓" : "✗"} ${D(x.text)}`), ...c.caveats.map(D)]));
  }
  why.append(el("h3", T("todo")), list(r.actions.map((a) => actionText(lang, a))));
  const lines = notes(r).filter((line) => !loud.has(line));
  if (lines.length) why.append(el("h3", T("notes")), list(lines.map(D)));
  nodes.push(why, el("p", D(r.disclaimer)), button("again", start));
  show(...nodes);
}

function drafts(r, sent) {
  current = () => drafts(r, sent);
  const output = el("div");
  const node = el("form");
  node.dataset.kind = "details";
  for (const name of DETAIL_KEYS) {
    const label = el("label", T(name));
    label.append(el("input", "", { name, value: typed[name] ?? "", autocomplete: "off" }));
    node.append(label);
  }
  node.append(el("button", T("make"), { className: "big" }));
  const make = () => {
    const made = buildDrafts({ assessment: r, details: draftDetails(sent, typed), lang });
    output.replaceChildren(el("p", T("brackets"), { className: "warn" }),
      ...Object.values(made).filter(Boolean).map(card));
  };
  node.onsubmit = (event) => {
    event.preventDefault();
    Object.assign(typed, Object.fromEntries(new FormData(node)));
    drafted = true;
    make();
    output.scrollIntoView();
  };
  if (drafted) make();
  show(el("h2", T("drafts")), el("p", T("private")), el("p", T("never"), { className: "warn" }), node, output,
    button("back", () => result(r, sent)), button("again", () => { for (const k in typed) delete typed[k]; drafted = false; start(); }));
}

function card(draft) {
  const box = el("details");
  const text = el("pre", draft.text);
  const copy = button("copy", async () => {
    try {
      await navigator.clipboard.writeText(draft.text);
      copy.textContent = T("copied");
    } catch {
      getSelection().selectAllChildren(text); // copy by hand
    }
  });
  box.append(el("summary", draft.title), text, copy);
  return box;
}

/** Words outside #app. */
function frame() {
  document.documentElement.lang = lang;
  for (const node of document.querySelectorAll("[data-t]")) node.textContent = T(node.dataset.t);
  document.querySelector("#lang").textContent = T("switchLang");
  if (pinned) document.querySelector("#demo").textContent = T("demo", { date: pinned });
}

document.querySelector("#lang").onclick = () => {
  // Keep what is typed but not yet submitted.
  const open = document.querySelector("#app form");
  if (open) Object.assign(open.dataset.kind === "details" ? typed : answers, Object.fromEntries(new FormData(open)));
  lang = lang === "en" ? "hi" : "en";
  frame();
  current();
};

frame();
start();
