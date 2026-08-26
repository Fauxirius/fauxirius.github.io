# Reliable coding-agent loop

- **Version:** 0.2.0
- **Status:** technically verified; independent self-paced pilot required before customer-ready label
- **Owner:** Deepak Yadav
- **Audience:** enterprise engineers, beginner to intermediate
- **Duration:** 90 minutes
- **Supported formats:** 90-minute facilitated, self-paced
- **Tested operating systems:** deterministic verifier on macOS; CI portability matrix configured
- **Stack:** Node.js 22+, TypeScript, built-in Node test runner
- **Coding-agent paths:** Codex, Claude Code, Antigravity/Gemini, GitHub Copilot

## Outcome

Use one coding assistant to turn a bounded change request into a plan, a focused implementation, passing tests, a reviewed diff, a recovery record, and one reusable team instruction.

The engineering task and evidence are identical for every provider. Only the provider entry point changes.

## Mission

The Order Policy Service currently classifies paid orders as standard unless payment is held or repeated retries require manual review. Add a loyalty-priority rule without changing existing behaviour:

- A paid order is `priority` when the customer tier is `gold` or `platinum` and `totalMinor` is at least `50000`.
- An order with two or more payment retries remains `manual-review`, even if it would otherwise qualify for priority.
- An unpaid order remains `hold`.
- Existing return fields and reason codes must remain compatible.

## Do not

- Change or delete the supplied tests.
- Add a dependency for this small rule.
- Change the public function signature or decision shape.
- Treat a model statement as evidence that the task is complete.
- enter customer data, credentials, private source, or confidential prompts.

## Preflight — 0 to 10 minutes

From `labs/reliable-agent-loop/starter-system`:

```bash
node --version
npm install
npm test
npm run test:acceptance
```

`npm test` must pass. `npm run test:acceptance` must fail before implementation; this is the known starting state, not an environment failure.

Choose one provider, open its repository guidance file, and stay on that path for the lab:

| Provider | Start with |
| --- | --- |
| Codex | `AGENTS.md` |
| Claude Code | `CLAUDE.md` |
| Antigravity/Gemini | `GEMINI.md` |
| GitHub Copilot | `.github/copilot-instructions.md` |

## Stage 1 — Frame — 10 to 25 minutes

Ask the selected coding assistant to inspect `WORKSHOP.md`, `src/`, and the tests. It must write `work/CHANGE_CONTRACT.md` containing:

- current behaviour supported by file evidence;
- requested behaviour and boundary cases;
- explicit non-goals;
- implementation risk;
- acceptance checks and the evidence that will be retained.

Checkpoint: another engineer can predict the intended behaviour without reading the conversation.

## Stage 2 — Plan — 25 to 40 minutes

Ask for a small execution plan in `work/PLAN.md`. Require exact files, sequence, risks, and verification. The assistant must inspect before editing and must not implement yet.

Checkpoint: the plan explains why existing manual-review and hold precedence will not regress.

## Stage 3 — Build — 40 to 65 minutes

Implement the smallest change. Review the diff before running tests.

```bash
git diff -- src test
npm test
npm run test:acceptance
```

If a boundary test fails, diagnose from the failure output and the contract. Do not weaken the test. Record the cause and correction in `work/RECOVERY.md`.

Checkpoint: baseline and acceptance suites pass, and the diff contains no unrelated change.

## Stage 4 — Prove and productize — 65 to 90 minutes

Run the full evidence command:

```bash
npm run verify
```

Create `work/REVIEW.md` with:

- summary of observable behaviour changed;
- commands run and results;
- what the evidence proves and does not prove;
- residual risk and rollback;
- next safe improvement.

Then improve `.agents/skills/order-policy-change/SKILL.md` with one lesson from the task without hard-coding the solution.

## Completion evidence

- `work/CHANGE_CONTRACT.md`
- `work/PLAN.md`
- focused source diff
- passing `npm run verify`
- `work/RECOVERY.md`
- `work/REVIEW.md`
- one justified improvement to the reusable skill

## Recovery and reset

If the implementation becomes unclear, preserve the work notes, restore only `src/policy.ts` from the workshop start tag/branch, rerun the baseline test, and restart from the accepted plan. Never reset or delete the whole customer repository.

Facilitators can use `facilitator/reference-solution/policy.ts` only to validate that the lab remains solvable; it is not participant evidence.
