// Registers the Rules Desk's operations with the agent runtime on this page.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
// All three are reads: they change nothing on the page or anywhere else.
import { App } from "./script.js";
import { CASE_SCHEMA } from "./case-schema.js";

class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.summaryAction());
    actions.register(SiteActions.assessAction());
    actions.register(SiteActions.stepsAction());
  }

  static summaryAction() {
    return {
      name: "get_rules_summary",
      description: "Read the RBI rules this desk uses, for transactions before and from 1 January 2027, each with its paragraph number, plus the source documents and today's date. Changes nothing. Call it to explain a rule or a paragraph. It does not decide a visitor's case: use website_assess_case for that.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({ today: App.today(), ...App.page.summary() }),
    };
  }

  static assessAction() {
    return {
      name: "assess_case",
      description: "Work out a visitor's online banking fraud case with the site's own rules: which RBI rules apply by transaction date, the report-by date, days left, whether the 5-day window is still open, the bank's response date, the small-value compensation estimate and what to do first. Changes nothing and stores nothing. Always call it instead of working out dates or amounts yourself, and again if the visitor changes a detail. Ask for the required details first. Returns the assessment, or ok false with a reason and the field to fix.",
      effect: "read",
      inputSchema: CASE_SCHEMA,
      execute: (args) => App.page.assess(args),
    };
  }

  static stepsAction() {
    return {
      name: "get_reporting_steps",
      description: "Read where to report online banking fraud in India: 1930, cybercrime.gov.in, the bank's 24x7 channel, the compensation form and more, with what to have ready, a link and whether each step is named in the RBI directions or comes from other pages that need checking. Changes nothing.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.steps(),
    };
  }
}

export const registerActions = SiteActions.registerActions;
