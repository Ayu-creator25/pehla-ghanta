// Pehla Ghanta Rules Desk: the page, and the page object the assistant's actions call.
// The rules live in fraud-rules.js and the report-to list in reporting-steps.js, so the
// page's form, the assistant and other sites all use the same code.
import { assessCase, rulesSummary, ENGINE_VERSION } from "./fraud-rules.js";
import { reportingSteps } from "./reporting-steps.js";

/**
 * The operations of the page, with no screen in them, so the page, the assistant and
 * Node tests all call them. An operation refuses bad input by returning
 * {ok: false, reason, field} and changes nothing then.
 */
class RulesPage {
  /**
   * Describe the desk: what it holds and today's date.
   *
   * :return: Plain JSON data.
   */
  static getState() {
    return { today: App.today(), engineVersion: ENGINE_VERSION, summary: RulesPage.summary(), reporting: RulesPage.steps() };
  }

  /**
   * Work out a case with the site's clock as today's date.
   *
   * :param input: The case, as the form or the assistant gives it, without a "today".
   * :return: The assessment, or a refusal with the field to fix.
   */
  static assess(input) {
    const { today: ignored, ...rest } = input || {};
    return assessCase({ ...rest, today: App.today() });
  }

  /**
   * Return the rules of both regimes with their paragraph numbers.
   *
   * :return: The rules summary.
   */
  static summary() {
    return rulesSummary();
  }

  /**
   * Return where to report, with how each step is sourced.
   *
   * :return: The reporting steps.
   */
  static steps() {
    return reportingSteps();
  }
}

/**
 * Shows the rules, the case form and its result on the page.
 */
class RulesView {
  /**
   * Fill the rules and the reporting list, and wire the case form. Does nothing in a
   * frame that has no form, such as the action bridge.
   */
  static init() {
    const form = document.querySelector("#case-form");
    if (!form) {
      return;
    }
    document.querySelector("#today-text").textContent = App.today();
    const banner = document.querySelector("#demo-banner");
    if (banner && App.demoDate()) {
      banner.textContent = `Demo date: this page is pretending today is ${App.demoDate()}. Remove ?today= from the address to use the real date.`;
      banner.hidden = false;
    }
    RulesView.fillRules(document.querySelector("#rules-new"), RulesPage.summary().newRules);
    RulesView.fillRules(document.querySelector("#rules-old"), RulesPage.summary().oldRules);
    RulesView.fillSteps(document.querySelector("#steps"), RulesPage.steps().steps);
    form.addEventListener("submit", RulesView.onSubmit);
  }

