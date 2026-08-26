import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function run(script, args = [], options = {}) {
  return spawnSync(process.execPath, [script, ...args], { cwd: labRoot, encoding: "utf8", ...options });
}

const preflight = run("scripts/preflight.mjs");
assert.equal(preflight.status, 0, `Java modernization source preflight failed:\n${preflight.stdout}\n${preflight.stderr}`);
const sourceCheck = run("scripts/prepare-upstream.mjs", ["--check"]);
assert.equal(sourceCheck.status, 0, `Java modernization source check failed:\n${sourceCheck.stdout}\n${sourceCheck.stderr}`);
const evidence = run("scripts/verify-evidence.mjs", [], {
  env: { ...process.env, JAVA_MODERNIZATION_EVIDENCE_ROOT: resolve(labRoot, "facilitator/reference-evidence") },
});
assert.equal(evidence.status, 0, `Java modernization reference evidence failed:\n${evidence.stdout}\n${evidence.stderr}`);

process.stdout.write("Java modernization adapter verified: source lock, Apache-2.0 boundary, provider routes, and reference evidence structure pass. Upstream implementation smoke remains a release gate.\n");
