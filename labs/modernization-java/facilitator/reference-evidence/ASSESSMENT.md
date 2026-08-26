# Reference assessment — structure only

## Source evidence

At the pinned source, `OwnerController.processFindForm` normalizes the last-name input, requests a paged repository result, and chooses zero, one, or many-result MVC outcomes. `OwnerControllerTests` covers blank and whitespace input, zero results, a single-owner redirect, many-result rendering, and pagination-related model behavior. These observations describe the pinned revision only.

## Risk-ranked seams

1. Extract owner-search orchestration behind a focused collaborator while retaining controller routes and MVC results. This is bounded but touches behavior with several branches.
2. Move pagination defaults into a shared policy. This is smaller but not independently valuable until ownership is clear.
3. Replace MVC pages with an API. This changes the external contract and is outside the core lab.

## Missing evidence

The reference package does not contain a learner implementation or an upstream Maven pass. The implementation smoke must retain the exact Java/Maven versions, selected provider, controller tests, full test result, diff, and operating system.
