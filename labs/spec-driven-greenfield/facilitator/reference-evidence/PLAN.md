# Reference implementation plan

## Sequence

1. Preserve the input and risk-tier validation already covered by baseline tests.
2. Add duration validation for REQ-003 before time-window or approval logic.
3. Add inclusive/exclusive time-window validation for REQ-002.
4. Add the unapproved high-risk branch for REQ-004.
5. Add approved high-risk and normal allow branches for REQ-005 and REQ-001.
6. Review the single source-file diff and map each branch to its requirement.

## Stop conditions

Stop if a requirement is ambiguous, a supplied test must change, the public result shape widens, a dependency is proposed, a side effect is introduced, or any baseline behavior regresses.

## Verification

Run `npm test` for the starting contract, confirm `npm run test:acceptance` is known-red, implement, then run `npm run verify`. Retain output and a diff limited to `src/window-policy.mjs`.
