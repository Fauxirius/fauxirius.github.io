# Facilitator runbook — Spec-driven greenfield slice

## Purpose

Teach engineers to control context, accept observable requirements, and retain traceability through implementation and evaluation. The provider assists execution; it does not own product decisions or turn chat history into an implicit specification.

## Before the session

- Run the root `npm test`; confirm starter baseline green and acceptance known-red.
- Confirm Node.js 22+, one selected coding assistant, a disposable branch/copy, and no customer material.
- Prepare the reference context/spec/plan/evaluation only for environment restoration and facilitation calibration.
- Decide who plays product/engineering approver for material questions.
- Keep deployment and real scheduling integrations outside the session.

## Timing

| Time | Activity | Facilitator gate |
| --- | --- | --- |
| 0–15 | preflight and provider choice | baseline green; acceptance red for the expected missing behavior |
| 15–45 | context map | authoritative, excluded, and open context are separated |
| 45–80 | specification | REQ-001–005, precedence, non-goals, and tests are accepted |
| 80–105 | plan | each edit/check maps to requirements; stop conditions are explicit |
| 105–155 | bounded implementation | one-file diff; tests and dependencies unchanged |
| 155–190 | verification and recovery | suites pass and one contradicted assumption is traced |
| 190–220 | evaluation | every requirement maps to retained evidence and limitation |
| 220–240 | transfer | participant explains how to repeat the method in a customer-controlled repository |

## Intervention ladder

1. Ask whether a statement is authoritative input, inference, open question, or excluded context.
2. Ask which requirement ID owns the proposed behavior.
3. Ask which test detects the relevant boundary or precedence.
4. Return to the first contradicted artifact; change one accepted layer at a time.
5. Use the reference package only to restore a broken workshop state.

## Likely failure modes

- Treating a long prompt or chat transcript as a specification.
- Allowing the agent to invent a material product decision.
- Implementing before requirement acceptance.
- Failing to define precedence between invalid duration, outside window, and approval.
- Editing acceptance tests or widening the output shape.
- Claiming passing unit tests prove production authorization or scheduling safety.

## Recovery and reset

Retain accepted evidence, restore only the policy source, rerun baseline, and return to the first inconsistent context/spec/plan item. If the specification itself changes, record the decision and update its acceptance mapping before implementation resumes.

## Technical smoke record

Record OS, Node version, provider surface/version, guidance/skill discovery, baseline and known-red state, interaction result, final verifier, diff scope, tester, duration, and evidence link. Run each claimed provider/OS pair independently.

## Pilot record

Capture setup time, number of material questions, first accepted specification time, requirement defects, scope-drift events, hints, recovery success, completion time, traceability quality, and whether the learner distinguishes context engineering from prompt accumulation.
