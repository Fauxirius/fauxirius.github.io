import assert from "node:assert/strict";
import test from "node:test";
import { decideMaintenanceWindow } from "../src/window-policy.mjs";

const decide = (overrides = {}) => decideMaintenanceWindow({
  startHourUtc: 2,
  durationMinutes: 60,
  riskTier: "low",
  approved: false,
  ...overrides,
});

test("REQ-001 allows a bounded low-risk request inside the window", () => {
  assert.deepEqual(decide(), { decision: "allow", reason: "within-window" });
});

test("REQ-002 rejects a request outside 01:00–05:00 UTC", () => {
  assert.deepEqual(decide({ startHourUtc: 0 }), { decision: "reject", reason: "outside-window" });
  assert.deepEqual(decide({ startHourUtc: 5 }), { decision: "reject", reason: "outside-window" });
});

test("REQ-003 rejects durations outside 1–120 minutes before approval logic", () => {
  assert.deepEqual(decide({ durationMinutes: 0, riskTier: "high" }), { decision: "reject", reason: "invalid-duration" });
  assert.deepEqual(decide({ durationMinutes: 121, riskTier: "high" }), { decision: "reject", reason: "invalid-duration" });
});

test("REQ-004 routes unapproved high-risk work to a human", () => {
  assert.deepEqual(decide({ riskTier: "high" }), { decision: "needs-approval", reason: "high-risk" });
});

test("REQ-005 allows an approved high-risk request only when all hard bounds pass", () => {
  assert.deepEqual(decide({ riskTier: "high", approved: true }), { decision: "allow", reason: "approved-high-risk" });
  assert.deepEqual(decide({ startHourUtc: 8, riskTier: "high", approved: true }), { decision: "reject", reason: "outside-window" });
});
