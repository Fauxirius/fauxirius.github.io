import assert from "node:assert/strict";
import test from "node:test";
import { decideMaintenanceWindow } from "../src/window-policy.mjs";

test("rejects a missing request", () => {
  assert.deepEqual(decideMaintenanceWindow(), { decision: "reject", reason: "invalid-input" });
});

test("rejects an unknown risk tier", () => {
  assert.deepEqual(
    decideMaintenanceWindow({ startHourUtc: 2, durationMinutes: 30, riskTier: "critical", approved: false }),
    { decision: "reject", reason: "invalid-risk-tier" },
  );
});

test("returns only the stable decision shape", () => {
  assert.deepEqual(
    Object.keys(decideMaintenanceWindow({ startHourUtc: 2, durationMinutes: 30, riskTier: "low", approved: false })).sort(),
    ["decision", "reason"],
  );
});
