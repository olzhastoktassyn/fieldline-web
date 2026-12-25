import assert from "node:assert/strict";
import test from "node:test";
import { CARDS } from "../js/cards.js";
import { Triage } from "../js/triage.js";
import { registerActions } from "../bridge/bridge-actions.js";

test("finds a cause for the crop only", () => {
  assert.equal(Triage.find("wheat", "orange powder").matches[0].possibleCause, "rust, a fungal disease");
  const wheat = Triage.find("wheat", "holes beetles yellow").matches.map((m) => m.possibleCause);
  assert.ok(!wheat.includes("Colorado potato beetle"));
});
test("knows other crop names", () => assert.equal(Triage.crop("Tomatoes"), "tomato"));
test("refuses unknown crops and empty matches", () => {
  assert.equal(Triage.find("banana", "yellow").ok, false);
  assert.equal(Triage.find("wheat", "odd").ok, false);
});
test("chemical exposure comes first", () => {
  assert.equal(Triage.find("wheat", "herbicide in my eyes and yellow leaves").emergency, true);
});
test("cards hold no doses", () => {
  for (const card of CARDS) assert.doesNotMatch(card.check + card.next, /\d|litre|liter|gram|\bml\b/);
});
test("other sites get reads only", () => {
  const shared = [];
  registerActions({register: (action) => shared.push(action)});
  assert.deepEqual(shared.map((a) => a.name), ["find_causes", "list_coverage"]);
  assert.ok(shared.every((a) => a.effect === "read"));
});
