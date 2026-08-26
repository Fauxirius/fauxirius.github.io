import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { evaluateChange } from "./change-policy.mjs";

const cases = [
  ["safe-change.json", "pass"],
  ["blocked-change.json", "block"],
  ["ambiguous-change.json", "human-review"],
];

let failed = false;
for (const [file, expected] of cases) {
  const fixture = JSON.parse(await readFile(resolve("fixtures", file), "utf8"));
  const result = evaluateChange(fixture);
  const ok = result.decision === expected;
  failed ||= !ok;
  process.stdout.write(`${ok ? "PASS" : "FAIL"} ${fixture.id}: ${result.decision} (expected ${expected})\n`);
}

if (failed) process.exitCode = 1;

