# Provider adapter contract

Provider adapters translate one shared workshop requirement into a provider-native execution path. They do not create a separate curriculum.

## Shared capabilities

| Capability | Shared requirement |
| --- | --- |
| Persistent guidance | Repository-scoped, reviewable, versioned instructions |
| Reusable workflow | Portable skill or the smallest native equivalent |
| Tool connection | Explicit schema, least privilege, safe test fixture |
| Safety control | Deterministic check, approval boundary, and understandable failure |
| Planning | Inspect before editing; cite repository evidence; state risk and verification |
| Recovery | Known reset/checkpoint route without copying the answer |
| Completion | Test output, reviewed diff, decision note, and residual risk |

## Initial native surfaces

| Provider path | Persistent guidance | Reusable surface | Safety boundary |
| --- | --- | --- | --- |
| OpenAI Codex | `AGENTS.md` | Agent Skill | sandbox and approvals |
| Anthropic Claude Code | `CLAUDE.md` | Skill | hooks and permissions |
| Google Antigravity/Gemini | `GEMINI.md` | skill/workflow | hooks and tool policy |
| GitHub Copilot | `.github/copilot-instructions.md` | prompt or Agent Skill | policies and tool approvals |

Every provider-specific instruction must point to a shared lab stage and shared verification step. Provider-only features belong in a clearly labelled extension.

The current evidence behind each native surface is maintained in [provider-source-register.md](provider-source-register.md). Every release must recheck that register and record the exact provider surface used during smoke testing.
