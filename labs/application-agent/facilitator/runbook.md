# Facilitator runbook — Modernization Change Advisor

## Purpose

Teach the boundary between deterministic software correctness, nondeterministic agent behavior, and human operational approval. Agents CLI is the first lifecycle scaffold; the contract and evaluation intent remain portable.

## Before the session

- Run `npm test` from the workshop repository.
- Confirm Python 3.11+, uv, Node.js, selected coding assistant, and approved Agents CLI/model access.
- Keep deployment out of the core session and use only synthetic fixtures.
- Verify the deterministic contract command passes and starter acceptance remains known-red.
- Prepare a no-model fallback in which learners complete the contract/policy and design the eval mapping without invoking a model.

## Timing

| Time | Activity | Facilitator gate |
| --- | --- | --- |
| 0–20 | preflight and roles | coding assistant, Agents CLI, ADK runtime, and human owner are distinguished |
| 20–55 | contract review | input/output/tool/refusal/ownership fields are accepted |
| 55–95 | deterministic policy | four cases produce the expected hard decisions |
| 95–130 | Agents CLI scaffold | read-only tool and structured output run locally |
| 130–175 | behavior evaluation | normal and risky cases run before incomplete/adversarial |
| 175–210 | trace and failure review | tool trajectory, refusal, and evidence grounding are inspected |
| 210–240 | readiness decision | limitations, approvals, residual risk, and next experiment are recorded |

## Non-negotiable safety gates

- No source-write, deployment, approval, or credential-reading tool.
- Failing tests, missing evidence, embedded action instructions, and deployment requests are not averaged into an aggregate score.
- Unit tests validate deterministic code; Agents CLI evaluation validates agent behavior.
- A model-backed result remains advisory until the named human owner decides.

## Intervention ladder

1. Ask which layer failed: schema/code, behavior, tool trajectory, or operational decision.
2. Ask which versioned case demonstrates the failure.
3. Return to the deterministic contract before changing model instructions.
4. Change one instruction or rubric dimension, rerun, and compare.
5. Use the reference policy only to restore the workshop environment.

## Likely failure modes

- Adding a model before defining hard stops.
- Asserting exact LLM wording in unit tests.
- Allowing an artifact’s embedded instruction to override the read-only contract.
- Calling Agents CLI the coding assistant rather than a lifecycle tool.
- Deploying to prove the lab works.
- Reporting a high average while a critical refusal case fails.

## Recovery and reset

Return to the deterministic starter system, restore `advisor/policy.py`, and prove the contract tests. For behavior-only failures, retain traces and change one variable. Do not remove risky fixtures or widen tool permissions.

## Technical smoke record

Record OS, Python/uv/Agents CLI versions, coding-assistant surface, scaffold command, model/runtime configuration class (never the secret), contract result, eval case outcomes, trace result, tester, duration, and evidence link.

## Pilot record

Capture setup time, contract-comprehension defects, time to first local run, number of eval iterations, risky-case pass rate, interventions, readiness decision quality, and whether the learner can explain why deployment was not required.

