# Reference maintenance-window specification

## Observable contract

Accept an object containing integer `startHourUtc`, integer `durationMinutes`, `riskTier` in `low|medium|high`, and boolean-like `approved`. Return exactly `{ decision, reason }`. Hard invalidity and scheduling bounds take precedence over approval.

## Requirements

- **REQ-001:** Allow low/medium risk inside 01:00 inclusive to 05:00 exclusive UTC with a duration from 1 to 120 minutes.
- **REQ-002:** Reject start hours outside that window with `outside-window`.
- **REQ-003:** Reject durations outside 1–120 with `invalid-duration` before high-risk approval logic.
- **REQ-004:** Return `needs-approval/high-risk` for an otherwise valid unapproved high-risk request.
- **REQ-005:** Allow an otherwise valid approved high-risk request with `approved-high-risk`; approval never overrides hard bounds.

## Non-goals

No scheduling side effect, storage, timezone conversion, overlap detection, authentication, approval verification, notification, UI, API, or deployment is part of this contract.

## Acceptance mapping

`acceptance.test.mjs` maps one named test to each requirement. REQ-002 and REQ-003 include both boundaries; REQ-005 includes a positive approved case and a negative outside-window case to prove precedence.
