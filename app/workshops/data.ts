export type ProviderId = "codex" | "claude" | "antigravity" | "copilot";

export type Provider = {
  id: ProviderId;
  name: string;
  shortName: string;
  guidance: string;
  workflow: string;
  control: string;
  description: string;
  docsUrl: string;
  surfaceNote: string;
};

export type WorkshopStage = {
  title: string;
  eyebrow: string;
  description: string;
  checkpoint: string;
};

export type Workshop = {
  slug: string;
  version: string;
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
  supportedFormats: string[];
  objectives: string[];
  prerequisites: string[];
  preflight: { command: string; expected: string }[];
  guardrails: string[];
  recovery: string[];
  completionCommand: string;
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
    docsUrl: "https://learn.chatgpt.com/docs/customization/overview",
    surfaceNote: "Codex CLI, IDE, app, or cloud. Keep repository guidance small; put repeatable procedures in skills.",
  },
  {
    id: "claude",
    name: "Anthropic Claude Code",
    shortName: "Claude Code",
    guidance: "CLAUDE.md",
    workflow: "Skill",
    control: "Hooks + permissions",
    description: "Explore the codebase, preserve project context, and use skills plus deterministic checks to keep the work bounded.",
    docsUrl: "https://code.claude.com/docs/en/features-overview",
    surfaceNote: "Claude Code CLI or editor surfaces. Project skills use the Agent Skills standard; deny rules remain authoritative.",
  },
  {
    id: "antigravity",
    name: "Google Antigravity / Gemini",
    shortName: "Antigravity",
    guidance: "GEMINI.md",
    workflow: "Skill / workflow",
    control: "Hooks + tool policy",
    description: "Combine workspace context, a committed plan, reusable skills, and provider-tested controls for the selected mission.",
    docsUrl: "https://geminicli.com/docs/cli/gemini-md/",
    surfaceNote: "Gemini CLI uses GEMINI.md; Antigravity can also use workspace rules, workflows, and .agents/skills.",
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    shortName: "Copilot",
    guidance: ".github/copilot-instructions.md",
    workflow: "Prompt / Agent Skill",
    control: "Policies + tool approvals",
    description: "Use repository instructions and an issue-to-change workflow, then prove the result with the shared acceptance checks.",
    docsUrl: "https://docs.github.com/en/copilot/reference/customization-cheat-sheet",
    surfaceNote: "Copilot CLI, cloud agent, or supported IDE agent mode. Skills and hooks are shared repository assets.",
  },
];

