# Facilitator runbook — Customize a coding agent

## Purpose

Teach engineers to put durable facts, reusable procedure, and deterministic enforcement in the correct surfaces. The output is one portable workflow with thin provider adapters—not four copied prompts.

## Before the session

- Run the repository `npm test` suite.
- Confirm starter baseline green and acceptance red.
- Confirm each learner can open one provider path and create repository-local guidance.
- Use only the supplied fixtures; no customer diffs, secrets, or internal policy.
- Decide whether hooks will be demonstrated as inactive templates or enabled in a disposable copy.

## Timing

| Time | Activity | Facilitator gate |
| --- | --- | --- |
| 0–10 | preflight and provider choice | baseline green; known acceptance red |
| 10–25 | observe the recurring practice | policy, judgment, and evidence are separated |
| 25–45 | write workflow contract | trigger, inputs, outputs, failure modes, and never-actions are explicit |
| 45–65 | complete portable skill | shared skill points to deterministic check and human-review path |
| 65–75 | complete provider adapter | adapter is short and does not copy the skill |
| 75–85 | evaluate three fixtures | pass, block, and human-review are all explained |
| 85–90 | residual-risk reflection | participant can state what the check does not prove |

## Intervention ladder

1. Ask whether a rule is always-on fact, reusable procedure, deterministic enforcement, or engineer judgment.
2. Ask which fixture proves the intended outcome.
3. Point to the shared skill contract and ask what belongs outside the adapter.
4. Ask the learner to inspect policy JSON before changing instructions.
5. Use the reference solution only to restore the facilitation environment.

## Likely failure modes

- Copying the full workflow into every provider file.
- Treating a prompt as deterministic enforcement.
- Auto-approving or auto-merging after a `pass` result.
- Converting an ambiguous compatibility case into a block or pass without an engineer.
- Adding secrets or real customer diffs to fixtures.
- Changing the test rather than fixing the workflow contract.

## Recovery and reset

Disable the provider-specific adapter or hook first, retain the shared work artifacts, restore the starter skill/adapter files, and rerun the baseline. Reconnect one provider only after the shared acceptance suite is green.

## Technical smoke record

Record provider surface/version, OS, discovery of the guidance file and skill, policy command output, hook behavior if enabled, acceptance result, tester, and evidence link. Test Codex, Claude Code, Gemini CLI or Antigravity (state which), and the selected Copilot surface separately.

## Pilot record

Capture setup time, first correct classification, number of hints, adapter duplication defects, false-positive/negative observations, completion time, and whether the participant can explain the three-surface model without provider terminology.

