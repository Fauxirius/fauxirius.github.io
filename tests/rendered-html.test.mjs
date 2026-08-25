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

  const html = await response.text();
  assert.match(html, /Engineering Workshop Studio/);
  assert.match(html, /One engineering method/);
  assert.match(html, /OpenAI Codex/);
  assert.match(html, /Claude Code/);
  assert.match(html, /Antigravity \/ Gemini/);
  assert.match(html, /GitHub Copilot/);
  assert.match(html, /Modernize an order-processing service/);
  assert.match(html, /Build a modernization change advisor/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("renders every workshop route with a self-service contract", async () => {
  const routes = [
    "/workshops/reliable-agent-loop",
    "/workshops/modernization-dotnet",
    "/workshops/customize-coding-agent",
    "/workshops/application-agent",
  ];

  for (const route of routes) {
    const response = await render(route);
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.match(html, /YOUR MISSION/);
    assert.match(html, /Choose your coding agent/);
    assert.match(html, /COMPLETION EVIDENCE/);
    assert.match(html, /Customer-safe by design/);
    assert.match(html, /Codex/);
    assert.match(html, /Claude Code/);
    assert.match(html, /Antigravity/);
    assert.match(html, /Copilot/);
  }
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
