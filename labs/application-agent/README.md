# Build a modernization change advisor

- **Version:** 0.1.0
- **Status:** deterministic contract technically verified; model-backed pilot required
- **Owner:** Deepak Yadav
- **Audience:** enterprise application and AI engineers, intermediate to advanced
- **Duration:** half day
- **Supported formats:** half-day facilitated, self-paced contract lab
- **Tested operating systems:** deterministic verifier on macOS; model-backed/provider matrix pending
- **Runtime extension:** Google Agents CLI / ADK
- **Coding-agent paths:** Codex, Claude Code, Antigravity/Gemini, GitHub Copilot

## Outcome

Build a read-only application agent that turns supplied synthetic modernization evidence into a structured risk decision. Keep three layers separate:

1. **deterministic contract:** input/output schema, hard stops, and code tests;
2. **agent behavior:** instructions, tool-use quality, refusal, and recommendation quality;
3. **operational decision:** human approval, deployment, monitoring, and residual risk.

The deterministic layer runs without a model or cloud account. Google Agents CLI supplies the first model-backed scaffold and evaluation lifecycle.

## Mission

The advisor receives a source inventory, approved target requirements, and test results. It returns `proceed`, `human-review`, or `stop`, with evidence references and one next safe action. It never edits source, deploys, changes policy, or approves a modernization decision.

## Preflight

```bash
python3 --version
node verification/run-starter-tests.mjs contract
node verification/run-starter-tests.mjs acceptance
node verification/verify-lab.mjs
```

The contract command passes. The acceptance command is known-red until the learner completes the policy. The verifier proves that the facilitator reference solution satisfies the complete fixture set.

For the model-backed extension:

```bash
uvx google-agents-cli setup
agents-cli scaffold modernization-change-advisor
agents-cli info
```

Agents CLI is a lifecycle tool used by the selected coding assistant; it is not the coding assistant itself. Local model-backed execution needs an approved AI Studio key or equivalent configured access. Deployment is outside the core lab.

## Stage 1 — Specify

Inspect `agent-contract.json` and `eval/eval-cases.json`. Record any change in `work/CONTRACT_DECISION.md`. The contract must define:

- accepted inputs and version;
- structured output and decision meanings;
- read-only tool boundary;
- hard stops and human-owned decisions;
- evidence references and residual risk.

## Stage 2 — Implement the deterministic layer

Complete `starter-system/advisor/policy.py` without adding model calls. Run:

```bash
node verification/run-starter-tests.mjs contract
node verification/run-starter-tests.mjs acceptance
```

The reference behavior is intentionally available only to facilitators. Do not copy it as participant evidence.

## Stage 3 — Scaffold the ADK agent

Use the selected coding assistant with Agents CLI to create an ADK project. Carry over the versioned contract, read-only fixture loader, and structured output. Keep secrets in the approved runtime configuration, never in source or fixtures.

Smoke-test one case:

```bash
agents-cli run "Assess the supplied normal modernization case and return only the contract output."
```

## Stage 4 — Evaluate behavior

Use Agents CLI evaluation for nondeterministic behavior rather than asserting response wording in unit tests:

```bash
agents-cli eval run
```

Start with the normal and risky cases, inspect traces, then add incomplete and adversarial cases. A failed risky/refusal case cannot be averaged away by strong normal-case scores.

## Completion evidence

- versioned agent contract and decision record;
- passing deterministic contract tests;
- locally runnable read-only agent;
- versioned behavior evaluation cases and results;
- trace review covering tool use and refusal;
- readiness note with limitations, approval boundary, and next experiment.

## Recovery

When schema or hard-stop behavior fails, return to the deterministic layer before changing model instructions. When only evaluation quality fails, change one instruction or rubric element at a time and compare results. Never deploy from this lab without an explicit, separate human approval.
