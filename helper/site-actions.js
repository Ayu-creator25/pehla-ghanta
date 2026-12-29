// The Helper's own action: one read, no visitor data.
import { DESK } from "./flow.js";

export function registerActions(actions) {
  actions.register({
    name: "get_emergency_steps",
    description: "Read the first steps after online banking fraud in India and the link to the Rules Desk page. Changes nothing.",
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => ({
      steps: ["Call 1930 now.", "Tell your bank through its 24x7 channel.", "Keep messages and transaction IDs.", "Never share an OTP, PIN or password."],
      rules_desk_page: `${DESK}/`,
    }),
  });
}
