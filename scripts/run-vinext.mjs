import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const command = process.argv[2];
const allowed = new Set(["build", "dev", "start"]);

if (!allowed.has(command)) {
  process.stderr.write("Usage: node scripts/run-vinext.mjs <build|dev|start>\n");
  process.exit(2);
}

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const result = spawnSync(npm, ["exec", "--", "vinext", command], {
  stdio: "inherit",
  env: {
    ...process.env,
    WRANGLER_LOG_PATH: process.env.WRANGLER_LOG_PATH ?? resolve(".wrangler/wrangler.log"),
  },
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
