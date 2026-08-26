import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const requiredSkillPhrases = ["## Trigger", "## Inputs", "## Workflow", "## Decision handling", "## Evidence", "## Never"];
const adapters = ["AGENTS.md", "CLAUDE.md", "GEMINI.md", ".github/copilot-instructions.md"];

test("portable skill has the complete review contract", async () => {
  const skill = await readFile(".agents/skills/change-risk-review/SKILL.md", "utf8");
  assert.doesNotMatch(skill, /TODO/);
  for (const phrase of requiredSkillPhrases) assert.match(skill, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  assert.match(skill, /npm run policy:check/);
  assert.match(skill, /human-review/);
  assert.match(skill, /residual risk/i);
});

test("every provider adapter is thin and points to the shared contract", async () => {
  for (const adapter of adapters) {
    const content = await readFile(adapter, "utf8");
    assert.doesNotMatch(content, /TODO/, adapter);
    assert.match(content, /.agents\/skills\/change-risk-review\/SKILL.md/, adapter);
    assert.match(content, /npm run verify/, adapter);
    assert.ok(content.length < 1400, `${adapter} should remain a thin adapter`);
  }
});

