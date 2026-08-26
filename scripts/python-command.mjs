import { spawnSync } from "node:child_process";

function candidates() {
  if (process.env.WORKSHOP_PYTHON) return [[process.env.WORKSHOP_PYTHON, []]];
  return process.platform === "win32"
    ? [["python", []], ["py", ["-3"]]]
    : [["python3", []], ["python", []]];
}

export function resolvePython() {
  for (const [command, prefix] of candidates()) {
    const probe = spawnSync(command, [...prefix, "--version"], { encoding: "utf8" });
    if (probe.status === 0) return { command, prefix };
  }
  throw new Error("Python 3 is required. Set WORKSHOP_PYTHON to the approved interpreter path when it is not discoverable.");
}

export function spawnPython(args, options = {}) {
  const { command, prefix } = resolvePython();
  return spawnSync(command, [...prefix, ...args], options);
}
