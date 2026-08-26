# Provider and operating-system smoke matrix

This matrix is intentionally incomplete. A documentation review, deterministic reference verifier, or successful result on a different provider/OS is not a smoke pass. Link one completed `PILOT_EVIDENCE` record per cell before changing its status.

Status values: `NOT RUN`, `PASS`, `PASS-WITH-LIMITATION`, `FAIL`, `NOT APPLICABLE` (with rationale).

## Core interaction matrix

| Workshop | Codex | Claude Code | Antigravity / Gemini | GitHub Copilot |
| --- | --- | --- | --- | --- |
| Reliable coding-agent loop | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Spec-driven greenfield slice | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Customize a coding agent | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Application-agent contract | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| .NET modernization adapter | NOT RUN | NOT RUN | NOT RUN | NOT RUN |
| Java/Spring modernization adapter | NOT RUN | NOT RUN | NOT RUN | NOT RUN |

## Operating-system matrix

| Workshop/runtime | Windows | macOS | Linux | Required evidence |
| --- | --- | --- | --- | --- |
| Node.js starter/customization/spec labs | NOT RUN | deterministic verifier PASS; independent interaction NOT RUN | CI pending public push | setup, known-red, interaction, final gate, recovery |
| Python application-agent deterministic layer | NOT RUN | deterministic verifier PASS | CI pending public push | Python discovery, contract, known-red, four safety cases |
| Google Agents CLI / ADK behavior extension | NOT RUN | NOT RUN | NOT RUN | CLI/model/runtime versions, cases, trace, refusal, readiness decision |
| .NET modernization implementation | NOT RUN | assessment-only adapter | assessment-only adapter | Windows/Visual Studio/.NET, pinned source, focused/full results, diff |
| Java/Spring modernization implementation | NOT RUN | NOT RUN | NOT RUN | Java/Maven wrapper, pinned source, focused/full results, diff |

## Per-cell completion rule

A cell can become `PASS` only when its linked record proves:

1. the exact released lab version and provider surface were used;
2. deterministic preflight matched the documented starting state;
3. the participant completed the journey without facilitator solution leakage;
4. required artifacts and final verification passed;
5. recovery and residual-risk understanding were demonstrated;
6. setup, completion time, interventions, defects, and limitations were recorded;
7. no customer data, credentials, or non-public source entered the public evidence.

## Release rule

Do not claim a provider or OS as supported when its required cell is `NOT RUN` or `FAIL`. `PASS-WITH-LIMITATION` must be visible in learner prerequisites and facilitator guidance. Update this matrix and the relevant runbook in the same reviewed change.
