# Brownfield modernization — .NET source adapter

- **Version:** 0.1.0-source-lock
- **Status:** source and evidence adapter verified; implementation smoke matrix pending
- **Owner:** Deepak Yadav
- **Audience:** enterprise .NET engineers, intermediate to advanced
- **Duration:** half-day core; full-day extension
- **Supported formats:** half-day facilitated, full-day facilitated, self-paced assessment
- **Tested operating systems:** adapter on macOS; implementation requires the upstream Windows/Visual Studio matrix
- **Upstream:** Azure Samples `modernize-monolith-workshop`, MIT

## Why this source

The upstream workshop provides a realistic eShopLite modernization journey and explicit start samples. This adapter pins one public revision and extracts a provider-neutral engineering core. Azure deployment and GitHub Copilot Modernization remain optional upstream extensions.

## Pinned source

See `source-lock.json`. The first neutral implementation exercise uses:

```text
3-modernize-with-github-copilot/StartSample/src/eShopLite.StoreCore
```

At the pinned revision, this post-upgrade .NET application still exposes useful brownfield seams: legacy namespace references, synchronous service APIs, in-memory persistence, SystemWebAdapters/YARP remnants, and limited characterization evidence.

## Preflight

```bash
node scripts/preflight.mjs
node scripts/prepare-upstream.mjs --check
```

To create a disposable pinned working copy:

```bash
node scripts/prepare-upstream.mjs --prepare
```

The script never replaces an existing target. It checks out the exact commit into `.workshop-cache/modernize-monolith-workshop` and verifies the expected module path.

## Mission

Assess the eShopLite StoreCore module, choose **one** modernization seam, add characterization evidence, make one bounded change, and deliver a reviewer-ready decision with rollback and residual risk.

Recommended first seam: modernize the service boundary around `StoreService` without changing the products/stores returned to callers. Treat namespace cleanup, async APIs, persistence changes, YARP removal, and frontend conversion as separate decisions unless the accepted contract explicitly groups them.

## Stage 1 — Assess (45 minutes)

Read the project file, `Program.cs`, service boundary, data context, models, and callers. Create `work/ASSESSMENT.md` from `templates/ASSESSMENT.template.md`.

Inventory:

- current runtime and packages;
- observed product/store behavior;
- namespace, service, persistence, and compatibility seams;
- missing tests and operational assumptions;
- source-backed risk ranking.

## Stage 2 — Contract (35 minutes)

Create `work/MODERNIZATION_CONTRACT.md`. Select one seam and record:

- current and target behavior;
- explicit non-goals;
- characterization approach;
- files expected to change;
- rollback and stop conditions.

An engineer must accept the contract before implementation.

## Stage 3 — Modernize (75 minutes)

Create a test project or the smallest suitable characterization harness. Establish the pre-change behavior, then implement one accepted slice. Review the diff before running the target checks.

Do not combine framework, database, frontend, and architectural decomposition into one unreviewable agent task.

## Stage 4 — Prove (45 minutes)

Create:

- `work/CHARACTERIZATION.md` with commands and before/after evidence;
- `work/DECISION.md` with outcome, residual risk, rollback, and next safe slice.

Run:

```bash
node scripts/verify-evidence.mjs
```

The evidence gate validates the review package. It does not claim the .NET application is correct; retain the actual build/test output as cited evidence.

## Completion evidence

- `work/ASSESSMENT.md` with source-backed current state and risk-ranked seams;
- `work/MODERNIZATION_CONTRACT.md` with one accepted seam and explicit non-goals;
- retained pre-change and post-change build/test output;
- reviewed bounded source diff;
- `work/CHARACTERIZATION.md` stating what the checks do and do not prove;
- `work/DECISION.md` with outcome, residual risk, rollback, and next safe slice;
- passing `node scripts/verify-evidence.mjs` structure gate.

## Provider entry points

Choose one adapter under `provider-adapters/` and stay on that path. The selected coding assistant changes the execution surface, not the mission, evidence, or completion gate.

## Full-day extension

After the neutral core passes, optionally continue with one upstream-specific module such as GitHub Copilot Modernization, Aspire, or Azure Container Apps. Label the extension and its prerequisites clearly; it is not part of the core completion result.

## Recovery

Stop at the last green checkpoint. Preserve the assessment and decision artifacts, recreate only the upstream StartSample in a fresh disposable copy, and reapply the accepted slice. Never reset or delete a whole customer repository to recover from a workshop step.
