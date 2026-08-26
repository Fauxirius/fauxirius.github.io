import assert from "node:assert/strict";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const preflight = spawnSync(process.execPath, ["scripts/preflight.mjs"], { cwd: labRoot, encoding: "utf8" });
assert.equal(preflight.status, 0, `Modernization source lock preflight failed:\n${preflight.stdout}\n${preflight.stderr}`);

const sourceCheck = spawnSync(process.execPath, ["scripts/prepare-upstream.mjs", "--check"], { cwd: labRoot, encoding: "utf8" });
assert.equal(sourceCheck.status, 0, `Modernization source check failed:\n${sourceCheck.stdout}\n${sourceCheck.stderr}`);

const evidence = spawnSync(process.execPath, ["scripts/verify-evidence.mjs"], {
  cwd: labRoot,
  encoding: "utf8",
  env: { ...process.env, MODERNIZATION_EVIDENCE_ROOT: resolve(labRoot, "facilitator/reference-evidence") },
});
assert.equal(evidence.status, 0, `Reference evidence failed:\n${evidence.stdout}\n${evidence.stderr}`);

process.stdout.write("Modernization adapter verified: source lock, license boundary, provider routes, and reference evidence structure pass. Implementation smoke matrix remains a release gate.\n");

