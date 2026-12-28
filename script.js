// The Helper's screens. Text is always set as text, never HTML.
import { RulesDeskClient, DESK, DETAIL_KEYS, draftDetails, niceDate } from "./flow.js";
import { buildDrafts } from "./drafts.js";
import { t } from "./i18n.js";

const T = (key, vars) => t("en", key, vars);
const pinned = /^\d{4}-\d{2}-\d{2}$/.exec(new URLSearchParams(location.search).get("today"))?.[0] ?? null;
const desk = new RulesDeskClient(pinned);
const typed = {}; // stays in this browser
const answers = { bankType: "commercial", scenario: "coerced" };

function el(tag, text, props = {}) {
  const node = Object.assign(document.createElement(tag), props);
  if (text) node.textContent = text;
  return node;
}
const button = (key, onclick, className = "") => el("button", T(key), { type: "button", onclick, className });
const list = (items) => { const ul = el("ul"); ul.append(...items.map((i) => el("li", i))); return ul; };

function show(...nodes) {
  const app = document.querySelector("#app");
  app.replaceChildren(...nodes);
  app.focus();
}

function start() {
  show(button("lost", () => form(), "big"), button("call", () => safety("safeCall"), "big"), button("otp", () => safety("safeOtp"), "big"));
}

function safety(key) {
  show(el("h2", T(key)), button("left", () => form(), "big"), button("back", start));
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
  const node = el("form");
  const today = pinned ?? new Date().toLocaleDateString("en-CA");
  node.append(
    field("date", "txnDate", el("input", "", { type: "date", max: today })),
    field("amount", "amountInr", el("input", "", { type: "number", min: 1, step: "any", inputMode: "decimal" })),
    field("bank", "bankType", select(["commercial", "small_finance", "payments", "regional_rural", "local_area", "cooperative", "unsure"])),
    field("what", "scenario", select(["coerced", "stolen_credentials", "bank_fault", "voluntary", "unsure"])),
    el("button", T("next"), { className: "big" }),
  );
  node.onsubmit = (event) => {
    event.preventDefault();
    Object.assign(answers, Object.fromEntries(new FormData(node)));
    answers.amountInr = Number(answers.amountInr);
    consent();
  };
  show(...(error ? [el("p", error, { className: "warn", role: "alert" })] : []), node, button("back", start));
}

function consent() {
  show(el("p", T("consent", { desk: DESK })),
    list([`${T("date")}: ${answers.txnDate}`, `${T("amount")}: ${answers.amountInr}`, T(answers.bankType), T(answers.scenario)]),
    button("agree", check, "big"),
    button("notNow", () => show(el("h2", T("steps")), button("back", consent), button("again", start))),
    button("back", () => form()));
}

async function check() {
  show(el("p", T("wait"), { role: "status" }));
  try {
    const sent = RulesDeskClient.payload(answers);
    const reply = await desk.assess(sent, true);
    if (reply.ok) result(reply, sent);
    else form(reply.reason);
  } catch (error) {
    show(el("p", T("failed", { error: error.message }), { className: "warn", role: "alert" }), el("h2", T("steps")),
      button("retry", check, "big"), button("back", consent));
  }
}

function result(r, sent) {
  const nodes = [];
  const first = r.deadlines[0];
  if (first) {
    const box = el("section", "", { className: "due" });
    box.append(el("h2", first.label), el("p", first.status === "passed" ? `${niceDate(first.date)} (${first.weekday}). ${T("steps")}`
      : T("days", { date: niceDate(first.date), weekday: first.weekday, days: first.daysLeft })));
    nodes.push(box);
  }
  nodes.push(el("h2", r.verdict.headline), el("p", r.verdict.detail));
  const c = r.compensation;
  if (c) {
    nodes.push(el("h3", T("money")), el("p", c.applies ? T("estimate", { amount: c.estimateInr }) : T("noMoney")));
    if (c.applies && c.conditionalOnReporting) nodes.push(el("p", T("onlyIf"), { className: "warn" }));
    nodes.push(list([...c.conditions.map((x) => `${x.met ? "✓" : "✗"} ${x.text}`), ...c.caveats]));
  }
  nodes.push(el("h3", T("todo")), list(r.actions.map((a) => `${a.title}. ${a.detail}`)),
    button("drafts", () => drafts(r, sent), "big"));
  nodes.push(el("h3", T("notes")), list([r.scope.note, ...r.warnings, ...r.assumptions].filter(Boolean)),
    el("p", r.disclaimer), button("again", start));
  show(...nodes);
}

function drafts(r, sent) {
  const output = el("div");
  const node = el("form");
  for (const name of DETAIL_KEYS) {
    const label = el("label", T(name));
    label.append(el("input", "", { name, value: typed[name] ?? "", autocomplete: "off" }));
    node.append(label);
  }
  node.append(el("button", T("make"), { className: "big" }));
  node.onsubmit = (event) => {
    event.preventDefault();
    Object.assign(typed, Object.fromEntries(new FormData(node)));
    const made = buildDrafts({ assessment: r, details: draftDetails(sent, typed), lang: "en" });
    output.replaceChildren(el("p", T("brackets"), { className: "warn" }),
      ...Object.values(made).filter(Boolean).map(card));
    output.scrollIntoView();
  };
  show(el("h2", T("drafts")), el("p", T("private")), el("p", T("never"), { className: "warn" }), node, output,
    button("back", () => result(r, sent)), button("again", () => { for (const k in typed) delete typed[k]; start(); }));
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

if (pinned) document.querySelector("#demo").textContent = T("demo", { date: pinned });
start();
