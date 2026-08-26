# Engineering Workshop Studio by Deepak Yadav

A public, provider-flexible workshop platform for enterprise engineering teams learning safe and repeatable agentic delivery practices.

## Included in the current build

- A responsive workshop catalogue and facilitator landing page.
- Eight workshop journeys: context engineering, spec-driven greenfield and brownfield delivery, coding-agent customisation, agent solution delivery, Java/Spring modernisation, Figma to Code, and headless/autonomous workflows.
- Persistent choice between OpenAI Codex, Anthropic Claude Code, Google Antigravity/Gemini, and GitHub Copilot.
- Stage progress and completion-evidence tracking stored only in the participant’s browser.
- Shared lab and provider-adapter contracts under `content/`.
- Public-data safety statements and upstream source disclosure.
- Runnable starter and customization labs with known-red starter acceptance and verified facilitator references.
- A deterministic application-agent contract with four safety cases plus an Agents CLI evaluation extension.
- A reproducible modernization source lock, neutral provider adapters, evidence templates, and an explicit implementation smoke gate.
- A current provider-source register covering official OpenAI, Anthropic, Google, and GitHub customization surfaces.
- A reusable [enterprise adoption workshop playbook](./content/enterprise-adoption-workshop-playbook.md) for customer discovery, delivery, measurement, governance, and scale-out.
- An upstream-source register with immutable revisions, licenses, use boundaries, and release gates.
- Cross-platform quality CI, CodeQL scanning, and weekly npm/GitHub Actions dependency updates for the public repository.

## Local development

```bash
npm install
npm run dev
```

## Validation

```bash
npm test
```

This builds the site, renders every workshop route, verifies the self-service and repository-hygiene contracts, and runs the six runnable lab verifiers. Model-backed agent evaluation, design-system validation, headless execution, and the .NET/Java implementation matrices remain explicit pilot gates because they require external accounts and platform-specific runtimes.

## Release status

- Context engineering: technically verified through the reliable-loop lab; independent learner pilot pending.
- Spec-driven greenfield and brownfield: deterministic contracts and evidence adapters verified; independent learner/provider pilots pending.
- Coding-agent customisation: technically verified; independent learner pilot pending.
- Agent solution delivery: deterministic contract verified; model-backed Agents CLI pilot pending.
- Java/Spring modernisation: public source lock and evidence adapter verified; upstream implementation/provider smoke matrix pending.
- Figma to Code and headless/autonomous workflows: portfolio contracts published; provider and implementation pilots pending.

The authoritative checklist is [`RELEASE_READINESS.md`](./RELEASE_READINESS.md). It distinguishes the completed technical foundation from independent pilots, provider/OS smoke evidence, and publishing inputs still required before a global public release.

Use [`content/PILOT_EVIDENCE.template.md`](./content/PILOT_EVIDENCE.template.md) for every independent run and update [`content/PROVIDER_SMOKE_MATRIX.md`](./content/PROVIDER_SMOKE_MATRIX.md) only from linked evidence.

## Publication boundary

This repository must contain only public or synthetic workshop material. Customer code, data, credentials, prompts, policies, and internal architecture remain in customer-controlled systems.
