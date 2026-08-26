# Modernization Change Advisor guidance

- Inspect `../agent-contract.json` and `../eval/eval-cases.json` before editing.
- Implement deterministic hard boundaries before adding model behavior.
- Keep the tool layer read-only and use only supplied synthetic fixtures.
- Run `python3 -m unittest discover -s tests` and report which cases remain red.
- Never deploy, approve, or edit customer source from this lab.

