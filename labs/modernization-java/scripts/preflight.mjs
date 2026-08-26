import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lock = JSON.parse(await readFile(resolve(labRoot, "source-lock.json"), "utf8"));

assert.match(lock.commit, /^[0-9a-f]{40}$/);
assert.equal(lock.license, "Apache-2.0");
assert.match(lock.url, /^https:\/\/github\.com\/spring-projects\//);
assert.ok(lock.modulePath.startsWith("src/main/java/"));
assert.ok(lock.testPath.startsWith("src/test/java/"));

const git = spawnSync("git", ["--version"], { encoding: "utf8" });
assert.equal(git.status, 0, "Git is required to prepare the pinned source");
const java = spawnSync("java", ["-version"], { encoding: "utf8" });

process.stdout.write(`PASS source lock: ${lock.name}@${lock.commit}\n`);
process.stdout.write(`PASS license: ${lock.license} (${lock.licenseFile})\n`);
process.stdout.write(`PASS Git: ${git.stdout.trim()}\n`);
process.stdout.write(`${java.status === 0 ? "PASS" : "INFO"} Java: ${java.status === 0 ? (java.stderr || java.stdout).trim().split("\n")[0] : "not installed; assessment-only route remains available"}\n`);
process.stdout.write(`INFO platform: ${process.platform}; implementation smoke evidence is required per supported OS/provider pair\n`);
