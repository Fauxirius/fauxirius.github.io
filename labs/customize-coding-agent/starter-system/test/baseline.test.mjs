import assert from "node:assert/strict";
import test from "node:test";
import { evaluateChange } from "../scripts/change-policy.mjs";

test("passes a bounded verified change", () => {
  assert.equal(evaluateChange({ files: ["docs/a.md"], publicApiChanged: false, verificationUpdated: true, sensitivePatterns: [], uncertainties: [] }).decision, "pass");
});

test("blocks a sensitive pattern", () => {
  assert.equal(evaluateChange({ files: ["src/a.ts"], publicApiChanged: false, verificationUpdated: true, sensitivePatterns: ["token"], uncertainties: [] }).decision, "block");
});

test("routes uncertain compatibility to an engineer", () => {
  assert.equal(evaluateChange({ files: ["src/api.ts"], publicApiChanged: true, verificationUpdated: false, sensitivePatterns: [], uncertainties: [] }).decision, "human-review");
});

