// Asks the Rules Desk, only after consent. The Helper holds no RBI rules of its own.
import { ActionBridgeClient } from "./runtime/action-transport.js";

export const DESK = "https://pehla-ghanta-rules.ayug2025.workers.dev";
export const FIELDS = ["txnDate", "amountInr", "bankType", "scenario", "accountKind", "reportedToBankOn",
  "reportedTo1930On", "alertReceivedOn", "recoveredInr", "isIndividual", "priorCompensation"];

export class RulesDeskClient {
  /** :param makeBridge: Makes a bridge client for a URL; tests pass a fake. */
  constructor(today = null, makeBridge = (url) => new ActionBridgeClient(url, "Pehla Ghanta Rules Desk")) {
    this.url = `${DESK}/bridge/action-bridge.html${today ? `?today=${today}` : ""}`;
    this.makeBridge = makeBridge;
  }

  /** Only the schema's fields that have a value ever leave this page. */
  static payload(input) {
    return Object.fromEntries(FIELDS.filter((k) => input[k] !== undefined && input[k] !== "").map((k) => [k, input[k]]));
  }

  /** :return: The assessment, or {ok:false, reason, field}. Throws without consent or a usable reply. */
  async assess(input, consent) {
    if (consent !== true) throw new Error("Consent is needed first.");
    const bridge = this.makeBridge(this.url);
    try {
      await bridge.connect();
      const reply = await bridge.request("execute", { name: "assess_case", args: RulesDeskClient.payload(input), requestId: crypto.randomUUID(), slyData: {} });
      const refused = reply?.ok === false && typeof reply.reason === "string";
      if (!refused && !(reply?.ok === true && Array.isArray(reply.deadlines) && Array.isArray(reply.actions))) {
        throw new Error("The reply was not understood.");
      }
      return reply;
    } finally {
      bridge.dispose();
    }
  }
}

export const DETAIL_KEYS = ["fullName", "bankName", "accountLast4", "transactionId", "scammerAccountOrUpi",
  "complaintNumber", "phoneNumber", "familyName"];

/** What buildDrafts gets: typed details, plus the amount and answer that were sent to the desk. */
export function draftDetails(sent, typed) {
  return { ...typed, amountInr: sent.amountInr, scenario: sent.scenario };
}

/** "2027-01-08" as "8 January 2027". */
export function niceDate(iso, lang = "en") {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
