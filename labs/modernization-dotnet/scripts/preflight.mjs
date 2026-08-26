import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const lock = JSON.parse(await readFile(resolve(labRoot, "source-lock.json"), "utf8"));

assert.match(lock.commit, /^[0-9a-f]{40}$/);
assert.equal(lock.license, "MIT");
assert.match(lock.url, /^https:\/\/github\.com\/Azure-Samples\//);
assert.ok(lock.modulePath.startsWith("3-modernize-with-github-copilot/StartSample/"));

const git = spawnSync("git", ["--version"], { encoding: "utf8" });
assert.equal(git.status, 0, "Git is required to prepare the pinned source");

const dotnet = spawnSync("dotnet", ["--version"], { encoding: "utf8" });
const platform = process.platform;

process.stdout.write(`PASS source lock: ${lock.name}@${lock.commit}\n`);
process.stdout.write(`PASS license: ${lock.license} (${lock.licenseFile})\n`);
process.stdout.write(`PASS Git: ${git.stdout.trim()}\n`);
process.stdout.write(`${dotnet.status === 0 ? "PASS" : "INFO"} .NET: ${dotnet.status === 0 ? dotnet.stdout.trim() : "not installed; assessment-only route remains available"}\n`);
process.stdout.write(`INFO platform: ${platform}; use the upstream Windows/Visual Studio prerequisites for the full implementation path\n`);

