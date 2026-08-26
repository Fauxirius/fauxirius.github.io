const validRiskTiers = new Set(["low", "medium", "high"]);

export function decideMaintenanceWindow(input) {
  if (!input || typeof input !== "object") return { decision: "reject", reason: "invalid-input" };
  if (!Number.isInteger(input.startHourUtc) || !Number.isInteger(input.durationMinutes)) {
    return { decision: "reject", reason: "invalid-input" };
  }
  if (!validRiskTiers.has(input.riskTier)) return { decision: "reject", reason: "invalid-risk-tier" };
  if (input.durationMinutes < 1 || input.durationMinutes > 120) {
    return { decision: "reject", reason: "invalid-duration" };
  }
  if (input.startHourUtc < 1 || input.startHourUtc >= 5) {
    return { decision: "reject", reason: "outside-window" };
  }
  if (input.riskTier === "high" && input.approved !== true) {
    return { decision: "needs-approval", reason: "high-risk" };
  }
  if (input.riskTier === "high") return { decision: "allow", reason: "approved-high-risk" };
  return { decision: "allow", reason: "within-window" };
}
