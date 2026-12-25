// The site's rules, shared by the page, the assistant and other agent sites.
import { CARDS, CROP_ALIASES, REVIEW_STATUS } from "./cards.js";

const EXPOSURE = /\b(swallow(ed)?|drank|poison(ed|ing)?|inhaled|breathed in|(spray|pesticide|herbicide|chemical)s?\b.{0,40}\b(eyes?|skin|face|mouth))\b/i;
const EMERGENCY = "This may be a chemical exposure. Call your local emergency number or poison centre now, move away from the chemical and keep the product label.";

/** Finds reference cards for a crop problem. It never claims a diagnosis. */
export class Triage {
  /** All crops the cards cover, in alphabetical order. */
  static crops() {
    return [...new Set(CARDS.flatMap((card) => card.crops))].sort();
  }

  /** The crop's name as the cards use it, or "" when they do not cover it. */
  static crop(name) {
    const word = String(name || "").trim().toLowerCase();
    const known = CROP_ALIASES[word] || word;
    return Triage.crops().includes(known) ? known : "";
  }

  /** What the site covers, for one crop or for all. */
  static coverage(cropName) {
    if (!cropName) {
      return {ok: true, crops: Triage.crops(), problems: CARDS.map((card) => card.name), reviewStatus: REVIEW_STATUS};
    }
    const crop = Triage.crop(cropName);
    if (!crop) {
      return {ok: false, reason: `The cards do not cover "${cropName}". They cover: ${Triage.crops().join(", ")}.`};
    }
    const problems = CARDS.filter((card) => card.crops.includes(crop)).map((card) => card.name);
    return {ok: true, crop, problems, reviewStatus: REVIEW_STATUS};
  }

  /** Up to three possible causes, best match first, with the words that matched. */
  static find(cropName, symptoms) {
    if (EXPOSURE.test(String(symptoms))) {
      return {ok: false, emergency: true, reason: EMERGENCY};
    }
    const crop = Triage.crop(cropName);
    if (!crop) {
      return {ok: false, reason: `The cards do not cover "${cropName}". They cover: ${Triage.crops().join(", ")}.`};
    }
    const words = new Set(String(symptoms).toLowerCase().match(/[a-z]+/g) || []);
    const matches = CARDS
      .filter((card) => card.crops.includes(crop))
      .map((card) => ({card, matched: card.keywords.filter((word) => words.has(word))}))
      .filter((entry) => entry.matched.length)
      .sort((a, b) => b.matched.length - a.matched.length)
      .slice(0, 3)
      .map(({card, matched}) => ({possibleCause: card.name, matchedWords: matched, fieldCheck: card.check, nextStep: card.next}));
    if (!matches.length) {
      return {ok: false, reason: "No card matches that description. Try simple words such as yellow, spots, holes or wilting, or show a plant sample to a local agronomist."};
    }
    return {ok: true, crop, matches, reviewStatus: REVIEW_STATUS, notice: "Possible causes only, not a diagnosis."};
  }
}
