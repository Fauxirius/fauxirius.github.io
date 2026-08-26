import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const labs = [
  "reliable-agent-loop",
  "spec-driven-greenfield",
  "customize-coding-agent",
  "application-agent",
  "modernization-dotnet",
  "modernization-java",
];

test("every lab publishes the self-service learner contract", async () => {
  for (const lab of labs) {
    const readme = await readFile(new URL(`../labs/${lab}/README.md`, import.meta.url), "utf8");
    for (const section of ["**Version:**", "**Status:**", "**Owner:**", "**Audience:**", "**Duration:**", "**Supported formats:**", "**Tested operating systems:**", "## Mission", "## Preflight", "## Completion evidence", "## Recovery"]) {
      assert.match(readme, new RegExp(section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `${lab} missing ${section}`);
    }
    assert.doesNotMatch(readme, /\*\*Status:\*\*\s*customer-ready/i, `${lab} must not claim customer-ready before an independent pilot`);
  }
});

test("every lab publishes a facilitator contract", async () => {
  for (const lab of labs) {
    const runbook = await readFile(new URL(`../labs/${lab}/facilitator/runbook.md`, import.meta.url), "utf8");
    for (const section of ["## Before the session", "## Timing", "## Intervention ladder", "## Technical smoke record", "## Pilot record"]) {
      assert.match(runbook, new RegExp(section.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), `${lab} runbook missing ${section}`);
    }
  }
});

test("provider source register covers all four paths", async () => {
  const register = await readFile(new URL("../content/provider-source-register.md", import.meta.url), "utf8");
  for (const provider of ["OpenAI Codex", "Anthropic Claude Code", "Google Antigravity and Gemini", "GitHub Copilot"]) {
    assert.match(register, new RegExp(provider));
  }
  assert.match(register, /Last verified.*26 August 2026/);
});

test("delivery contract covers every promised mode", async () => {
  const formats = await readFile(new URL("../content/delivery-formats.md", import.meta.url), "utf8");
  for (const mode of ["90-minute", "Half-day", "Full-day", "Multi-day", "Self-paced"]) {
    assert.match(formats, new RegExp(mode, "i"));
  }
  assert.match(formats, /must not weaken the definition of done/i);
});

test("upstream register pins every external workshop source", async () => {
  const register = await readFile(new URL("../content/upstream-source-register.md", import.meta.url), "utf8");
  for (const value of [
    "fa81d0841c9198027f510da672a132c81ee033b8",
    "88e37c15cf6fc8490b01bc3e8e2c800cec1ac272",
    "MIT",
    "Apache-2.0",
    "google/agents-cli",
  ]) assert.match(register, new RegExp(value));
  assert.match(register, /No third-party source code is vendored/i);
});

test("release evidence templates cannot silently turn documentation into a smoke pass", async () => {
  const [pilot, matrix] = await Promise.all([
    readFile(new URL("../content/PILOT_EVIDENCE.template.md", import.meta.url), "utf8"),
    readFile(new URL("../content/PROVIDER_SMOKE_MATRIX.md", import.meta.url), "utf8"),
  ]);
  for (const field of ["Participant did not author", "Preflight commands", "Intervention level", "Total completion time", "Release decision"]) {
    assert.match(pilot, new RegExp(field, "i"));
  }
  assert.match(matrix, /documentation review.*is not a smoke pass/i);
  assert.match(matrix, /Do not claim a provider or OS as supported/i);
  for (const provider of ["Codex", "Claude Code", "Antigravity / Gemini", "GitHub Copilot"]) assert.match(matrix, new RegExp(provider));
});
