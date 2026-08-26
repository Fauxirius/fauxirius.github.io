import assert from "node:assert/strict";
import test from "node:test";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repositoryRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const listed = spawnSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], {
  cwd: repositoryRoot,
  encoding: "utf8",
});
assert.equal(listed.status, 0, listed.stderr);
const files = listed.stdout.split("\0").filter(Boolean);

const textExtensions = new Set([
  ".css", ".html", ".js", ".json", ".md", ".mjs", ".py", ".ts", ".tsx", ".txt", ".yml", ".yaml",
]);

const secretPatterns = [
  ["private key", new RegExp("-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE" + " KEY-----")],
  ["GitHub token", new RegExp("gh" + "[pousr]_[A-Za-z0-9]{20,}")],
  ["OpenAI-style secret", new RegExp("sk" + "-[A-Za-z0-9]{24,}")],
  ["Anthropic-style secret", new RegExp("sk" + "-ant-[A-Za-z0-9_-]{20,}")],
  ["Google API key", new RegExp("AI" + "za[0-9A-Za-z_-]{30,}")],
  ["AWS access key", new RegExp("AK" + "IA[0-9A-Z]{16}")],
  ["Slack token", new RegExp("xo" + "x[baprs]-[0-9A-Za-z-]{20,}")],
];

test("release source excludes generated and private workspace artifacts", () => {
  const forbidden = files.filter((file) =>
    file === ".DS_Store"
    || file.includes("/__pycache__/")
    || file.endsWith(".pyc")
    || file.includes("/.workshop-cache/")
    || file.startsWith("dist/")
    || file.startsWith(".wrangler/")
    || /(^|\/)\.env(?:\.|$)/.test(file),
  );
  assert.deepEqual(forbidden, []);
});

test("release text contains no recognizable credential material", async () => {
  for (const file of files) {
    if (!textExtensions.has(extname(file)) && !["LICENSE", "NOTICE"].includes(file)) continue;
    const path = resolve(repositoryRoot, file);
    if ((await stat(path)).size > 1_000_000) continue;
    const content = await readFile(path, "utf8");
    for (const [label, pattern] of secretPatterns) {
      assert.doesNotMatch(content, pattern, `${file} contains a recognizable ${label}`);
    }
  }
});

test("all released upstream source locks are immutable and licensed", async () => {
  for (const file of ["labs/modernization-dotnet/source-lock.json", "labs/modernization-java/source-lock.json"]) {
    const lock = JSON.parse(await readFile(resolve(repositoryRoot, file), "utf8"));
    assert.match(lock.commit, /^[0-9a-f]{40}$/, `${file} must pin an immutable commit`);
    assert.match(lock.url, /^https:\/\/github\.com\//, `${file} must use an HTTPS source URL`);
    assert.ok(lock.license && lock.licenseFile, `${file} must declare its license and license file`);
  }
});
