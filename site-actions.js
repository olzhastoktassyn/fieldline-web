// Registers the page's operations with the agent runtime.
import { App } from "./script.js";
import { findCauses, listCoverage } from "./js/shared-actions.js";
import { Triage } from "./js/triage.js";

const saveNote = {
  name: "save_note",
  description: "Save a note in the visitor's notebook on this page. Call it only when the visitor asks. The browser asks them to confirm first. Returns the note, or ok false with a reason.",
  // Marked irreversible so that the visitor always sees the note before it is written.
  effect: "irreversible",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["crop", "symptoms"],
    properties: {
      crop: {type: "string", enum: Triage.crops(), description: "The crop, one of those the cards cover."},
      symptoms: {type: "string", maxLength: 300, description: "What the visitor saw."},
      spread: {type: "string", enum: App.SPREADS, description: "How much of the field is affected."},
    },
  },
  execute: (args) => App.page.saveNote(args),
};

export function registerActions(actions) {
  for (const action of [findCauses, listCoverage, saveNote]) {
    actions.register(action);
  }
}
