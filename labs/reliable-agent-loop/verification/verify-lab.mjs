import assert from "node:assert/strict";
import { cp, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const labRoot = resolve(here, "../starter-system");
const repositoryRoot = resolve(here, "../../..");
const compiler = resolve(repositoryRoot, "node_modules/.bin/tsc");

function run(command, args, cwd) {
  return spawnSync(command, args, { cwd, encoding: "utf8" });
}

function compile(root) {
  const result = run(
    compiler,
    ["-p", join(root, "tsconfig.json"), "--typeRoots", resolve(repositoryRoot, "node_modules/@types")],
    repositoryRoot,
  );
  assert.equal(result.status, 0, `TypeScript build failed:\n${result.stdout}\n${result.stderr}`);
}

function runSuite(root, suite) {
  return run(process.execPath, ["--test", join(root, `dist/test/${suite}.test.js`)], root);
}

const temporaryRoot = await mkdtemp(join(tmpdir(), "reliable-agent-loop-"));

try {
  await cp(labRoot, temporaryRoot, { recursive: true });
  compile(temporaryRoot);

  const baseline = runSuite(temporaryRoot, "baseline");
  assert.equal(baseline.status, 0, `Starter baseline must pass:\n${baseline.stdout}\n${baseline.stderr}`);

  const acceptanceBefore = runSuite(temporaryRoot, "acceptance");
  assert.notEqual(acceptanceBefore.status, 0, "Starter acceptance suite must expose the missing loyalty rule");
  assert.match(`${acceptanceBefore.stdout}\n${acceptanceBefore.stderr}`, /LOYALTY_PRIORITY|priority/);

  await cp(
    join(temporaryRoot, "facilitator/reference-solution/policy.ts"),
    join(temporaryRoot, "src/policy.ts"),
  );
  compile(temporaryRoot);

  const baselineAfter = runSuite(temporaryRoot, "baseline");
  const acceptanceAfter = runSuite(temporaryRoot, "acceptance");
  assert.equal(baselineAfter.status, 0, `Reference change regressed baseline:\n${baselineAfter.stdout}\n${baselineAfter.stderr}`);
  assert.equal(acceptanceAfter.status, 0, `Reference change does not satisfy acceptance:\n${acceptanceAfter.stdout}\n${acceptanceAfter.stderr}`);

  process.stdout.write("Reliable-agent-loop lab verified: baseline green, known acceptance red, reference solution fully green.\n");
} finally {
  await rm(temporaryRoot, { recursive: true, force: true });
}
