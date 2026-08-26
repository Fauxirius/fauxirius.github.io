import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnPython } from "../../../scripts/python-command.mjs";

const labRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const starterRoot = resolve(labRoot, "starter-system");
const mode = process.argv[2] ?? "contract";
const pattern = mode === "contract"
  ? "test_contract.py"
  : mode === "acceptance"
    ? "test_acceptance.py"
    : null;

if (!pattern) {
  process.stderr.write("Usage: node verification/run-starter-tests.mjs <contract|acceptance>\n");
  process.exitCode = 2;
} else {
  const result = spawnPython(["-m", "unittest", "discover", "-s", "tests", "-p", pattern], {
    cwd: starterRoot,
    stdio: "inherit",
  });
  process.exitCode = result.status ?? 1;
}
