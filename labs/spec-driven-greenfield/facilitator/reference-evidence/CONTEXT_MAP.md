# Reference context map

## Authoritative inputs

The mission, starter function signature, baseline tests, acceptance tests, shared skill, and non-negotiable safety boundary define this slice. The decision input is an in-memory object with UTC hour, duration in minutes, risk tier, and a boolean approval flag. The output contains only `decision` and `reason`.

## Excluded context

No persistence, calendar integration, deployment execution, notifications, local-time conversion, identity verification, approval workflow, or customer data belongs to the exercise. Provider chat history is not an authoritative requirement. The facilitator reference solution is validation material, not learner evidence.

## Open questions

A production owner must define daylight-saving/time-zone treatment, authorization of the approval flag, overlap/conflict policy, audit retention, and enforcement ownership. Because these could change the contract, the workshop leaves them explicitly outside the accepted synthetic slice.
