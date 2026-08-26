# GitHub Copilot path

1. Use a supported Copilot agent surface with repository instructions in the disposable source copy.
2. Ask for assessment and a guided plan before implementation; do not start in automatic/autopilot mode for the neutral core.
3. Require characterization, one selected seam, and explicit rollback.
4. Treat Copilot Modernization’s `@Modernize` flow as an optional extension after the neutral core.
5. Run the actual .NET checks plus `node scripts/verify-evidence.mjs` before claiming completion.

Official surface basis: repository instructions, Agent Skills, hooks, and tool policy. See `content/provider-source-register.md`.

