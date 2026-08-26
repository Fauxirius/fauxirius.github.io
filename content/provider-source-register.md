# Provider source register

**Last verified:** 26 August 2026

This register is the review surface for provider-specific claims in the workshop. A provider adapter may use only a capability recorded here or a capability verified during the technical smoke matrix. Recheck every source before a public release because coding-agent surfaces evolve quickly.

## OpenAI Codex

| Workshop concept | Verified native surface | Official source |
| --- | --- | --- |
| Persistent repository guidance | `AGENTS.md`, with closer files taking precedence | [Custom instructions with AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) |
| Reusable workflow | Repository skill under `.agents/skills/<name>/SKILL.md` | [Build skills](https://learn.chatgpt.com/docs/build-skills) |
| Deterministic lifecycle control | Hooks configured for events such as pre/post tool use | [Hooks](https://learn.chatgpt.com/docs/config-advanced#hooks) |
| Execution boundary | Sandbox mode plus approval policy; network disabled by default in the normal local workspace-write model | [Agent approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security) |

Workshop rule: use `AGENTS.md` for durable facts and commands; put the multi-step review procedure in the portable skill; keep enforcement deterministic and visible.

## Anthropic Claude Code

| Workshop concept | Verified native surface | Official source |
| --- | --- | --- |
| Persistent repository guidance | `CLAUDE.md` | [How Claude remembers your project](https://code.claude.com/docs/en/memory) |
| Reusable workflow | `.claude/skills/<name>/SKILL.md`; skills follow the Agent Skills standard | [Extend Claude with skills](https://code.claude.com/docs/en/skills) |
| Deterministic lifecycle control | Hooks in project or user settings | [Automate workflows with hooks](https://code.claude.com/docs/en/hooks-guide) |
| Execution boundary | Permissions and deny-first rules; blocking hooks retain precedence over allow rules | [Configure permissions](https://code.claude.com/docs/en/permissions) |

Workshop rule: the shared skill is portable; `.claude/skills` may be a thin link/copy for discovery. Never use a hook to override a managed deny rule.

## Google Antigravity and Gemini

| Workshop concept | Verified native surface | Official source |
| --- | --- | --- |
| Gemini CLI project context | `GEMINI.md` hierarchy | [Provide context with GEMINI.md](https://geminicli.com/docs/cli/gemini-md/) |
| Gemini CLI skills and hooks | Agent Skills plus configurable lifecycle hooks | [Gemini CLI configuration](https://geminicli.com/docs/get-started/configuration/) and [hooks reference](https://geminicli.com/docs/hooks/reference/) |
| Antigravity workspace extension | `.agents/skills`, workspace rules and workflows | [Authoring Antigravity Skills](https://codelabs.developers.google.com/getting-started-with-antigravity-skills) |
| Application-agent lifecycle | Agents CLI scaffold, run, evaluate, deploy and observe workflow | [Google Agents CLI](https://github.com/google/agents-cli) |

Workshop rule: the Google provider path states which surface the learner is using. Gemini CLI instructions use `GEMINI.md`; Antigravity instructions use its workspace rule/workflow locations. Agents CLI is an application-agent lifecycle tool, not a replacement coding assistant.

## GitHub Copilot

| Workshop concept | Verified native surface | Official source |
| --- | --- | --- |
| Persistent repository guidance | `.github/copilot-instructions.md` and path-specific instructions | [Customization cheat sheet](https://docs.github.com/en/copilot/reference/customization-cheat-sheet) |
| Reusable workflow | Agent Skills under `.github/skills`, `.claude/skills`, or `.agents/skills` on supported surfaces | [Adding agent skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills) |
| Deterministic lifecycle control | Repository hooks under `.github/hooks/*.json` for Copilot CLI and cloud agent | [About hooks](https://docs.github.com/en/copilot/concepts/agents/hooks) |
| Execution boundary | Tool approvals and repository/enterprise policies vary by Copilot surface | [Customizing Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/overview) |

Workshop rule: explicitly name the tested Copilot surface. An IDE-only path, CLI path, and cloud-agent path may not expose identical controls.

## Portable contract

All four paths share:

1. one observable learner outcome;
2. one `SKILL.md` workflow when the use case is reusable;
3. one deterministic verification script;
4. one least-privilege boundary;
5. one evidence schema and recovery route.

Provider-specific features may improve the path, but may not change the definition of completion.

