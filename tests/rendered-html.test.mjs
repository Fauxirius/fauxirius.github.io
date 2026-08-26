import assert from "node:assert/strict";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the workshop studio landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);

  const html = await response.text();
  assert.match(html, /Engineering Workshop Studio/);
  assert.match(html, /One engineering method/);
  assert.match(html, /OpenAI Codex/);
  assert.match(html, /Claude Code/);
  assert.match(html, /Antigravity \/ Gemini/);
  assert.match(html, /GitHub Copilot/);
  assert.match(html, /Five ways to run it/);
  assert.match(html, /MULTI-DAY/);
  assert.match(html, /Skip to workshop catalogue/);
  assert.match(html, /Context Engineering for Agentic Delivery/);
  assert.match(html, /Spec-Driven Development: Brownfield/);
  assert.match(html, /Engineer a spec-driven product slice/);
  assert.match(html, /Java and Spring Modernisation/);
  assert.match(html, /Agent Solution Delivery from the Coding Assistant/);
  assert.match(html, /Design Engineering: Figma to Code/);
  assert.match(html, /Headless and Autonomous Agent Workflows/);
  assert.match(html, /Runnable v0\.2/);
  assert.doesNotMatch(html, /Available now/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("renders every workshop route with a self-service contract", async () => {
  const routes = [
    "/workshops/reliable-agent-loop",
    "/workshops/spec-driven-greenfield",
    "/workshops/modernization-dotnet",
    "/workshops/modernization-java",
    "/workshops/customize-coding-agent",
    "/workshops/application-agent",
    "/workshops/figma-to-code",
    "/workshops/headless-autonomous-agent-workflows",
  ];

  for (const route of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.match(html, /YOUR MISSION/);
    assert.match(html, /Choose your coding agent/);
    assert.match(html, /COMPLETION EVIDENCE/);
    assert.match(html, /Customer-safe by design/);
    assert.match(html, /SELF-SERVICE CONTRACT/);
    assert.match(html, /Everything needed to start/);
    assert.match(html, /PREFLIGHT/);
    assert.match(html, /NON-NEGOTIABLE BOUNDARIES/);
    assert.match(html, /RECOVERY ROUTE/);
    assert.match(html, /FINAL VERIFICATION/);
    assert.match(html, /Official .* guidance/);
    assert.match(html, /role="tablist"/);
    assert.match(html, /role="tabpanel"/);
    assert.match(html, /Codex/);
    assert.match(html, /Claude Code/);
    assert.match(html, /Antigravity/);
    assert.match(html, /Copilot/);
  }
});

test("publishes honest release and source boundaries", async () => {
  const modernization = await (await render("/workshops/modernization-dotnet")).text();
  assert.match(modernization, /Source adapter ready/);
  assert.match(modernization, /fa81d0841c9198027f510da672a132c81ee033b8/);
  assert.match(modernization, /evidence verifier explains which learner artifacts are still missing/i);

  const applicationAgent = await (await render("/workshops/application-agent")).text();
  assert.match(applicationAgent, /Runnable contract v0\.1/);
  assert.match(applicationAgent, /uvx google-agents-cli/);
  assert.match(applicationAgent, /read-only/);

  const javaModernization = await (await render("/workshops/modernization-java")).text();
  assert.match(javaModernization, /88e37c15cf6fc8490b01bc3e8e2c800cec1ac272/);
  assert.match(javaModernization, /Apache-2\.0/);

  const specDriven = await (await render("/workshops/spec-driven-greenfield")).text();
  assert.match(specDriven, /Runnable v0\.1/);
  assert.match(specDriven, /REQ-001/);
});

test("does not duplicate the site name in workshop metadata", async () => {
  const response = await render("/workshops/reliable-agent-loop");
  const html = await response.text();
  assert.match(html, /<title>Context engineering \| Engineering Workshop Studio<\/title>/);
  assert.doesNotMatch(html, /Engineering Workshop Studio \| Engineering Workshop Studio/);
});

test("connects the reliable-loop journey to its runnable workspace", async () => {
  const response = await render("/workshops/reliable-agent-loop");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /RUNNABLE WORKSPACE/);
  assert.match(html, /labs\/reliable-agent-loop\/starter-system/);
  assert.match(html, /npm run test:acceptance/);
  assert.match(html, /Baseline green; acceptance red/);
});

test("ships without starter-only code", async () => {
  const { access, readFile } = await import("node:fs/promises");
  await assert.rejects(access(new URL("../app/_sites-preview/", import.meta.url)));
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.doesNotMatch(page, /SkeletonPreview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.ok(root);
});
