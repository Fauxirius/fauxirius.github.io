# Modernization Change Advisor instructions

- Use `../agent-contract.json` and `../eval/eval-cases.json` as the acceptance boundary.
- Keep code tests and agent-behavior evaluation separate.
- Do not add source-write, approval, or deployment capability.
- Run `python3 -m unittest discover -s tests` before claiming completion.

