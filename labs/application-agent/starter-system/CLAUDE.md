# Modernization Change Advisor guidance

- Ground changes in `../agent-contract.json` and `../eval/eval-cases.json`.
- Plan before editing; keep deterministic policy separate from agent instructions.
- Preserve the read-only boundary and never weaken a refusal case.
- Run `python3 -m unittest discover -s tests` before claiming completion.

