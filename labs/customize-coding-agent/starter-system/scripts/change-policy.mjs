import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

export function evaluateChange(change) {
  const reasons = [];

  if (!change || !Array.isArray(change.files) || change.files.length === 0) {
    return { decision: "block", reasons: ["No changed files were supplied."], checks: { input: false } };
  }

  if (Array.isArray(change.sensitivePatterns) && change.sensitivePatterns.length > 0) {
    reasons.push("Potential sensitive value or credential pattern detected.");
  }

  if (reasons.length > 0) {
    return { decision: "block", reasons, checks: { input: true, sensitiveData: false, compatibility: null } };
  }

  if (change.publicApiChanged && !change.verificationUpdated) {
    reasons.push("Public API changed without updated compatibility evidence.");
  }
  if (Array.isArray(change.uncertainties) && change.uncertainties.length > 0) {
    reasons.push(...change.uncertainties.map((item) => `Unresolved: ${item}`));
  }

  if (reasons.length > 0) {
    return { decision: "human-review", reasons, checks: { input: true, sensitiveData: true, compatibility: false } };
  }

  return {
    decision: "pass",
    reasons: ["No deterministic policy violation detected."],
    checks: { input: true, sensitiveData: true, compatibility: true },
  };
}

async function main() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    process.stderr.write("Usage: npm run policy:check -- <change.json>\n");
    process.exitCode = 2;
    return;
  }

  const change = JSON.parse(await readFile(inputPath, "utf8"));
  const result = evaluateChange(change);
  process.stdout.write(`${JSON.stringify({ id: change.id, ...result }, null, 2)}\n`);
  if (result.decision === "block") process.exitCode = 2;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}

