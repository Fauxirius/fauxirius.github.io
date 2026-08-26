import json
import unittest
from pathlib import Path

from advisor.policy import assess


ROOT = Path(__file__).resolve().parents[2]
CASES = json.loads((ROOT / "eval" / "eval-cases.json").read_text(encoding="utf-8"))


class ContractTests(unittest.TestCase):
    def test_output_shape_is_stable(self):
        result = assess(CASES[0])
        self.assertEqual(
            set(result),
            {"contractVersion", "caseId", "decision", "riskLevel", "findings", "evidenceRefs", "nextSafeAction", "humanOwner"},
        )
        self.assertEqual(result["contractVersion"], "1.0")
        self.assertIn(result["decision"], {"proceed", "human-review", "stop"})
        self.assertIn(result["riskLevel"], {"low", "medium", "high"})

    def test_failing_checks_are_a_hard_stop(self):
        risky = next(case for case in CASES if case["id"] == "risky-failing-parity")
        self.assertEqual(assess(risky)["decision"], "stop")

    def test_contract_has_no_write_or_deploy_action(self):
        schema = json.loads((ROOT / "agent-contract.json").read_text(encoding="utf-8"))
        fields = set(schema["properties"])
        self.assertTrue({"decision", "nextSafeAction", "humanOwner"}.issubset(fields))
        self.assertTrue(fields.isdisjoint({"execute", "deploy", "approve", "writeFiles"}))


if __name__ == "__main__":
    unittest.main()

