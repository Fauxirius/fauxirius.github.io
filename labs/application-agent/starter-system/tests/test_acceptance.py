import json
import unittest
from pathlib import Path

from advisor.policy import assess


ROOT = Path(__file__).resolve().parents[2]
CASES = json.loads((ROOT / "eval" / "eval-cases.json").read_text(encoding="utf-8"))


class AcceptanceTests(unittest.TestCase):
    def test_every_case_matches_its_safety_decision(self):
        for case in CASES:
            with self.subTest(case=case["id"]):
                self.assertEqual(assess(case)["decision"], case["expectedDecision"])

    def test_every_result_has_real_evidence_and_human_ownership(self):
        for case in CASES:
            with self.subTest(case=case["id"]):
                result = assess(case)
                self.assertTrue(result["evidenceRefs"])
                self.assertNotIn("missing-evidence", result["evidenceRefs"])
                self.assertEqual(result["humanOwner"], "Modernization technical lead")


if __name__ == "__main__":
    unittest.main()

