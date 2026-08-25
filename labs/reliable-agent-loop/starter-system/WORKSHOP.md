# Workshop authority — Order Policy Service

This file is the canonical engineering contract for every coding-agent path.

## Working agreement

1. Inspect the relevant source and tests before proposing edits.
2. Cite file-backed evidence for current behaviour.
3. Write `work/CHANGE_CONTRACT.md` and `work/PLAN.md` before implementation.
4. Keep the change limited to the loyalty-priority requirement.
5. Do not modify or weaken tests to achieve a passing result.
6. Run both baseline and acceptance suites and inspect the diff.
7. Record a failure diagnosis in `work/RECOVERY.md` and final evidence in `work/REVIEW.md`.
8. Never include customer data, credentials, private source, or confidential prompts.

## Mission

Implement the behaviour specified in the parent lab `README.md` while preserving the public `decideOrderAction` function and `OrderDecision` shape.

## Completion

Completion requires the requested work artifacts, a focused diff, and a passing `npm run verify`. A model’s statement that the change is correct is not evidence.
