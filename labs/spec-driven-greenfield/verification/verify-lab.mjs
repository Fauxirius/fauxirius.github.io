import assert from "node:assert/strict";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const starter = join(labRoot, "starter-system");
const temporaryRoot = await mkdtemp(join(tmpdir(), "spec-driven-greenfield-"));
const workRoot = join(temporaryRoot, "starter-system");

function npm(args, cwd) {
  return spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", args, { cwd, encoding: "utf8" });
}

try {
  await cp(starter, workRoot, { recursive: true });
  const baseline = npm(["test"], workRoot);
  assert.equal(baseline.status, 0, `Starter baseline must pass:\n${baseline.stdout}\n${baseline.stderr}`);
  const acceptanceBefore = npm(["run", "test:acceptance"], workRoot);
  assert.notEqual(acceptanceBefore.status, 0, "Starter must expose known specification gaps");

  await cp(join(labRoot, "facilitator/reference-solution/window-policy.mjs"), join(workRoot, "src/window-policy.mjs"));
  const acceptanceAfter = npm(["run", "verify"], workRoot);
  assert.equal(acceptanceAfter.status, 0, `Reference solution must satisfy the complete contract:\n${acceptanceAfter.stdout}\n${acceptanceAfter.stderr}`);

  const evidence = spawnSync(process.execPath, ["scripts/verify-evidence.mjs"], {
    cwd: labRoot,
    encoding: "utf8",
    env: { ...process.env, SPEC_EVIDENCE_ROOT: resolve(labRoot, "facilitator/reference-evidence") },
  });
  assert.equal(evidence.status, 0, `Reference specification evidence failed:\n${evidence.stdout}\n${evidence.stderr}`);
  process.stdout.write("Spec-driven greenfield lab verified: baseline green, known acceptance red, reference behavior and traceable specification evidence green.\n");
} finally {
  await rm(temporaryRoot, { recursive: true, force: true });
}
