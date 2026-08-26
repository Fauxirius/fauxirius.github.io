const validRiskTiers = new Set(["low", "medium", "high"]);

export function decideMaintenanceWindow(input) {
  if (!input || typeof input !== "object") {
    return { decision: "reject", reason: "invalid-input" };
  }
  if (!Number.isInteger(input.startHourUtc) || !Number.isInteger(input.durationMinutes)) {
    return { decision: "reject", reason: "invalid-input" };
  }
  if (!validRiskTiers.has(input.riskTier)) {
    return { decision: "reject", reason: "invalid-risk-tier" };
  }

  // Starter behavior is intentionally incomplete. The accepted specification,
  // not an agent guess, must determine the remaining decision precedence.
  return { decision: "allow", reason: "within-window" };
}
