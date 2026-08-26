import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workRoot = process.env.JAVA_MODERNIZATION_EVIDENCE_ROOT
  ? resolve(process.env.JAVA_MODERNIZATION_EVIDENCE_ROOT)
  : resolve(labRoot, "work");

const requirements = [
  ["ASSESSMENT.md", ["## Source evidence", "## Risk-ranked seams", "## Missing evidence"]],
  ["MODERNIZATION_CONTRACT.md", ["## Selected seam", "## Observable behavior", "## Non-goals", "## Stop conditions", "## Rollback"]],
  ["CHARACTERIZATION.md", ["## Before", "## After", "## Commands and results", "## What this does not prove"]],
  ["DECISION.md", ["## Outcome", "## Residual risk", "## Rollback", "## Next safe slice"]],
];

for (const [file, headings] of requirements) {
  const content = await readFile(resolve(workRoot, file), "utf8");
  assert.doesNotMatch(content, /TODO|TBD|<replace/i, `${file} still contains a placeholder`);
  for (const heading of headings) assert.ok(content.includes(heading), `${file} is missing ${heading}`);
  assert.ok(content.length > 240, `${file} is too small to be reviewable evidence`);
}

process.stdout.write("Java modernization evidence verified: assessment, contract, characterization, and decision packages are structurally complete.\n");
