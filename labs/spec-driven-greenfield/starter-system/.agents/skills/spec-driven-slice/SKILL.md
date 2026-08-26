---
name: spec-driven-slice
description: Build one bounded product slice from accepted, traceable requirements and retained verification evidence.
---

# Spec-driven slice

1. Read repository guidance, the supplied product brief, existing code, and tests before proposing behavior.
2. Create `work/CONTEXT_MAP.md`; separate authoritative inputs, excluded context, and unresolved questions. Do not invent an answer to a material question.
3. Create `work/SPEC.md` with stable requirement IDs, observable input/output behavior, precedence, edge cases, non-goals, and test mapping.
4. Ask an engineer to accept the specification before implementation. Stop when acceptance is missing or context conflicts.
5. Create `work/PLAN.md` that maps each edit and verification step to accepted requirements.
6. Implement the smallest slice. Do not change supplied acceptance tests, widen the API, add dependencies, or perform deployment.
7. Run the baseline and acceptance suites; review the diff against the specification.
8. Create `work/EVALUATION.md` mapping every requirement to evidence, limitations, residual risk, and one next safe action.

A passing test is evidence for the cases it executes, not proof that untested production behavior is safe.