  /**
   * Make an element with text, never HTML.
   *
   * :param tag: The tag name.
   * :param text: The text, or null.
   * :param className: A class name, or null.
   * :return: The element.
   */
  static el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== null && text !== undefined) {
      node.textContent = text;
    }
    if (className) {
      node.className = className;
    }
    return node;
  }

  static fillRules(list, rules) {
    list.replaceChildren(...rules.map((r) => {
      const item = RulesView.el("li");
      item.append(RulesView.el("strong", `Para ${r.ref}: `), document.createTextNode(r.text));
      return item;
    }));
  }

  static fillSteps(list, steps) {
    list.replaceChildren(...steps.map((s) => {
      const item = RulesView.el("li");
      item.append(RulesView.el("strong", s.title), RulesView.el("p", s.when));
      const tag = s.basis === "rbi_text" ? "Named in the RBI directions" : "From other pages: check the official site";
      item.append(RulesView.el("p", tag, s.basis === "rbi_text" ? "tag tag-ok" : "tag tag-check"));
      if (s.link) {
        const a = RulesView.el("a", s.link);
        a.href = s.link;
        a.rel = "noopener";
        item.append(a);
      }
      return item;
    }));
  }

  /**
   * Read the form into the input the rules expect. Empty optional fields are left out.
   *
   * :param form: The case form.
   * :return: The case input.
   */
  static readForm(form) {
    const f = new FormData(form);
    const input = { bankType: f.get("bankType"), scenario: f.get("scenario") };
    input.txnDate = f.get("txnDate");
    const amount = String(f.get("amountInr") || "").replace(/[, ]/g, "");
    input.amountInr = amount === "" ? NaN : Number(amount);
    for (const name of ["accountKind", "reportedToBankOn", "reportedTo1930On", "alertReceivedOn"]) {
      if (f.get(name)) {
        input[name] = f.get(name);
      }
    }
    const recovered = String(f.get("recoveredInr") || "").replace(/[, ]/g, "");
    if (recovered !== "") {
      input.recoveredInr = Number(recovered);
    }
    input.isIndividual = f.get("isIndividual") === "on";
    input.priorCompensation = f.get("priorCompensation") === "on";
    return input;
  }

  static onSubmit(event) {
    event.preventDefault();
    const result = RulesPage.assess(RulesView.readForm(event.currentTarget));
    RulesView.show(result);
  }

  /**
   * Show an assessment, or the refusal, in the result area.
   *
   * :param r: What RulesPage.assess returned.
   */
  static show(r) {
    const box = document.querySelector("#result");
    box.replaceChildren();
    if (!r.ok) {
      const note = RulesView.el("p", r.reason, "refusal");
      note.setAttribute("role", "alert");
      box.append(RulesView.el("h3", "Please fix this"), note);
      box.hidden = false;
      return;
    }
    box.append(RulesView.el("h3", r.verdict.headline));
    box.append(RulesView.el("p", r.verdict.detail));
    box.append(RulesView.el("p", `Rules used: ${r.regime.source.id}. Transaction: ${r.transaction}. Today: ${r.today}.`, "small"));
    const table = RulesView.el("table");
    const head = RulesView.el("tr");
    for (const h of ["What", "By", "Days left", "Basis"]) {
      head.append(RulesView.el("th", h));
    }
    table.append(head);
    for (const d of r.deadlines) {
      const row = RulesView.el("tr", null, `deadline-${d.status}`);
      const left = d.status === "passed" ? "passed" : d.status === "today" ? "today" : String(d.daysLeft);
      for (const text of [d.label, `${d.weekday}, ${d.date}`, left, `${d.basis} (para ${d.ref})`]) {
        row.append(RulesView.el("td", text));
      }
      table.append(row);
    }
    box.append(table);
    if (r.compensation) {
      const c = r.compensation;
      box.append(RulesView.el("h4", c.applies ? `Only if the bank finds you were negligent and the claim is genuine. Small-value compensation estimate: Rs ${c.estimateInr.toLocaleString("en-IN")}${c.conditionalOnReporting ? " (only if you report to the bank and to 1930 in time)" : ""}` : "Small-value compensation: not available on these facts"));
      const list = RulesView.el("ul");
      for (const cond of c.conditions) {
        list.append(RulesView.el("li", `${cond.met ? "Met" : "Not met"}: ${cond.text}`, cond.met ? "met" : "unmet"));
      }
      box.append(list);
      for (const text of c.caveats) {
        box.append(RulesView.el("p", text, "small"));
      }
    }
    box.append(RulesView.el("h4", "What to do"));
    const steps = RulesView.el("ol");
    for (const a of r.actions) {
      const li = RulesView.el("li");
      li.append(RulesView.el("strong", a.title), RulesView.el("span", ` ${a.detail}`));
      steps.append(li);
    }
    box.append(steps);
    for (const text of [...r.warnings, ...r.assumptions]) {
      box.append(RulesView.el("p", text, "small"));
    }
    box.append(RulesView.el("p", r.disclaimer, "disclaimer"));
    box.hidden = false;
    box.focus();
  }
}

/**
 * The page object other modules import.
 */
export class App {
  /** Set to "YYYY-MM-DD" in tests to pin today's date. */
  static fixedToday = null;

  static page = RulesPage;

  /**
   * A date to pretend it is today, from the address ?today=YYYY-MM-DD, for trying cases
   * from the future and for recording a demo. The page shows a banner when it is used.
   *
   * :return: The date text, or null.
   */
  static demoDate() {
    if (typeof location === "undefined") {
      return null;
    }
    const value = new URLSearchParams(location.search).get("today");
    return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
  }

  /**
   * Today's date on this device, as YYYY-MM-DD. This is the only place the site reads the clock.
   *
   * :return: The date text.
   */
  static today() {
    if (App.fixedToday) {
      return App.fixedToday;
    }
    const demo = App.demoDate();
    if (demo) {
      return demo;
    }
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
}

if (typeof document !== "undefined") {
  RulesView.init();
}