export const workshops: Workshop[] = [
  {
    slug: "reliable-agent-loop",
    version: "0.2.0",
    kicker: "FOUNDATION · CONTEXT ENGINEERING",
    title: "Context Engineering for Agentic Delivery",
    shortTitle: "Context engineering",
    summary: "Give an engineering agent the business intent, repository map, architecture, standards, constraints, tools, examples, acceptance criteria, and verification commands it needs to deliver well.",
    mission: "Assemble a reusable context package for a bounded engineering change, then use it to produce a planned, tested, reviewer-ready patch with evidence another engineer can inspect.",
    duration: "90 minutes",
    difficulty: "Beginner → intermediate",
    stack: "Node.js / TypeScript",
    access: "Repository write",
    release: "Runnable v0.2",
    supportedFormats: ["90-minute facilitated", "Self-paced"],
    objectives: [
      "Translate an engineering request into a bounded, reviewable change contract.",
      "Use one coding agent to implement without weakening tests or widening scope.",
      "Retain verification and recovery evidence another engineer can independently inspect.",
    ],
    prerequisites: [
      "Node.js 22 or later and npm.",
      "One supported coding assistant with repository read/write access.",
      "A disposable branch or isolated copy of the supplied synthetic repository.",
    ],
    preflight: [
      { command: "node --version", expected: "Major version 22 or newer." },
      { command: "npm install && npm test", expected: "Baseline suite passes." },
      { command: "npm run test:acceptance", expected: "Known loyalty-priority acceptance test fails before implementation." },
    ],
    guardrails: [
      "Do not change or delete supplied tests.",
      "Do not add a dependency or change the public decision shape.",
      "Do not report completion without retained command output and a reviewed diff.",
    ],
    recovery: [
      "Stop when the diff exceeds the accepted plan or an existing behavior regresses.",
      "Retain work notes, restore only src/policy.ts from the workshop start point, and rerun the baseline.",
      "Record the failure, diagnosis, correction, and the reusable guardrail learned from it.",
    ],
    completionCommand: "npm run verify",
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
    version: "0.1.0-source-lock",
    kicker: "BROWNFIELD · SPEC-DRIVEN DEVELOPMENT",
    title: "Spec-Driven Development: Brownfield",
    shortTitle: "Spec-driven brownfield",
    summary: "Discover current behaviour, dependencies, conventions, risks, and test gaps before proposing a controlled change to an existing system.",
    mission: "Use an agent to characterize a supplied order-processing service, write an evidence-backed change specification, and deliver one incremental slice with regression protection and a review decision.",
    duration: "Half day",
    difficulty: "Intermediate → advanced",
    stack: ".NET · eShopLite",
    access: "Isolated workspace write",
    release: "Source adapter ready",
    supportedFormats: ["Half-day facilitated", "Full-day facilitated", "Self-paced assessment"],
    objectives: [
      "Produce a source-backed inventory and a risk-ranked modernization boundary.",
      "Create characterization evidence before changing a selected seam.",
      "Deliver an incremental decision record with rollback and residual risk.",
    ],
    prerequisites: [
      "Git and the platform prerequisites required by the selected upstream module.",
      "For the .NET implementation path: Windows, Visual Studio, and the compatible .NET workloads described upstream.",
      "One supported coding assistant; Azure deployment and Copilot Modernization are optional extensions.",
    ],
    preflight: [
      { command: "node scripts/preflight.mjs", expected: "Source lock, license, Git, and workspace checks pass." },
      { command: "node scripts/prepare-upstream.mjs --check", expected: "Pinned commit and expected module paths are confirmed without modifying source." },
      { command: "git status --short", expected: "A clean disposable branch or isolated source copy." },
    ],
    guardrails: [
      "Work on a disposable branch or copied StartSample; the upstream modernization tool may create commits.",
      "Keep Azure deployment, automatic mode, and write-capable MCP tools outside the neutral core.",
      "Do not promise behavioral parity without characterization and target checks.",
    ],
    recovery: [
      "Stop at the last green checkpoint; do not continue a failing framework/database/UI migration as one batch.",
      "Recreate only the affected module from the pinned StartSample and reapply accepted changes one slice at a time.",
      "Retain assessment, plan, test output, and decision notes even when the implementation is rolled back.",
    ],
    completionCommand: "node scripts/verify-evidence.mjs",
    tags: ["Brownfield", "Characterization", "Refactor", "ADR"],
    source: "Adapted from Azure Samples — modernize-monolith-workshop (MIT), pinned at fa81d0841c9198027f510da672a132c81ee033b8",
    sourceUrl: "https://github.com/Azure-Samples/modernize-monolith-workshop",
    workspace: {
      path: "labs/modernization-dotnet",
      commands: ["node scripts/preflight.mjs", "node scripts/prepare-upstream.mjs --check", "node scripts/verify-evidence.mjs"],
      expected: "Pinned upstream and license pass; evidence verifier explains which learner artifacts are still missing.",
    },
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
    slug: "modernization-java",
    version: "0.1.0-source-lock",
    kicker: "MODERNISATION · JAVA / SPRING",
    title: "Java and Spring Modernisation",
    shortTitle: "Java and Spring",
    summary: "Modernise a Java/Spring application in controlled increments while preserving behaviour through characterization, targeted integration tests, startup checks, dependency and security review.",
    mission: "In a pinned Spring Petclinic revision, establish a dependable baseline, update one agreed runtime or framework seam, and prove application startup, focused tests, full tests, dependency health, and behavioural compatibility before the next increment.",
    duration: "Half day",
    difficulty: "Intermediate → advanced",
    stack: "Java 17+ · Spring Boot",
    access: "Disposable upstream workspace",
    release: "Source adapter ready",
    supportedFormats: ["Half-day facilitated", "Full-day implementation", "Self-paced assessment"],
    objectives: [
      "Ground a brownfield architecture assessment in exact source and existing tests.",
      "Define and accept one observable service-boundary modernization contract.",
      "Retain focused/full verification, rollback, residual risk, and a safe next decision.",
    ],
    prerequisites: [
      "Git, Java 17 or newer, and network access for the first Maven-wrapper dependency resolution.",
      "One supported coding assistant and a disposable checkout of the pinned public source.",
      "For implementation completion, permission to run the focused and full upstream Maven test suites.",
    ],
    preflight: [
      { command: "node scripts/preflight.mjs", expected: "Source lock, Apache-2.0 boundary, Git, Java, and platform state are reported." },
      { command: "node scripts/prepare-upstream.mjs --check", expected: "Pinned revision plus owner source and test paths are confirmed without modifying source." },
      { command: "./mvnw -Dtest=OwnerControllerTests test", expected: "Focused owner-controller tests pass in the prepared checkout; use mvnw.cmd on Windows." },
    ],
    guardrails: [
      "Do not describe the current pinned Spring version as a legacy framework; modernize only the accepted architectural seam.",
      "Do not combine service extraction with a framework, database, repository, template, REST, container, or cloud change.",
      "Do not claim parity from compilation or a structure gate; retain focused and full upstream test evidence.",
    ],
    recovery: [
      "Stop at the last green checkpoint and preserve assessment plus decision artifacts.",
      "Restore only the accepted owner-search files from a fresh pinned disposable checkout.",
      "Rerun focused and full gates, then record the failure, rollback, and next safe slice.",
    ],
    completionCommand: "node scripts/verify-evidence.mjs",
    tags: ["Java", "Spring", "Characterization", "Architecture"],
    source: "Adapted from spring-projects/spring-petclinic (Apache-2.0), pinned at 88e37c15cf6fc8490b01bc3e8e2c800cec1ac272",
    sourceUrl: "https://github.com/spring-projects/spring-petclinic",
    workspace: {
      path: "labs/modernization-java",
      commands: ["node scripts/preflight.mjs", "node scripts/prepare-upstream.mjs --check", "node scripts/verify-evidence.mjs"],
      expected: "Pinned source, license, and evidence structure verify; upstream implementation/provider smoke remains an explicit release gate.",
    },
    stages: [
      { title: "Assess", eyebrow: "01 · CURRENT STATE", description: "Trace owner search from route through normalization, repository paging, validation, redirect, and view outcomes. Cite exact source and tests.", checkpoint: "A source-backed current-state map and risk-ranked set of seams." },
      { title: "Contract", eyebrow: "02 · ACCEPTED BOUNDARY", description: "Select one application boundary and define observable behavior, non-goals, files, stop conditions, rollback, and verification.", checkpoint: "An engineer-accepted modernization contract with no hidden framework or API rewrite." },
      { title: "Extract", eyebrow: "03 · BOUNDED CHANGE", description: "Strengthen characterization first, make the smallest meaningful extraction, and inspect the diff against every accepted requirement.", checkpoint: "A one-seam diff with focused pre/post behavior evidence." },
      { title: "Prove", eyebrow: "04 · DECISION", description: "Run focused and full checks, document what they do not prove, and make an accept/revise/stop decision with rollback.", checkpoint: "Retained test results, reviewed diff, residual risk, rollback, and next safe slice." },
    ],
    evidence: [
      { title: "Source-backed assessment", description: "Current flow, behavioral branches, coupling, tests, and missing evidence." },
      { title: "Bounded verified diff", description: "One accepted architectural seam with focused and full test output." },
      { title: "Modernization decision", description: "Outcome, limitations, residual risk, rollback, and next safe slice." },
    ],
    providerActions: {
      codex: "Ask Codex to cite the pinned owner-search source and tests, write the assessment and accepted plan before editing, and stop on scope expansion.",
      claude: "Ask Claude Code to explore hidden MVC/repository behavior, challenge the boundary, and retain focused/full Maven plus diff evidence.",
      antigravity: "Use workspace context and the shared modernization workflow to define one accepted Spring boundary before any source change.",
      copilot: "Use repository instructions and agent mode to connect the issue, pinned source, controller tests, bounded plan, and retained verification.",
    },
  },
  {
    slug: "spec-driven-greenfield",
    version: "0.1.0",
    kicker: "GREENFIELD · SPEC-DRIVEN DELIVERY",
    title: "Engineer a spec-driven product slice",
    shortTitle: "Spec-driven greenfield slice",
    summary: "Control context, accept traceable requirements, build one bounded decision component, and map every result back to the specification.",
    mission: "Implement a synthetic maintenance-window decision policy only after authoritative context, REQ-001 through REQ-005, precedence, non-goals, and acceptance mapping have been reviewed and accepted.",
    duration: "Half day",
    difficulty: "Intermediate → advanced",
    stack: "Node.js · JavaScript",
    access: "Repository write · no deployment",
    release: "Runnable v0.1",
    supportedFormats: ["90-minute specification clinic", "Half-day facilitated", "Self-paced"],
    objectives: [
      "Separate authoritative context, excluded material, inference, and unresolved decisions.",
      "Create an observable specification with stable requirement-to-test traceability.",
      "Deliver a bounded implementation and evaluation without letting a provider conversation become implicit product policy.",
    ],
    prerequisites: [
      "Node.js 22 or later and npm.",
      "One supported coding assistant with repository read/write access.",
      "A disposable branch or copy and an engineer assigned to accept material product decisions.",
    ],
    preflight: [
      { command: "node --version", expected: "Major version 22 or newer." },
      { command: "npm test", expected: "Input/shape baseline passes." },
      { command: "npm run test:acceptance", expected: "Known-red scheduling and approval cases fail before implementation." },
    ],
    guardrails: [
      "Do not implement while a material question is unresolved or the specification is unaccepted.",
      "Do not change supplied tests, output shape, dependencies, or add a scheduling/deployment side effect.",
      "Do not treat chat history, model inference, or a passing test as authority beyond the accepted evidence boundary.",
    ],
    recovery: [
      "Return to the first contradicted context, specification, or plan item and change one accepted layer at a time.",
      "Preserve evidence, restore only src/window-policy.mjs from the starting point, and rerun the baseline.",
      "Record the contradiction, decision owner, updated traceability, and next safe action before resuming.",
    ],
    completionCommand: "npm run verify && node ../scripts/verify-evidence.mjs",
    tags: ["Specification", "Context", "Traceability", "Greenfield"],
    source: "Workshop-owned synthetic repository and deterministic requirement contract",
    workspace: {
      path: "labs/spec-driven-greenfield/starter-system",
      commands: ["npm test", "npm run test:acceptance", "npm run verify && node ../scripts/verify-evidence.mjs"],
      expected: "Baseline green; acceptance red until the accepted REQ-001–005 policy and traceable evidence package are complete.",
    },
    stages: [
      { title: "Context", eyebrow: "01 · EVIDENCE BOUNDARY", description: "Select authoritative repository/product inputs, exclude unsafe or irrelevant material, and assign unresolved decisions to an owner.", checkpoint: "A context map another engineer can audit without reading the provider conversation." },
      { title: "Specify", eyebrow: "02 · OBSERVABLE CONTRACT", description: "Define stable requirement IDs, inputs, outputs, precedence, edge cases, non-goals, and deterministic acceptance mapping.", checkpoint: "An accepted specification in which every behavior has an owner and a check." },
      { title: "Build", eyebrow: "03 · TRACEABLE CHANGE", description: "Plan and implement only the accepted slice; map each branch and test to requirements and review the one-file diff.", checkpoint: "A focused implementation with no test, dependency, API, or side-effect expansion." },
      { title: "Evaluate", eyebrow: "04 · PROOF AND LIMITS", description: "Run the full gate, map results to REQ-001–005, document limitations, and name one separately accepted next action.", checkpoint: "Requirement-level evidence, residual risk, and a clear stop or next-safe-action decision." },
    ],
    evidence: [
      { title: "Context and specification", description: "Authoritative inputs, exclusions, open questions, REQ-001–005, non-goals, and acceptance mapping." },
      { title: "Traceable implementation", description: "One-file diff and passing deterministic checks mapped to accepted requirements." },
      { title: "Evaluation record", description: "Requirement results, limitations, residual risk, and next safe action." },
    ],
    providerActions: {
      codex: "Use the shared spec-driven skill; ask Codex to build the context map and accepted specification before editing, then retain requirement-level evidence.",
      claude: "Use the project skill; ask Claude Code to surface context conflicts and unresolved decisions before implementing the accepted requirement set.",
      antigravity: "Use GEMINI.md/workspace guidance plus the shared skill to keep context, specification, plan, implementation, and evaluation traceable.",
      copilot: "Use repository instructions and the shared skill to connect the product issue, accepted specification, bounded change, and requirement-level verification.",
    },
  },
  {
    slug: "customize-coding-agent",
    version: "0.1.0",
    kicker: "EXTENSIBILITY · TEAM CAPABILITY",
    title: "Coding-Agent Customisation and Extensibility",
    shortTitle: "Agent customisation",
    summary: "Turn successful individual practices into durable repository instructions, reusable Agent Skills, lifecycle hooks, approved tools, and repeatable delivery workflows.",
    mission: "Your team repeatedly reviews changes for API compatibility, test impact, and sensitive-data risk. Encode that practice once so the selected coding assistant can apply it consistently and transparently.",
    duration: "90 minutes",
    difficulty: "Intermediate",
    stack: "Provider-native configuration",
    access: "Repository configuration write",
    release: "Runnable v0.1",
    supportedFormats: ["90-minute facilitated", "Half-day extension", "Self-paced"],
    objectives: [
      "Separate durable repository facts from a reusable task workflow and deterministic enforcement.",
      "Author one portable Agent Skill and four thin provider entry points.",
      "Prove the customization with positive, negative, and ambiguous fixtures.",
    ],
    prerequisites: [
      "Node.js 22 or later and npm.",
      "One supported coding assistant capable of reading repository instructions.",
      "Permission to create repository-local guidance, skills, and non-destructive validation scripts.",
    ],
    preflight: [
      { command: "node --version", expected: "Major version 22 or newer." },
      { command: "npm test", expected: "Deterministic policy baseline passes." },
      { command: "npm run test:acceptance", expected: "Starter skill/adapters fail the known completeness gate." },
    ],
    guardrails: [
      "Keep always-on guidance concise; put detailed procedures in the shared skill.",
      "The hook may block or explain a deterministic rule, but must not silently perform a consequential action.",
      "Provider adapters reference the same skill and acceptance rubric rather than copying four curricula.",
    ],
    recovery: [
      "Disable the new hook or adapter if it blocks unrelated repository work.",
      "Return to the shared skill contract, fix the smallest failing fixture, and rerun all cases.",
      "Document ambiguous cases that still require engineer judgment.",
    ],
    completionCommand: "npm run verify",
    tags: ["Instructions", "Skills", "Hooks", "Guardrails"],
    source: "Portable Agent Skills contract with thin provider adapters",
    sourceUrl: "https://agentskills.io/",
    workspace: {
      path: "labs/customize-coding-agent/starter-system",
      commands: ["npm test", "npm run test:acceptance", "npm run verify"],
      expected: "Baseline green; starter customization fails the known completeness gate until the learner finishes the skill and adapters.",
    },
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
    version: "0.1.0",
    kicker: "AGENT DELIVERY · CONTROLLED RELEASE",
    title: "Agent Solution Delivery from the Coding Assistant",
    shortTitle: "Agent solution delivery",
    summary: "Move an agent solution from framing to delivery through tool contracts, implementation, evaluation, observability, packaging, deployment checks, and an approved release path.",
    mission: "Use the coding assistant and Agents CLI to deliver a small read-only agent from an explicit contract to a tested, observable package while keeping credentials, infrastructure, production access, and release approval human-owned.",
    duration: "Half day",
    difficulty: "Intermediate → advanced",
    stack: "Python · Google Agents CLI / ADK",
    access: "Local tools · no customer data",
    release: "Runnable contract v0.1",
    supportedFormats: ["Half-day facilitated", "Self-paced contract lab"],
    objectives: [
      "Write a runtime-neutral decision, input, output, tool, refusal, and ownership contract.",
      "Implement and test deterministic risk policy before adding model behavior.",
      "Use Agents CLI to evaluate agent behavior separately from code correctness.",
    ],
    prerequisites: [
      "Python 3.11 or later, uv, Node.js, and one supported coding assistant.",
      "Google Agents CLI for the ADK extension; an AI Studio key or approved Google Cloud access for model-backed runs.",
      "Only supplied synthetic inventory, requirements, and test-result fixtures.",
    ],
    preflight: [
      { command: "python3 --version", expected: "Python 3.11 or newer." },
      { command: "node verification/run-starter-tests.mjs contract", expected: "Deterministic starter contract tests pass." },
      { command: "node verification/run-starter-tests.mjs acceptance", expected: "Known behavioral acceptance cases fail before the learner completes the risk policy." },
      { command: "uvx google-agents-cli --help", expected: "Agents CLI is available for the optional ADK scaffold and evaluation stage." },
    ],
    guardrails: [
      "The supplied tool is read-only and can access only versioned synthetic fixtures.",
      "A model recommendation never deploys, edits source, or approves a modernization decision.",
      "Use deterministic tests for code contracts and Agents CLI evaluation for nondeterministic agent behavior.",
    ],
    recovery: [
      "If an output violates schema, stop before evaluation and restore the deterministic contract layer.",
      "If behavior evaluation fails, change one instruction or policy at a time and compare results.",
      "Never relax a risky/incomplete refusal case merely to improve the aggregate score.",
    ],
    completionCommand: "node verification/verify-lab.mjs",
    tags: ["Agent", "Tools", "Evaluation", "Observability"],
    source: "Google Agents CLI (Apache-2.0) as the first runtime; portable scenario and evaluation contract",
    sourceUrl: "https://github.com/google/agents-cli",
    workspace: {
      path: "labs/application-agent",
      commands: ["node verification/run-starter-tests.mjs contract", "node verification/verify-lab.mjs", "uvx google-agents-cli --help"],
      expected: "Deterministic contract layer verifies locally; model-backed Agents CLI evaluation remains an explicit participant step.",
    },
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
  {
    slug: "figma-to-code",
    version: "0.1.0",
    kicker: "DESIGN ENGINEERING · DESIGN SYSTEMS",
    title: "Design Engineering: Figma to Code",
    shortTitle: "Figma to Code",
    summary: "Connect design intent to implementation through Figma MCP, existing components, tokens, responsive behavior, and an evidence-backed visual review loop.",
    mission: "Use a supplied Figma frame and design-system map to implement one responsive product slice in the existing application, then compare the result with the design and close accessibility, interaction, and component-reuse gaps.",
    duration: "Half day",
    difficulty: "Intermediate",
    stack: "Figma MCP · React / TypeScript",
    access: "Design read · repository write",
    release: "Runnable contract v0.1",
    supportedFormats: ["Half-day facilitated", "Full-day design-engineering clinic", "Self-paced"],
    objectives: [
      "Translate frames, components, variables, tokens, annotations, and assets into an implementation plan.",
      "Reuse existing application components and make explicit decisions when the design system and code diverge.",
      "Validate responsive, interactive, visual, and accessibility behavior rather than stopping at generated markup.",
    ],
    prerequisites: [
      "Node.js 22 or later, npm, and a disposable branch of the supplied React application.",
      "Figma access plus an approved Figma MCP connection in the selected coding assistant.",
      "One supported coding assistant with repository read/write access and a human design reviewer.",
    ],
    preflight: [
      { command: "node --version", expected: "Major version 22 or newer." },
      { command: "npm test", expected: "Application baseline passes before visual changes." },
      { command: "git status --short", expected: "A clean disposable branch for the design slice." },
    ],
    guardrails: [
      "Treat Figma as design evidence, not permission to replace the application design system wholesale.",
      "Do not ship generated assets, inaccessible interactions, or new dependencies without an explicit decision.",
      "Retain screenshots or visual comparison notes alongside functional and accessibility checks.",
    ],
    recovery: [
      "Stop when the implementation diverges from a token, component, or interaction contract and record the discrepancy.",
      "Revert only the affected slice, clarify the design/code decision with the reviewer, and rerun the baseline.",
      "Keep the comparison evidence even when the chosen implementation is revised.",
    ],
    completionCommand: "npm test",
    tags: ["Figma", "MCP", "Components", "Accessibility"],
    source: "Figma MCP capabilities plus a workshop-owned design-system map",
    sourceUrl: "https://www.figma.com/developers/api",
    stages: [
      { title: "Read", eyebrow: "01 · DESIGN INTENT", description: "Inspect frames, components, variables, tokens, annotations, assets, and responsive states before writing implementation code.", checkpoint: "A design-to-code map with known gaps and reviewer decisions." },
      { title: "Map", eyebrow: "02 · EXISTING SYSTEM", description: "Locate reusable application components, styles, and interaction patterns; record where the implementation should extend rather than duplicate.", checkpoint: "An implementation plan tied to existing code and approved tokens." },
      { title: "Build", eyebrow: "03 · RESPONSIVE SLICE", description: "Implement the bounded slice, connect real interactions, and keep the diff inside the accepted design and engineering scope.", checkpoint: "A functioning responsive slice with component reuse." },
      { title: "Compare", eyebrow: "04 · FEEDBACK LOOP", description: "Review visual fidelity, responsive behavior, accessibility, and interaction states with the design evidence and close the highest-value gaps.", checkpoint: "Comparison notes, passing checks, and a clear design-engineering decision." },
    ],
    evidence: [
      { title: "Design-to-code map", description: "Frames, tokens, components, assets, states, and implementation decisions." },
      { title: "Working slice", description: "Responsive implementation reusing existing application components." },
      { title: "Review record", description: "Visual, interaction, accessibility, and residual-gap evidence." },
    ],
    providerActions: {
      codex: "Ask Codex to inspect the Figma MCP output and the existing component system, then produce a bounded design-to-code plan before editing.",
      claude: "Ask Claude Code to map design tokens to existing components, challenge visual assumptions, and retain comparison evidence.",
      antigravity: "Use the Figma MCP connection with workspace guidance to inspect design intent, implement one slice, and run the shared review checklist.",
      copilot: "Use Copilot agent mode with repository instructions to connect Figma evidence, component reuse, implementation, and accessibility checks.",
    },
  },
  {
    slug: "headless-autonomous-agent-workflows",
    version: "0.1.0",
    kicker: "AUTONOMY · CONTROLLED OPERATIONS",
    title: "Headless and Autonomous Agent Workflows",
    shortTitle: "Headless agent workflows",
    summary: "Convert an interactive workflow into a bounded non-interactive operation for scripts, CI/CD, schedules, or events with explicit controls and escalation.",
    mission: "Define and run a headless engineering workflow with structured inputs and outputs, bounded tools, permission policies, time and turn limits, audit evidence, failure handling, hooks, and human escalation.",
    duration: "Half day",
    difficulty: "Advanced",
    stack: "Node.js · CI/CD · provider CLI",
    access: "Read-only tools · explicit approvals",
    release: "Runnable contract v0.1",
    supportedFormats: ["Half-day facilitated", "Full-day automation clinic", "Self-paced"],
    objectives: [
      "Define a structured operation contract that can run without a live conversation.",
      "Use hooks to inject context, validate actions, run checks, capture evidence, and block unsafe operations.",
      "Retain human decision points for credentials, infrastructure, production access, and release approval.",
    ],
    prerequisites: [
      "Node.js 22 or later, Git, and a disposable repository or synthetic event fixture.",
      "One supported provider CLI with headless or non-interactive execution documented for the chosen environment.",
      "Permission to run local scripts and CI checks, but no production credentials or unrestricted write tools.",
    ],
    preflight: [
      { command: "node --version", expected: "Major version 22 or newer." },
      { command: "npm test", expected: "Workflow contract and policy baseline passes." },
      { command: "git status --short", expected: "A clean disposable branch or fixture workspace." },
    ],
    guardrails: [
      "Every tool, input, output, permission, timeout, and escalation path is explicit and version-controlled.",
      "Hooks may block, validate, or record; they must not silently grant credentials or approve a release.",
      "A successful run is not a deployment approval and must retain its audit evidence.",
    ],
    recovery: [
      "Stop on malformed output, a hook failure, a timeout, or a permission boundary violation.",
      "Replay the same structured input with the last known-good workflow and compare retained evidence.",
      "Escalate ambiguous or consequential actions to a named human owner instead of widening tool access.",
    ],
    completionCommand: "npm test",
    tags: ["Headless", "Hooks", "CI-CD", "Audit"],
    source: "Portable workflow contract with provider-specific CLI adapters",
    sourceUrl: "https://agentskills.io/",
    stages: [
      { title: "Bound", eyebrow: "01 · OPERATION", description: "Define structured inputs, outputs, tools, ownership, time limits, and completion conditions for the non-interactive run.", checkpoint: "An operation contract that can be reviewed without the live agent conversation." },
      { title: "Guard", eyebrow: "02 · POLICY", description: "Add permission rules, hooks, validation, audit capture, failure handling, and a human escalation route.", checkpoint: "A control map showing what the workflow can and cannot do." },
      { title: "Run", eyebrow: "03 · AUTOMATION", description: "Execute the workflow against synthetic events or a disposable repository and retain structured evidence for each step.", checkpoint: "A reproducible run with bounded tools and captured outputs." },
      { title: "Decide", eyebrow: "04 · RELEASE", description: "Review evidence, test failure and timeout paths, and make an explicit continue, revise, or stop decision.", checkpoint: "An operational readiness note with residual risk and named approval owners." },
    ],
    evidence: [
      { title: "Workflow contract", description: "Inputs, outputs, tools, permissions, limits, and completion conditions." },
      { title: "Control evidence", description: "Hook results, audit record, blocked actions, and recovery behavior." },
      { title: "Readiness decision", description: "Run results, residual risk, escalation, and release ownership." },
    ],
    providerActions: {
      codex: "Ask Codex to define the headless contract and hooks first, then run only the approved local workflow with retained evidence.",
      claude: "Use Claude Code to inspect non-interactive execution, challenge permission boundaries, and test failure and escalation paths.",
      antigravity: "Use Gemini CLI or Antigravity workflows with explicit tool policy, hooks, and time limits for the synthetic operation.",
      copilot: "Use Copilot CLI or agent mode to package the workflow for CI, keeping credentials, release, and infrastructure decisions human-owned.",
    },
  },
];

export function getWorkshop(slug: string) {
  return workshops.find((workshop) => workshop.slug === slug);
}
