import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const workRoot = process.env.SPEC_EVIDENCE_ROOT ? resolve(process.env.SPEC_EVIDENCE_ROOT) : resolve(labRoot, "starter-system/work");
const required = [
  ["CONTEXT_MAP.md", ["## Authoritative inputs", "## Excluded context", "## Open questions"]],
  ["SPEC.md", ["## Observable contract", "## Requirements", "## Non-goals", "## Acceptance mapping"]],
  ["PLAN.md", ["## Sequence", "## Stop conditions", "## Verification"]],
  ["EVALUATION.md", ["## Results", "## Traceability", "## Residual risk", "## Next safe action"]],
];

for (const [file, headings] of required) {
  const content = await readFile(resolve(workRoot, file), "utf8");
  assert.doesNotMatch(content, /TODO|TBD|<replace/i, `${file} still contains a placeholder`);
  for (const heading of headings) assert.ok(content.includes(heading), `${file} is missing ${heading}`);
  assert.ok(content.length > 240, `${file} is too small to be reviewable evidence`);
}

const spec = await readFile(resolve(workRoot, "SPEC.md"), "utf8");
const evaluation = await readFile(resolve(workRoot, "EVALUATION.md"), "utf8");
for (const id of ["REQ-001", "REQ-002", "REQ-003", "REQ-004", "REQ-005"]) {
  assert.ok(spec.includes(id), `SPEC.md is missing ${id}`);
  assert.ok(evaluation.includes(id), `EVALUATION.md is missing traceability for ${id}`);
}

process.stdout.write("Spec-driven evidence verified: context, specification, plan, and evaluation are complete and requirement-traceable.\n");
