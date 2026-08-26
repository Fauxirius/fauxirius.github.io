# Reference characterization — structure only

## Before

The expected matrix includes null, blank, trimmed, unknown, single-match, multiple-match, and page selection inputs. Evidence must identify the repository argument and MVC result for each case. This reference describes the required matrix but does not claim it was executed on a participant machine.

## After

The same focused cases and full upstream test command must pass after the bounded extraction. Compare retained results and inspect the diff for route, view, repository, validation, pagination, or public-contract drift.

## Commands and results

Use `./mvnw -Dtest=OwnerControllerTests test` for the focused gate and `./mvnw test` for the broader gate on macOS/Linux; use `mvnw.cmd` equivalents on Windows. Record actual outputs, revision, Java version, OS, and provider surface in the learner package.

## What this does not prove

Unit and MVC tests do not prove production database parity, template accessibility, performance, concurrency, native-image behavior, container behavior, or operational rollout safety. Those require separate evidence and decisions.
