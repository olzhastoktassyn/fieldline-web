// The reads this site shares with every other agent site. They return only public card
// content, so any origin may call them. Notes are private and are not shared.
import { findCauses, listCoverage } from "../js/shared-actions.js";

export function registerActions(actions) {
  for (const action of [findCauses, listCoverage]) {
    actions.register({...action, availability: "bridge", callerOrigins: ["*"]});
  }
}
