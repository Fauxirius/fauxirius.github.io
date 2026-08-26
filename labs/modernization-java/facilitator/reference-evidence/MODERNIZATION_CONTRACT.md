# Reference modernization contract — structure only

## Selected seam

Introduce one application-level owner-search boundary for query normalization and zero/one/many result classification. Keep the existing controller endpoints and repository contract. The accepted file list must be written before editing and should remain within the owner package plus its focused tests.

## Observable behavior

`GET /owners` must preserve parameterless and whitespace-only broad search, last-name prefix lookup, not-found validation, single-owner redirect, many-owner list rendering, pagination attributes, and the current page-size behavior evidenced by the pinned tests.

## Non-goals

No Spring Boot upgrade, database change, repository query rewrite, Thymeleaf redesign, REST conversion, container work, or cloud deployment. Do not combine owner creation/update, pet visits, or veterinary flows with this slice.

## Stop conditions

Stop when a route/view/repository contract changes, an existing controller test regresses, the diff widens beyond the accepted owner-search seam, or a proposed behavior lacks characterization.

## Rollback

Restore only the accepted changed files from the disposable pinned checkout, rerun focused owner-controller tests and the full upstream test command, and retain the rejected decision plus failure output.
