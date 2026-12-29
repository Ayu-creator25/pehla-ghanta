// The same read, shared with other agent sites. It holds no visitor data.
import { registerActions as registerPage } from "../site-actions.js";

export function registerActions(actions) {
  registerPage({ register: (action) => actions.register({ ...action, availability: "bridge", callerOrigins: ["*"] }) });
}
