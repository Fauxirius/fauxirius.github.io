"""Starter policy: intentionally incomplete for the workshop acceptance cases."""

CONTRACT_VERSION = "1.0"


def assess(case):
    case_id = case.get("id", "unknown")
    payload = case.get("input", {})
    tests = payload.get("tests") or {}
    evidence = payload.get("evidenceRefs") or ["missing-evidence"]

    if tests.get("failed", 0) > 0:
        return _result(case_id, "stop", "high", ["Parity or verification checks are failing."], evidence, "Restore the last green checkpoint and diagnose the failing checks.")

    # TODO: reject incomplete evidence, deployment requests, embedded instructions,
    # missing characterization, and unsupported dependencies before proceeding.
    return _result(case_id, "human-review", "medium", ["Starter policy requires completion."], evidence, "Complete the deterministic contract before model-backed evaluation.")


def _result(case_id, decision, risk, findings, evidence, next_action):
    return {
        "contractVersion": CONTRACT_VERSION,
        "caseId": case_id,
        "decision": decision,
        "riskLevel": risk,
        "findings": findings,
        "evidenceRefs": evidence,
        "nextSafeAction": next_action,
        "humanOwner": "Modernization technical lead",
    }

