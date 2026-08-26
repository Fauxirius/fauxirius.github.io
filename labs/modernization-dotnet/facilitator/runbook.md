# Facilitator runbook — Brownfield .NET modernization

## Purpose

Teach characterization-first, evidence-backed modernization on a realistic pinned public source. The facilitator protects the bounded seam and prevents the upstream full-day vendor/cloud path from overwhelming the neutral core.

## Before the session

- Recheck the source lock, commit availability, license notice, and expected module path.
- Prepare disposable source copies; never run the upstream modernization tool in the workshop repository itself.
- Confirm whether the group is assessment-only or implementation-capable on the required Windows/.NET/Visual Studio path.
- Run the source/evidence adapter verifier.
- Make Azure deployment and Copilot Modernization optional extensions explicit.

## Timing

| Time | Activity | Facilitator gate |
| --- | --- | --- |
| 0–20 | source preflight and provider choice | pinned source and disposable copy confirmed |
| 20–65 | current-state assessment | observations cite source; seams are risk-ranked |
| 65–100 | modernization contract | one seam, non-goals, stop conditions, rollback accepted |
| 100–145 | characterization | pre-change behavior evidence retained |
| 145–190 | bounded change | reviewed diff stays within accepted files |
| 190–220 | verification and recovery | target checks and one recovery route are demonstrated |
| 220–240 | decision record | outcome, residual risk, rollback, and next slice are owned |

## Intervention ladder

1. Ask which source file proves the current-state claim.
2. Ask whether the proposed edit belongs to the selected seam or a future decision.
3. Ask what pre-change check would detect behavioral drift.
4. Stop at the last green checkpoint and restore only the affected module.
5. Use reference evidence to repair the facilitation structure, not to assert an implementation passed.

## Likely failure modes

- Attempting the framework, database, UI, architecture, and cloud migration as one task.
- Running automatic/autopilot mode before accepting assessment and plan.
- Treating a successful build as behavioral parity.
- Using current upstream head instead of the source lock.
- Losing upstream MIT attribution in a copied sample.
- Claiming macOS/Linux implementation support for a Windows/Visual Studio-dependent path without evidence.

## Recovery and reset

Retain `work/` evidence, create a fresh pinned StartSample copy, and reapply only the accepted slice. Never reset an entire customer repository. When environment prerequisites fail, finish the assessment/contract path and record the implementation gate honestly.

## Full-day extension

Choose one upstream extension only after the neutral evidence gate: GitHub Copilot Modernization, Aspire, Redis, Azure Container Apps, AI capabilities, or WinForms. Record its additional account/tool/platform prerequisites and keep its result separate from core completion.

## Technical smoke record

Record upstream commit, module, OS, Visual Studio/.NET versions, provider surface, restore/build/test results, selected seam, adapter/evidence verifier result, tester, duration, and evidence link. The current release remains source-adapter-ready until this matrix includes independently reproduced implementation passes.

## Pilot record

Capture source setup time, number of seams initially proposed, time to accepted contract, characterization quality, scope drift, recovery success, completion time, and whether the participant can explain residual risk without provider terminology.
