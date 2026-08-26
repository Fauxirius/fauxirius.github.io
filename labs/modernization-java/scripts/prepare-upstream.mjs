import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lock = JSON.parse(await readFile(resolve(labRoot, "source-lock.json"), "utf8"));
const target = resolve(labRoot, ".workshop-cache/spring-petclinic");
const mode = process.argv[2] ?? "--check";

function run(command, args, cwd = labRoot) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8", stdio: "pipe" });
  assert.equal(result.status, 0, `${command} ${args.join(" ")} failed:\n${result.stdout}\n${result.stderr}`);
  return result.stdout.trim();
}

if (mode === "--check") {
  assert.match(lock.commit, /^[0-9a-f]{40}$/);
  process.stdout.write(`Pinned source: ${lock.url}\nCommit: ${lock.commit}\nModule: ${lock.modulePath}\nTests: ${lock.testPath}\n`);
  process.stdout.write("Run with --prepare to create the disposable source checkout.\n");
} else if (mode === "--prepare") {
  try {
    await access(target);
    throw new Error(`Target already exists: ${target}. Inspect or choose a fresh lab copy; it will not be replaced.`);
  } catch (error) {
    if (error && error.code !== "ENOENT") throw error;
  }

  run("git", ["clone", "--no-checkout", lock.url, target]);
  run("git", ["checkout", "--detach", lock.commit], target);
  assert.equal(run("git", ["rev-parse", "HEAD"], target), lock.commit);
  await access(resolve(target, lock.modulePath));
  await access(resolve(target, lock.testPath));
  await access(resolve(target, lock.licenseFile));
  process.stdout.write(`Prepared immutable source at ${target}\n`);
} else {
  throw new Error("Use --check or --prepare");
}
