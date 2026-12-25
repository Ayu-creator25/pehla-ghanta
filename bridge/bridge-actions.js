// The actions this site shares with other agent sites, through its action bridge.
// bridge/agent-manifest.json loads this module in the bridge frame, which has no page.
// The reads have the names the page's own actions have (site-actions.js), so the
// network's instructions fit both.
import { App } from "../script.js";
import { CASE_SCHEMA } from "../case-schema.js";

class BridgeActions {
  /**
   * Who may call these reads. They return only public RBI rules, a list of official
   * reporting routes and a result computed from what the caller sends. They hold no
   * visitor data and store nothing, so every site may call them.
   */
  static CALLERS = ["*"];

  /**
   * Register the shared reads with the bridge's registry.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    for (const action of BridgeActions.definitions()) {
      actions.register(action);
    }
  }

  static definitions() {
    const shared = { effect: "read", availability: "bridge", callerOrigins: BridgeActions.CALLERS };
    return [
      {
        ...shared,
        name: "get_rules_summary",
        description: "Read the RBI rules this desk uses for transactions before and from 1 January 2027, each with its paragraph number, plus the source documents. Changes nothing.",
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: () => ({ today: App.today(), ...App.page.summary() }),
      },
      {
        ...shared,
        name: "assess_case",
        description: "Work out an online banking fraud case with the desk's rules: which RBI rules apply by transaction date, the report-by date, days left, the bank's response date, the small-value compensation estimate and what to do first. Changes nothing and stores nothing. Ask the visitor for the required details first. Returns the assessment, or ok false with a reason and the field to fix.",
        inputSchema: CASE_SCHEMA,
        execute: (args) => App.page.assess(args),
      },
      {
        ...shared,
        name: "get_reporting_steps",
        description: "Read where to report online banking fraud in India, with what to have ready, links and whether each step is named in the RBI directions or needs checking. Changes nothing.",
        inputSchema: { type: "object", properties: {}, additionalProperties: false },
        execute: () => App.page.steps(),
      },
    ];
  }
}

export const registerActions = BridgeActions.registerActions;
