# Facilitator runbook — Brownfield Java/Spring modernization

## Purpose

Teach characterization-first architectural modernization on a familiar public Spring codebase. Protect the single owner-search seam and prevent a bounded workshop from turning into a framework, database, UI, or cloud rewrite.

## Before the session

- Verify the exact source lock, Apache-2.0 file, module/test paths, and commit availability.
- Prepare disposable pinned checkouts; do not edit the adapter repository or a participant’s real project.
- Run the adapter verifier and, for an implementation session, the focused and full upstream Maven gates.
- Confirm Java 17+, Git, selected coding assistant, and approved network access for first dependency resolution.
- Prepare the assessment-only fallback for environments that cannot resolve upstream dependencies.

## Timing

| Time | Activity | Facilitator gate |
| --- | --- | --- |
| 0–20 | source preflight and provider choice | pin, license, clean disposable copy, and baseline are understood |
| 20–60 | current-state assessment | owner-search claims cite exact source or tests |
| 60–95 | modernization contract | one seam, behavior, exclusions, stop conditions, and rollback are accepted |
| 95–135 | characterization | zero/one/many, blank/trimmed, and page behavior are retained |
| 135–185 | bounded extraction | diff stays within accepted owner-search files |
| 185–220 | focused and full verification | actual Maven output and reviewed diff are retained |
| 220–240 | decision | outcome, residual risk, rollback, and next slice are owned |

## Intervention ladder

1. Ask which source or test proves the current behavior.
2. Ask whether the proposed edit belongs to MVC, application policy, or a future decision.
3. Ask which case would detect behavior drift before implementation.
4. Stop at the last green checkpoint and restore only the accepted files.
5. Use reference evidence to repair artifact structure, never to claim a learner implementation passed.

## Likely failure modes

- Calling a current Spring version “legacy” without evidence.
- Mixing extraction with framework, repository, template, or API changes.
- Moving code without creating a meaningful testable boundary.
- Treating compilation or one focused test as full behavioral parity.
- Using upstream `main` instead of the source lock.
- Omitting Apache-2.0 attribution from a distributed derivative.

## Recovery and reset

Retain `work/`, create a fresh pinned source checkout, restore only the affected owner-search files, and reapply the accepted slice. When dependencies or Java prerequisites fail, complete the assessment/contract route and mark implementation evidence missing.

## Technical smoke record

Record source commit, Java and Maven-wrapper versions, OS, provider surface/version, dependency-resolution state, focused and full test results, selected seam, diff review, adapter gate, tester, duration, and evidence link. Test every claimed OS/provider combination separately.

## Pilot record

Capture setup time, baseline success, first accepted contract, scope-drift events, characterization quality, number of interventions, recovery success, completion time, and whether the learner can explain the architecture decision without provider terminology.
