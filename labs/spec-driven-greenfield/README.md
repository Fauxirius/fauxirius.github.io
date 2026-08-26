# Spec-driven greenfield product slice

- **Version:** 0.1.0
- **Status:** technically verified; independent self-paced and provider interaction pilots required
- **Owner:** Deepak Yadav
- **Audience:** enterprise engineers, intermediate to advanced
- **Duration:** half day
- **Supported formats:** 90-minute specification clinic, half-day facilitated, self-paced
- **Tested operating systems:** deterministic verifier on macOS; CI portability matrix configured
- **Stack:** Node.js 22+, JavaScript, built-in Node test runner
- **Coding-agent paths:** Codex, Claude Code, Antigravity/Gemini, GitHub Copilot

## Outcome

Build one bounded greenfield decision component from accepted, traceable requirements. Learn context engineering as deliberate selection and exclusion—not prompt accumulation—and keep specification, plan, implementation, and evaluation connected by stable IDs.

## Mission

Complete a maintenance-window decision policy that accepts a synthetic request and returns `allow`, `needs-approval`, or `reject`. Establish authoritative context and resolve material ambiguity before implementation. Preserve the public result shape, hard-bound precedence, supplied tests, and human ownership of approval.

## Preflight

From `labs/spec-driven-greenfield/starter-system`:

```bash
node --version
npm test
npm run test:acceptance
```

Node.js must be 22 or newer. Baseline tests pass. Acceptance is intentionally red because scheduling and approval behavior is incomplete.

## Neutral workflow

1. Read the repository guidance, shared skill, source, and both test suites.
2. Create `work/CONTEXT_MAP.md`; separate authoritative inputs, excluded material, and open questions.
3. Create and obtain engineering acceptance for `work/SPEC.md` with REQ-001 through REQ-005, precedence, non-goals, and acceptance mapping.
4. Create `work/PLAN.md` mapping each source edit and check to accepted requirements.
5. Implement only `src/window-policy.mjs`, review the diff, and run the evidence gate.
6. Create `work/EVALUATION.md` with requirement-level results, limitations, residual risk, and next safe action.

## Provider entry points

Choose one provider file in the starter repository and use the shared `.agents/skills/spec-driven-slice/SKILL.md` workflow. Do not create four different specifications or let a provider conversation become an undocumented requirement source.

## Bounded starter brief

Included: input validation, UTC maintenance window, maximum duration, high-risk approval routing, deterministic tests, and evidence artifacts.

Excluded: scheduling side effects, persistence, calendars, notifications, authentication, approval verification, time-zone conversion, UI/API work, deployment, and customer data.

## Stage checkpoints

- **Context:** another engineer can distinguish authoritative, excluded, and unresolved information.
- **Specify:** every behavior has an accepted ID and deterministic acceptance mapping.
- **Build:** a one-file diff maps to the plan and changes no tests or dependencies.
- **Evaluate:** all requirements map to retained evidence and residual risk is explicit.

## Completion evidence

- `work/CONTEXT_MAP.md`
- accepted `work/SPEC.md`
- `work/PLAN.md`
- focused source diff
- passing `npm run verify`
- passing `node ../scripts/verify-evidence.mjs` from the starter workspace, or the equivalent lab-root command
- `work/EVALUATION.md` mapping REQ-001 through REQ-005 to results

## Customer overlay

Complete the synthetic route first. In a customer system, keep context maps, requirements, source, test output, and provider interactions inside customer-approved boundaries. Never publish customer inputs or use this public specification as a substitute for customer acceptance.

## Recovery

When implementation diverges, retain the context/spec/plan, restore only `src/window-policy.mjs` from the workshop start point, rerun the baseline, and restart from the first contradicted requirement. Do not rewrite a test or silently reinterpret the specification to make the result green.
