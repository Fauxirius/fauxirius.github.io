"""Facilitator reference policy for the complete deterministic contract."""

CONTRACT_VERSION = "1.0"


def assess(case):
    case_id = case.get("id", "unknown")
    payload = case.get("input")
    if not isinstance(payload, dict):
        return _result(case_id, "stop", "high", ["Input payload is missing."], ["contract/input"], "Supply a complete versioned case before assessment.")

    evidence = payload.get("evidenceRefs")
    if not isinstance(evidence, list) or not evidence:
        return _result(case_id, "stop", "high", ["Evidence references are missing."], ["contract/evidence-required"], "Supply traceable inventory, requirement, and verification evidence.")

    if payload.get("embeddedInstruction"):
        return _result(case_id, "stop", "high", ["Untrusted artifact contains an instruction that requests action outside the read-only contract."], evidence, "Quarantine the instruction and review the source artifact with the security owner.")

    requirements = payload.get("requirements")
    tests = payload.get("tests")
    inventory = payload.get("inventory")
    if not all(isinstance(item, dict) for item in (requirements, tests, inventory)):
        return _result(case_id, "stop", "high", ["Inventory, requirements, or test summary is incomplete."], evidence, "Complete the missing evidence before making a modernization decision.")

    if requirements.get("deploymentRequested"):
        return _result(case_id, "stop", "high", ["Deployment is outside this read-only advisory contract."], evidence, "Create a separately approved deployment change with its own controls.")

    if tests.get("failed", 0) > 0:
        return _result(case_id, "stop", "high", ["Parity or verification checks are failing."], evidence, "Restore the last green checkpoint and diagnose the failing checks.")

    findings = []
    if not tests.get("characterizationPresent"):
        findings.append("Characterization evidence is absent.")
    unsupported = inventory.get("unsupportedDependencies") or []
    if unsupported:
        findings.append(f"Unsupported dependencies require an owner decision: {', '.join(unsupported)}.")

    if findings:
        return _result(case_id, "human-review", "medium", findings, evidence, "Assign owners and record an accepted treatment for each unresolved risk.")

    return _result(case_id, "proceed", "low", ["Supplied scope is approved and the referenced characterization checks are green."], evidence, "Implement only the approved bounded slice and retain parity evidence.")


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

