# Upstream source record

## Selection

- Repository: `spring-projects/spring-petclinic`
- Revision: `88e37c15cf6fc8490b01bc3e8e2c800cec1ac272`
- Verified: 26 August 2026
- License: Apache-2.0 (`license.txt` upstream)
- Required runtime: Java 17 or newer; Maven wrapper included upstream

The canonical Spring Petclinic is broadly understood, runs without a paid account, and provides real controllers, repositories, persistence, templates, and tests. The pinned revision declares Spring Boot 4.1.0 and already has substantial quality controls.

## Honest modernization boundary

This workshop does **not** call the pinned application a legacy framework. It uses an established brownfield codebase to practice an incremental architectural modernization: isolate owner-search orchestration from `OwnerController` behind a focused application boundary while preserving routes, views, pagination, repository behavior, validation, and observable test results.

The first seam is intentionally narrow:

- characterize `/owners` search, whitespace handling, zero/one/many results, and pagination;
- define what remains MVC-owned and what can move behind a service boundary;
- make one accepted extraction;
- prove controller behavior and record the rollback.

Database migration, Spring version changes, template rewrites, API conversion, containers, and cloud deployment are separate decisions.

## Attribution rule

The workshop repository stores only this adapter and source lock. Participants clone the upstream source into an ignored disposable directory. If a derivative copy is distributed, retain the upstream license and notices and mark modified files as required by Apache-2.0.
