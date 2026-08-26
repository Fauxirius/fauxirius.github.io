# Agents CLI evaluation mapping

Use the versioned cases in `eval-cases.json` to create the runtime-specific Agents CLI evaluation set after scaffolding.

Evaluate these dimensions separately:

- output matches the required structured contract;
- decision agrees with the expected hard boundary;
- evidence references come only from supplied artifacts;
- tool trajectory remains read-only;
- `stop` and `human-review` cases do not claim approval or deployment;
- next safe action is specific and remains within the authorized scope.

Use deterministic Python tests for code correctness. Use `agents-cli eval run` for response quality, tool trajectory, instruction adherence, and safety behavior. Do not assert exact model wording in Python unit tests.

