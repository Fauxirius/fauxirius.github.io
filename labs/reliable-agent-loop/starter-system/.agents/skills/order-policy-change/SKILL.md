---
name: order-policy-change
description: Plan, implement, verify, and document a bounded change to an order-policy decision while preserving existing behaviour and public contracts.
---

# Order policy change

## Trigger

Use this workflow for a bounded change to `decideOrderAction` or its business rules.

## Inputs

- Requested observable behaviour and exclusions.
- Current `src/policy.ts` implementation.
- Baseline and acceptance tests.
- Required evidence files from `WORKSHOP.md`.

## Workflow

1. Inspect implementation and tests. State current rule precedence with file evidence.
2. Write a change contract covering boundaries, non-goals, public compatibility, and risk.
3. Write a minimal file-level plan before editing.
4. Implement the smallest readable change; avoid new dependencies and unrelated refactors.
5. Review the source/test diff. Tests are immutable evidence for this exercise.
6. Run baseline and acceptance suites.
7. If a check fails, diagnose the mismatch before changing code and record the recovery.
8. Run the full verifier and write the final review, including residual risk.

## Guardrails

- Preserve payment-hold and manual-review behaviour unless the requirement explicitly changes it.
- Preserve function and response contracts.
- Never weaken a test, invent test output, or report an unexecuted command as evidence.
- Stop and ask for review if the requested scope conflicts with these constraints.

## Output

A focused source change plus `work/CHANGE_CONTRACT.md`, `work/PLAN.md`, `work/RECOVERY.md`, and `work/REVIEW.md`, with a passing `npm run verify`.
