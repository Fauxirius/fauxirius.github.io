# Modernization contract

## Selected seam

Add characterization around the StoreService products/stores behavior, then modernize only the accepted service boundary while preserving the observable collections returned to callers.

## Non-goals

No database-provider migration, frontend conversion, YARP/SystemWebAdapters removal, cloud deployment, broad namespace rewrite, or microservice extraction is included.

## Stop conditions

Stop on a failing existing behavior check, unexpected caller contract, unreviewable diff, unavailable build prerequisites, or any change outside the accepted service and test files.

## Rollback

Restore the selected service/test slice from the pinned StartSample, rerun the pre-change checks, and retain the assessment plus failed evidence for the next decision.

