# Customize a coding agent

- **Version:** 0.1.0
- **Status:** technically verified; independent self-paced pilot required
- **Owner:** Deepak Yadav
- **Duration:** 90 minutes
- **Audience:** enterprise engineers who already use one supported coding assistant
- **Supported formats:** 90-minute facilitated, half-day extension, self-paced
- **Tested operating systems:** deterministic verifier on macOS; CI portability matrix configured
- **Stack:** Node.js 22+, portable Agent Skills, provider-native repository guidance

## Outcome

Turn a recurring change-risk review into three complementary assets:

1. concise always-on repository guidance;
2. a portable `.agents/skills/change-risk-review/SKILL.md` workflow;
3. a deterministic policy command that blocks known unsafe fixtures and leaves ambiguous judgment with an engineer.

All provider paths use the same fixtures, policy command, skill contract, and completion evidence.

## Mission

Your team repeatedly reviews API changes for compatibility, verification coverage, and sensitive-data risk. Complete the starter customization so a coding assistant can discover the workflow, invoke the deterministic policy check, and produce a review that distinguishes **pass**, **block**, and **human-review** outcomes.

## Preflight

From `labs/customize-coding-agent/starter-system`:

```bash
node --version
npm test
npm run test:acceptance
```

The baseline must pass. Acceptance must fail because the shared skill and provider adapters intentionally contain incomplete sections.

## Stage 1 — Observe

Inspect `fixtures/` and `scripts/change-policy.mjs`. Write `work/WORKFLOW_CONTRACT.md` with:

- trigger and input;
- deterministic policy versus engineering judgment;
- pass, block, and human-review outcomes;
- evidence and failure modes;
- actions the workflow must never perform automatically.

## Stage 2 — Encode

Complete `.agents/skills/change-risk-review/SKILL.md`. Keep the workflow portable. It must tell the agent to:

- inspect the actual diff and repository guidance;
- create a normalized change description from evidence;
- run `npm run policy:check -- <fixture-or-change.json>`;
- stop on `block`, escalate `human-review`, and retain the JSON result;
- write residual risk without claiming the deterministic check proves overall correctness.

## Stage 3 — Adapt

Complete the selected provider file, then confirm all four thin adapters point to the same skill and command:

| Provider | Entry point |
| --- | --- |
| Codex | `AGENTS.md` |
| Claude Code | `CLAUDE.md` |
| Gemini CLI / Antigravity | `GEMINI.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |

Do not paste the complete workflow into an adapter.

## Stage 4 — Evaluate

Run:

```bash
npm run policy:fixtures
npm run test:acceptance
npm run verify
```

Record the result of the safe, blocked, and ambiguous cases in `work/EVALUATION.md`, including one false-positive or false-negative risk.

## Completion evidence

- `work/WORKFLOW_CONTRACT.md`
- completed shared `SKILL.md`
- four thin provider adapters
- output from `npm run policy:fixtures`
- passing `npm run verify`
- `work/EVALUATION.md` with residual risk and human-ownership boundary

## Recovery

If the customization blocks unrelated work, disable the provider-specific hook/entry point and keep the shared skill plus policy command. Fix the smallest failing fixture before reconnecting the adapter. Never weaken a blocked secret or unverified public-API case to improve the aggregate result.
