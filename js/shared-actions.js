// The two reads that this page's assistant and other agent sites share.
import { Triage } from "./triage.js";

export const findCauses = {
  name: "find_causes",
  description: "Find up to three possible causes of a crop problem in the reference cards, each with a field check and a next step. Needs the crop and what is seen. Returns ok false with a reason when nothing matches, or emergency true for a chemical exposure. Changes nothing.",
  effect: "read",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    required: ["crop", "symptoms"],
    properties: {
      crop: {type: "string", maxLength: 40, description: "The crop in English, such as wheat or tomato."},
      symptoms: {type: "string", maxLength: 300, description: "What is seen, in simple English words such as yellow, orange, spots, holes, wilting, white, webs."},
    },
  },
  execute: (args) => Triage.find(args.crop, args.symptoms),
};

export const listCoverage = {
  name: "list_coverage",
  description: "List the crops and problems the reference cards cover. Give a crop to see only its problems. Changes nothing.",
  effect: "read",
  inputSchema: {
    type: "object",
    additionalProperties: false,
    properties: {crop: {type: "string", maxLength: 40, description: "Optional crop in English."}},
  },
  execute: (args) => Triage.coverage(args.crop),
};
