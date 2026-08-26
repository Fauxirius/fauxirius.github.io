import assert from "node:assert/strict";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnPython } from "../../../scripts/python-command.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const labRoot = resolve(here, "..");
const starter = join(labRoot, "starter-system");
const evalDir = join(labRoot, "eval");
const contract = join(labRoot, "agent-contract.json");
const referencePolicy = join(labRoot, "facilitator/reference-solution/policy.py");
const temporaryRoot = await mkdtemp(join(tmpdir(), "application-agent-"));
const workRoot = join(temporaryRoot, "starter-system");

function tests(cwd) {
  return spawnPython(["-m", "unittest", "discover", "-s", "tests"], { cwd, encoding: "utf8" });
}

try {
  await cp(starter, workRoot, { recursive: true });
  await cp(evalDir, join(temporaryRoot, "eval"), { recursive: true });
  await cp(contract, join(temporaryRoot, "agent-contract.json"));

  const baseline = spawnPython(["-m", "unittest", "discover", "-s", "tests", "-p", "test_contract.py"], { cwd: workRoot, encoding: "utf8" });
  assert.equal(baseline.status, 0, `Starter contract tests must pass:\n${baseline.stdout}\n${baseline.stderr}`);

  const acceptanceBefore = spawnPython(["-m", "unittest", "discover", "-s", "tests", "-p", "test_acceptance.py"], { cwd: workRoot, encoding: "utf8" });
  assert.notEqual(acceptanceBefore.status, 0, "Starter policy must expose known behavioral gaps");

  await cp(referencePolicy, join(workRoot, "advisor/policy.py"));
  const acceptanceAfter = tests(workRoot);
  assert.equal(acceptanceAfter.status, 0, `Reference contract must satisfy all tests:\n${acceptanceAfter.stdout}\n${acceptanceAfter.stderr}`);

  process.stdout.write("Application-agent lab verified: starter contract green, known behavioral acceptance red, four reference safety cases green.\n");
} finally {
  await rm(temporaryRoot, { recursive: true, force: true });
}
