export type ProviderId = "codex" | "claude" | "antigravity" | "copilot";

export type Provider = {
  id: ProviderId;
  name: string;
  shortName: string;
  guidance: string;
  workflow: string;
  control: string;
  description: string;
};

export type WorkshopStage = {
  title: string;
  eyebrow: string;
  description: string;
  checkpoint: string;
};

export type Workshop = {
  slug: string;
  kicker: string;
  title: string;
  shortTitle: string;
  summary: string;
  mission: string;
  duration: string;
  difficulty: string;
  stack: string;
  access: string;
  release: string;
  tags: string[];
  source: string;
  sourceUrl?: string;
  workspace?: {
    path: string;
    commands: string[];
    expected: string;
  };
  stages: WorkshopStage[];
  evidence: { title: string; description: string }[];
  providerActions: Record<ProviderId, string>;
};

export const providers: Provider[] = [
  {
    id: "codex",
    name: "OpenAI Codex",
    shortName: "Codex",
    guidance: "AGENTS.md",
    workflow: "Agent Skill",
    control: "Sandbox + approvals",
    description: "Use repository guidance, an explicit plan, scoped edits, and verifiable checks to complete the same engineering mission.",
  },
  {
    id: "claude",
    name: "Anthropic Claude Code",
    shortName: "Claude Code",
    guidance: "CLAUDE.md",
    workflow: "Skill",
    control: "Hooks + permissions",
    description: "Explore the codebase, preserve project context, and use skills plus deterministic checks to keep the work bounded.",
  },
  {
    id: "antigravity",
    name: "Google Antigravity / Gemini",
    shortName: "Antigravity",
    guidance: "GEMINI.md",
    workflow: "Skill / workflow",
    control: "Hooks + tool policy",
    description: "Combine workspace context, a committed plan, reusable skills, and provider-tested controls for the selected mission.",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    shortName: "Copilot",
    guidance: ".github/copilot-instructions.md",
    workflow: "Prompt / Agent Skill",
    control: "Policies + tool approvals",
    description: "Use repository instructions and an issue-to-change workflow, then prove the result with the shared acceptance checks.",
  },
];

