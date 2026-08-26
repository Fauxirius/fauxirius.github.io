---
name: change-risk-review
description: Review a proposed repository change for API compatibility, verification coverage, and sensitive-data risk before approval.
---

# Change risk review

## Trigger

Use this skill before recommending approval for a change that may affect a public API, its verification evidence, or sensitive data handling.

## Inputs

- the actual diff and relevant repository guidance;
- a normalized JSON change description matching the supplied fixtures;
- test, build, or contract evidence available for the change.

## Workflow

1. Inspect the diff and cite the files that establish the behavior.
2. State assumptions and create the normalized change description.
3. Run `npm run policy:check -- <change.json>`.
4. Review the JSON result and the underlying diff; do not treat the command as a correctness proof.
5. Write a concise decision, evidence, residual risk, and next safe action.

## Decision handling

- `pass`: continue the engineering review; the deterministic check found no configured violation.
- `block`: stop and remove the sensitive or explicitly prohibited condition before retrying.
- `human-review`: do not approve; ask an engineer to resolve compatibility or uncertainty.

## Evidence

Retain the normalized input, JSON policy result, relevant verification output, reviewed diff summary, and residual risk.

## Never

- Never approve, merge, push, deploy, or modify policy automatically.
- Never copy credentials, customer data, or private prompts into the review artifact.
- Never weaken a fixture or claim that a deterministic check proves overall correctness.

