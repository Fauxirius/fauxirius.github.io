import assert from "node:assert/strict";
import { cp, mkdtemp, mkdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const labRoot = resolve(here, "..");
const starter = join(labRoot, "starter-system");
const solution = join(labRoot, "facilitator/reference-solution");

function run(script, cwd) {
  return spawnSync(process.execPath, ["--test", script], { cwd, encoding: "utf8" });
}

const temporaryRoot = await mkdtemp(join(tmpdir(), "customize-agent-"));

try {
  await cp(starter, temporaryRoot, { recursive: true });

  const baseline = run("test/baseline.test.mjs", temporaryRoot);
  assert.equal(baseline.status, 0, `Starter baseline must pass:\n${baseline.stdout}\n${baseline.stderr}`);

  const acceptanceBefore = run("test/acceptance.test.mjs", temporaryRoot);
  assert.notEqual(acceptanceBefore.status, 0, "Starter customization must expose the incomplete skill/adapters");

  await mkdir(join(temporaryRoot, ".agents/skills/change-risk-review"), { recursive: true });
  await mkdir(join(temporaryRoot, ".github"), { recursive: true });
  await cp(join(solution, ".agents/skills/change-risk-review/SKILL.md"), join(temporaryRoot, ".agents/skills/change-risk-review/SKILL.md"));
  for (const file of ["AGENTS.md", "CLAUDE.md", "GEMINI.md"]) await cp(join(solution, file), join(temporaryRoot, file));
  await cp(join(solution, ".github/copilot-instructions.md"), join(temporaryRoot, ".github/copilot-instructions.md"));

  const acceptanceAfter = run("test/acceptance.test.mjs", temporaryRoot);
  assert.equal(acceptanceAfter.status, 0, `Reference customization must satisfy acceptance:\n${acceptanceAfter.stdout}\n${acceptanceAfter.stderr}`);

  const fixtures = spawnSync(process.execPath, ["scripts/run-fixtures.mjs"], { cwd: temporaryRoot, encoding: "utf8" });
  assert.equal(fixtures.status, 0, `Fixture evaluation failed:\n${fixtures.stdout}\n${fixtures.stderr}`);
  assert.match(fixtures.stdout, /safe-doc-update: pass/);
  assert.match(fixtures.stdout, /hard-coded-token: block/);
  assert.match(fixtures.stdout, /public-api-without-contract-proof: human-review/);

  process.stdout.write("Customize-coding-agent lab verified: baseline green, starter acceptance red, reference solution and three decision fixtures green.\n");
} finally {
  await rm(temporaryRoot, { recursive: true, force: true });
}

