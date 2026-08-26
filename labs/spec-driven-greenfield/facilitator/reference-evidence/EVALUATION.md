# Reference evaluation record

## Results

The facilitator verifier proves the untouched starter baseline is green, the starter acceptance suite is red for the intended missing policy, and the reference source passes both suites. This establishes solvability; it is not a substitute for learner output.

## Traceability

- **REQ-001:** `allows a bounded low-risk request inside the window` passes.
- **REQ-002:** `rejects a request outside 01:00–05:00 UTC` passes at both edges.
- **REQ-003:** `rejects durations outside 1–120 minutes before approval logic` passes at both edges.
- **REQ-004:** `routes unapproved high-risk work to a human` passes.
- **REQ-005:** `allows an approved high-risk request only when all hard bounds pass` proves both approval and precedence.

## Residual risk

The tests do not prove production time handling, authorization, scheduling conflicts, audit integrity, concurrency, deployment controls, or behavior outside the synthetic object contract. Model/provider quality also requires separate interaction evidence.

## Next safe action

Pilot the self-paced route with an independent learner. After that evidence, consider a separately specified approval-verification adapter; do not add scheduling side effects to the starter slice.