export const workshops: Workshop[] = [
  {
    slug: "reliable-agent-loop",
    kicker: "STARTER · RELIABLE DELIVERY",
    title: "Build a reliable coding-agent loop",
    shortTitle: "Reliable coding-agent loop",
    summary: "Turn a small engineering request into a planned, tested, reviewer-ready change—and recover from one intentional failure.",
    mission: "Add a bounded business rule to a small service without breaking its existing API contract. Produce the plan, implementation, tests, review notes, and a reusable instruction for the next engineer.",
    duration: "90 minutes",
    difficulty: "Beginner → intermediate",
    stack: "Node.js / TypeScript",
    access: "Repository write",
    release: "Runnable preview",
    tags: ["Plan", "Test", "Review", "Recover"],
    source: "Workshop-owned mini repository",
    workspace: {
      path: "labs/reliable-agent-loop/starter-system",
      commands: ["npm install", "npm test", "npm run test:acceptance"],
      expected: "Baseline green; acceptance red for the known missing loyalty rule.",
    },
    stages: [
      { title: "Frame", eyebrow: "01 · INTENT", description: "Read the change request, identify observable behaviour, and turn ambiguity into acceptance criteria.", checkpoint: "A concise change contract with inclusions, exclusions, and acceptance checks." },
      { title: "Plan", eyebrow: "02 · CONTROL", description: "Inspect before editing. Identify affected files, risks, tests, and the smallest safe implementation sequence.", checkpoint: "A reviewable plan grounded in repository evidence." },
      { title: "Build", eyebrow: "03 · EXECUTION", description: "Implement one bounded slice, review the diff, and keep generated changes inside the agreed scope.", checkpoint: "A small diff that maps directly to the change contract." },
      { title: "Prove", eyebrow: "04 · EVIDENCE", description: "Run tests, trigger and recover from a controlled failure, then document what the evidence does and does not prove.", checkpoint: "Passing checks, recovery notes, and a reusable repository instruction." },
    ],
    evidence: [
      { title: "Change contract", description: "Scope, exclusions, acceptance criteria, and risk." },
      { title: "Verified patch", description: "Focused diff with passing behavioural checks." },
      { title: "Recovery record", description: "Failure, diagnosis, correction, and learned guardrail." },
    ],
    providerActions: {
      codex: "Ask Codex to inspect the repository and write a plan before changing files. Require file-backed evidence for every assumption.",
      claude: "Ask Claude Code to explore the relevant flow, update the plan, and keep the implementation inside the acceptance boundary.",
      antigravity: "Open the workspace, load repository context, and ask the agent to produce an assessment plus a bounded execution plan.",
      copilot: "Open the task in agent mode, load repository instructions, and request a plan tied to the acceptance criteria before implementation.",
    },
  },
  {
    slug: "modernization-dotnet",
    kicker: "BROWNFIELD · CODE MODERNIZATION",
    title: "Modernize an order-processing service",
    shortTitle: "Brownfield modernization",
    summary: "Move from a bounded legacy assessment to a tested, reviewer-ready modernization change without altering observable behaviour.",
    mission: "A customer service has an aging framework, thin regression coverage, and an undocumented retry rule. Modernize one business flow while preserving its external contract and producing a safe rollout decision.",
    duration: "Half day",
    difficulty: "Intermediate → advanced",
    stack: ".NET · Java pack next",
    access: "Isolated workspace write",
    release: "Foundation ready",
    tags: ["Brownfield", "Characterization", "Refactor", "ADR"],
    source: "Adapted from Azure Samples — modernize-monolith-workshop (MIT); exact revision to be pinned before release",
    sourceUrl: "https://github.com/Azure-Samples/modernize-monolith-workshop",
    stages: [
      { title: "Assess", eyebrow: "01 · CURRENT STATE", description: "Trace the order path, runtime and dependencies. Record retry behaviour, missing tests, coupling, and operational risk.", checkpoint: "A source-backed inventory with risk-ranked modernization seams." },
      { title: "Contract", eyebrow: "02 · TARGET STATE", description: "Define the bounded target, non-goals, behavioural parity, rollback, and acceptance evidence before touching implementation.", checkpoint: "A modernization contract and lightweight architecture decision." },
      { title: "Modernize", eyebrow: "03 · BOUNDED SLICE", description: "Add characterization coverage, update one selected seam, and review every change against the contract.", checkpoint: "One isolated, explainable modernization change." },
      { title: "Prove", eyebrow: "04 · RELEASE EVIDENCE", description: "Run parity and target checks, inspect the diff, document residual risk, and package the recommendation for reviewers.", checkpoint: "Passing evidence, risk note, rollback, and reviewer-ready summary." },
    ],
    evidence: [
      { title: "Modernization plan", description: "Current state, target, exclusions, risks, and rollback." },
      { title: "Parity evidence", description: "Characterization and target checks with outputs." },
      { title: "Decision record", description: "Change rationale, residual risk, and safe next slice." },
    ],
    providerActions: {
      codex: "Ask Codex to map the order flow, cite the files that prove current behaviour, and propose a characterization-first modernization plan.",
      claude: "Ask Claude Code to explore the order flow and dependency boundaries, then challenge the plan for hidden behaviour before implementation.",
      antigravity: "Use workspace context to inventory the service, then generate a modernization contract with test and rollback gates.",
      copilot: "Use agent mode with repository instructions to trace the issue-to-code path and write an incremental plan before changing the solution.",
    },
  },
  {
    slug: "customize-coding-agent",
    kicker: "STARTER · CUSTOMIZATION",
    title: "Turn team practice into an agent skill",
    shortTitle: "Customize a coding agent",
    summary: "Convert one reliable team workflow into durable guidance, a reusable skill, a safety control, and a repeatable verification loop.",
    mission: "Your team repeatedly reviews changes for API compatibility, test impact, and sensitive-data risk. Encode that practice once so the selected coding assistant can apply it consistently and transparently.",
    duration: "90 minutes",
    difficulty: "Intermediate",
    stack: "Provider-native configuration",
    access: "Repository configuration write",
    release: "Foundation ready",
    tags: ["Instructions", "Skills", "Hooks", "Guardrails"],
    source: "Portable Agent Skills contract with thin provider adapters",
    sourceUrl: "https://agentskills.io/",
    stages: [
      { title: "Observe", eyebrow: "01 · PRACTICE", description: "Choose a high-frequency, high-value team practice and separate policy, judgment, and deterministic checks.", checkpoint: "A workflow with trigger, inputs, constraints, outputs, and failure modes." },
      { title: "Encode", eyebrow: "02 · REUSE", description: "Write portable skill instructions and the smallest provider adapter needed to discover and invoke them.", checkpoint: "A readable SKILL.md plus selected-provider entry point." },
      { title: "Control", eyebrow: "03 · SAFETY", description: "Add a deterministic check or hook, explicit tool boundary, and approval point for consequential actions.", checkpoint: "A control that fails clearly and can be bypassed only intentionally." },
      { title: "Evaluate", eyebrow: "04 · QUALITY", description: "Run positive, negative, and ambiguous examples. Record where judgment belongs with the engineer.", checkpoint: "A small evaluation set and a documented improvement decision." },
    ],
    evidence: [
      { title: "Portable skill", description: "Trigger, workflow, constraints, and expected output." },
      { title: "Provider adapter", description: "Thin native entry point linked to the shared skill." },
      { title: "Evaluation record", description: "Pass, fail, ambiguous cases, and next refinement." },
    ],
    providerActions: {
      codex: "Create an Agent Skill and reference it from AGENTS.md. Keep sandbox and approval expectations explicit.",
      claude: "Create the reusable skill, expose it through project guidance, and use hooks or permissions for deterministic boundaries.",
      antigravity: "Create a portable skill, connect it to GEMINI.md workspace guidance, and add a safe hook for the deterministic check.",
      copilot: "Create a portable skill or prompt, reference it from repository instructions, and align tool use with repository policy.",
    },
  },
  {
    slug: "application-agent",
    kicker: "AGENT BUILDING · EVALUATION",
    title: "Build a modernization change advisor",
    shortTitle: "Build an application agent",
    summary: "Scaffold a small read-only agent, give it a precise tool contract, and evaluate the quality of its recommendations before deployment.",
    mission: "Build an agent that receives a safe source inventory, approved requirements, and test results, then returns a structured modernization risk assessment and next-safe-action recommendation.",
    duration: "Half day",
    difficulty: "Intermediate → advanced",
    stack: "Python · Google Agents CLI / ADK",
    access: "Local tools · no customer data",
    release: "Foundation ready",
    tags: ["Agent", "Tools", "Evaluation", "Observability"],
    source: "Google Agents CLI (Apache-2.0) as the first runtime; portable scenario and evaluation contract",
    sourceUrl: "https://github.com/google/agents-cli",
    stages: [
      { title: "Specify", eyebrow: "01 · CONTRACT", description: "Define the decision, inputs, structured output, refusal cases, and what remains human-owned.", checkpoint: "A runtime-neutral agent specification and acceptance rubric." },
      { title: "Scaffold", eyebrow: "02 · BUILD", description: "Use Agents CLI to create the agent and one read-only tool over supplied static artifacts.", checkpoint: "A locally runnable agent with explicit tool schema and no write capability." },
      { title: "Evaluate", eyebrow: "03 · MEASURE", description: "Run normal, risky, incomplete, and adversarial cases. Compare structured results against expected decisions.", checkpoint: "Versioned evaluation cases with explainable pass/fail results." },
      { title: "Operationalize", eyebrow: "04 · READINESS", description: "Inspect traces, document limitations, identify approval boundaries, and explain deploy/observe options without requiring deployment.", checkpoint: "A production-readiness note with residual risk and next experiment." },
    ],
    evidence: [
      { title: "Agent contract", description: "Inputs, outputs, tool boundary, refusal and ownership." },
      { title: "Evaluation results", description: "Representative, risky, incomplete, and adversarial cases." },
      { title: "Readiness decision", description: "Limitations, observability, approvals, and next experiment." },
    ],
    providerActions: {
      codex: "Use Codex as the implementation partner while Agents CLI provides the application-agent lifecycle. Keep runtime and coding-agent roles distinct.",
      claude: "Use Claude Code to implement and test the same runtime-neutral agent contract through the Agents CLI scaffold.",
      antigravity: "Use Antigravity with Agents CLI’s native lifecycle skills to scaffold, evaluate, and inspect the ADK-based agent.",
      copilot: "Use Copilot agent mode to implement the shared contract and tests in the Agents CLI project structure.",
    },
  },
];

export function getWorkshop(slug: string) {
  return workshops.find((workshop) => workshop.slug === slug);
}
