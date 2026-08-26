# Facilitator runbook — Reliable coding-agent loop

## Purpose

Teach the evidence-backed engineering loop, not prompt memorization. Participants choose one provider and complete the same mission.

## Before the session

- Run the root repository `npm test` verifier.
- Confirm the lab start state: baseline green, acceptance red for the known missing rule.
- Confirm provider accounts and Node.js 22+ are available.
- Ask participants to work in a disposable branch or isolated workspace.
- Remind participants that the lab uses synthetic data and that customer material must not be copied into the public repository.

## Timing

| Time | Activity | Facilitator gate |
| --- | --- | --- |
| 0–10 | setup and provider choice | baseline passes; acceptance fails for known reason |
| 10–25 | change contract | current behaviour is supported by repository evidence |
| 25–40 | plan | scope and precedence risk are explicit |
| 40–65 | implementation | diff is bounded; tests are not weakened |
| 65–75 | intentional recovery | participant explains a failing boundary case |
| 75–85 | verification and review | both suites pass; residual risk is stated |
| 85–90 | reusable skill reflection | captured lesson is portable, not solution-specific |

## Intervention ladder

1. Ask which artifact defines the expected behaviour.
2. Ask which file or test supports the participant’s assumption.
3. Ask the participant to compare operator boundaries and rule precedence.
4. Point to one relevant test name without explaining the fix.
5. Use the reference solution only to restore a broken facilitation environment.

## Likely failure modes

- Implementing `>` instead of `>=` at the threshold.
- Checking loyalty priority before the retry/manual-review guard.
- Changing the response shape or existing reason codes.
- Editing acceptance tests to make the suite green.
- Allowing the agent to make unrelated formatting/refactoring changes.
- Reporting success after compilation without running both suites.

## Pilot record

Record setup time, first-plan time, first-green time, number of interventions, recovery success, completion evidence quality, and whether the participant can explain the method without provider terminology.

## Technical smoke record

Before a customer-ready release, record date, operating system, provider surface/version, setup result, baseline result, acceptance result, interaction result, completion time, tester, and linked evidence. A documentation review is not a smoke pass.
