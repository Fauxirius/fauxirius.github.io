# Brownfield modernization — Java/Spring source adapter

- **Version:** 0.1.0-source-lock
- **Status:** source and evidence adapter verified; implementation smoke matrix pending
- **Owner:** Deepak Yadav
- **Audience:** enterprise Java engineers, intermediate to advanced
- **Duration:** half-day core; full-day implementation extension
- **Supported formats:** half-day facilitated, full-day facilitated, self-paced assessment
- **Tested operating systems:** adapter on macOS; upstream implementation matrix pending
- **Upstream:** Spring Projects `spring-petclinic`, Apache-2.0

## Outcome

Practice an incremental architectural modernization in a realistic public Spring Boot codebase. Establish behavior first, isolate one owner-search seam, make one accepted extraction, and retain a reviewer-ready decision with rollback and residual risk.

The pinned application is current Spring software. This lab does not mislabel it as an obsolete framework; the modernization is a bounded service-boundary improvement inside an established brownfield system.

## Mission

Characterize the `/owners` search flow, define the boundary between MVC orchestration and application policy, extract one accepted owner-search seam, and preserve routes, views, repository calls, validation, pagination, and observed results.

## Preflight

From `labs/modernization-java`:

```bash
node scripts/preflight.mjs
node scripts/prepare-upstream.mjs --check
```

Create a disposable pinned checkout only when network access is approved:

```bash
node scripts/prepare-upstream.mjs --prepare
```

Then, from the prepared upstream repository, confirm Java 17+ and the known starting state:

```bash
./mvnw -Dtest=OwnerControllerTests test
./mvnw test
```

On Windows use `mvnw.cmd`. Record exact Java, Maven-wrapper, OS, provider-surface, and result versions. If the upstream build cannot run, complete the assessment-only route and do not claim implementation completion.

## Neutral workflow

1. Read `source-lock.json`, `UPSTREAM.md`, the owner controller/repository/model, focused controller tests, build file, and license.
2. Write `work/ASSESSMENT.md` from the supplied template with source citations and risk-ranked seams.
3. Write and obtain acceptance for `work/MODERNIZATION_CONTRACT.md`; select exactly one owner-search boundary.
4. Add or strengthen characterization before implementation.
5. Make the smallest accepted extraction, inspect the diff, and rerun focused plus full checks.
6. Complete `work/CHARACTERIZATION.md` and `work/DECISION.md`; run the evidence gate.

## Provider entry points

Choose exactly one file under `provider-adapters/`. The coding assistant may change; the pinned source, mission, stop conditions, verification, and completion evidence do not.

## Bounded starter brief

Included: owner-search input normalization, result classification, page behavior, one application boundary, focused characterization, rollback, and decision evidence.

Excluded: Spring upgrades, database migration, repository redesign, REST conversion, template redesign, container/cloud deployment, and unrelated owner/pet/vet behavior.

## Stage checkpoints

- **Assess:** every current-state claim cites an exact source/test/build artifact.
- **Contract:** one seam, observable behavior, non-goals, stop conditions, files, and rollback are accepted.
- **Modernize:** pre-change evidence exists and the reviewed diff stays within the contract.
- **Prove:** focused/full checks and evidence structure pass; residual risk remains explicit.

## Completion evidence

- source-backed assessment and risk ranking;
- accepted modernization contract;
- retained pre-change and post-change focused/full Maven output;
- reviewed bounded diff;
- characterization record stating what the checks do not prove;
- decision with outcome, rollback, residual risk, and next safe slice;
- passing `node scripts/verify-evidence.mjs`.

## Customer overlay

Complete the public source route first. In a customer environment, keep assessment and execution inside customer-controlled repositories and approved tools. Never copy customer source, logs, architecture, prompts, or policies into this public project.

## Recovery

Stop at the last green checkpoint. Preserve the evidence files, recreate the pinned upstream source in a fresh disposable copy, and reapply only the accepted seam. Never reset or delete a whole customer repository.
