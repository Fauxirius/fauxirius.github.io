/* eslint-disable @next/next/no-html-link-for-pages -- vinext dev cannot reliably load the next/link RSC proxy. */
import { workshops } from "./workshops/data";

const providers = [
  { name: "OpenAI Codex", mark: "CX", note: "AGENTS.md · skills · approvals" },
  { name: "Claude Code", mark: "CL", note: "CLAUDE.md · skills · hooks" },
  { name: "Antigravity / Gemini", mark: "AG", note: "GEMINI.md · skills · hooks" },
  { name: "GitHub Copilot", mark: "GH", note: "instructions · skills · policies" },
];

const method = [
  {
    number: "01",
    title: "Choose a mission",
    text: "Start with an engineering outcome: modernize, customize, build, or govern.",
  },
  {
    number: "02",
    title: "Select one path",
    text: "Use the coding assistant already available in your enterprise environment.",
  },
  {
    number: "03",
    title: "Work the evidence loop",
    text: "Plan, make one bounded change, run checks, review the diff, and recover.",
  },
  {
    number: "04",
    title: "Carry it home",
    text: "Turn the lesson into repository guidance, a skill, or a governed workflow.",
  },
];

const deliveryModes = [
  { duration: "90 MIN", title: "Focused lab", text: "One bounded skill, known starting state, deterministic evidence, and a transferable team practice." },
  { duration: "HALF DAY", title: "Applied workshop", text: "Context, contract, implementation, recovery, and reviewer-ready evidence on one complete journey." },
  { duration: "FULL DAY", title: "Implementation studio", text: "Adds environment setup, deeper implementation, provider-specific smoke evidence, and facilitated review." },
  { duration: "MULTI-DAY", title: "Adoption pathway", text: "Sequence starter, customization, modernization, and agent-building journeys with team-level adoption evidence." },
  { duration: "SELF-PACED", title: "Independent route", text: "All prerequisites, checkpoints, recovery, commands, expected states, and completion evidence live in the package." },
];

export default function Home() {
  return (
    <main id="main-content">
      <a className="skip-link" href="#workshops">Skip to workshop catalogue</a>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Engineering Workshop Studio home">
          <span className="brand-mark" aria-hidden="true">DY</span>
          <span>
            <strong>Engineering Workshop Studio</strong>
            <small>by Deepak Yadav</small>
          </span>
        </a>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#workshops">Workshops</a>
          <a href="#method">Method</a>
          <a href="#formats">Formats</a>
          <a href="#facilitator">Facilitator</a>
          <a className="nav-cta" href="#workshops">Start learning</a>
        </nav>
      </header>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Open-source, hands-on enablement</div>
          <h1>One engineering method.<br /><em>Four coding-agent paths.</em></h1>
          <p>
            Self-service workshops for enterprise engineers who want to move from
            AI-assisted demos to safe, repeatable delivery in real repositories.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#workshops">Explore workshops <span aria-hidden="true">↘</span></a>
            <a className="button button-secondary" href="#method">See the learning method</a>
          </div>
          <div className="hero-proof" aria-label="Workshop qualities">
            <span><b>4</b> provider paths</span>
            <span><b>{workshops.length}</b> workshop journeys</span>
            <span><b>5</b> delivery modes</span>
            <span><b>0</b> customer data published</span>
          </div>
        </div>
        <div className="hero-console" aria-label="Workshop journey preview">
          <div className="console-top">
            <span className="console-status"><i /> WORKSHOP READY</span>
            <span>MODERNIZATION / 01</span>
          </div>
          <div className="console-body">
            <p className="console-label">YOUR MISSION</p>
            <h2>Modernize an order-processing service</h2>
            <p className="console-muted">Preserve observable behaviour while improving one bounded slice.</p>
            <div className="console-route">
              <span className="route-done">Assess</span>
              <i />
              <span className="route-active">Plan</span>
              <i />
              <span>Build</span>
              <i />
              <span>Prove</span>
            </div>
            <div className="console-agent">
              <div>
                <small>SELECTED PATH</small>
                <strong>Codex</strong>
              </div>
              <code>AGENTS.md</code>
            </div>
            <div className="console-evidence">
              <span>✓ Characterization tests</span>
              <span>✓ Reviewer-ready plan</span>
              <span className="pending">○ Verified change</span>
            </div>
          </div>
        </div>
      </section>

      <section className="provider-strip" aria-label="Supported coding assistants">
        <div className="shell provider-strip-inner">
          <p>Choose the path your team already uses</p>
          <div className="provider-logos">
            {providers.map((provider) => (
              <div className="provider-logo" key={provider.name}>
                <span>{provider.mark}</span>
                <div><strong>{provider.name}</strong><small>{provider.note}</small></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="workshops">
        <div className="section-heading split-heading">
          <div>
            <div className="eyebrow"><span /> Workshop catalogue</div>
            <h2>Start with the job to be done.</h2>
          </div>
          <p>Every journey teaches the same disciplined loop, then translates it into the native surfaces of your selected coding assistant.</p>
        </div>
        <div className="workshop-grid">
          {workshops.map((workshop, index) => (
            <article className={`workshop-card ${index === 0 ? "workshop-card-featured" : ""}`} key={workshop.slug}>
              <div className="card-topline">
                <span className={`status-pill ${workshop.release.startsWith("Runnable") ? "status-live" : ""}`}>{workshop.release}</span>
                <span>{workshop.duration}</span>
              </div>
              <p className="card-kicker">{workshop.kicker}</p>
              <h3>{workshop.title}</h3>
              <p>{workshop.summary}</p>
              <div className="tag-row">
                {workshop.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a className="card-link" href={`/workshops/${workshop.slug}`}>
                Open workshop <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="method-section" id="method">
        <div className="shell">
          <div className="section-heading method-heading">
            <div className="eyebrow eyebrow-light"><span /> The shared method</div>
            <h2>Portable practice.<br />Native execution.</h2>
            <p>The learning objective and proof stay fixed. Only the provider-specific guidance, reusable surface, and safety controls change.</p>
          </div>
          <div className="method-grid">
            {method.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell delivery-section" id="formats">
        <div className="section-heading split-heading">
          <div>
            <div className="eyebrow"><span /> Delivery modes</div>
            <h2>One contract.<br />Five ways to run it.</h2>
          </div>
          <p>Time changes the depth and facilitation—not the mission, safety boundary, or evidence standard. Only claim a format after its runbook and pilot evidence pass.</p>
        </div>
        <div className="delivery-grid">
          {deliveryModes.map((mode, index) => (
            <article key={mode.duration}>
              <span>{String(index + 1).padStart(2, "0")} · {mode.duration}</span>
              <h3>{mode.title}</h3>
              <p>{mode.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section shell facilitator" id="facilitator">
        <div className="facilitator-card">
          <div className="facilitator-monogram" aria-hidden="true"><span>DY</span></div>
          <div className="facilitator-copy">
            <div className="eyebrow"><span /> Your facilitator</div>
            <h2>Deepak Yadav</h2>
            <p className="facilitator-role">GenAI Architect · Enterprise Engineering Facilitator</p>
            <p>
              Practical enablement for teams adopting coding assistants, agentic delivery,
              code modernization, and production-minded AI engineering. The goal is simple:
              participants leave able to repeat the method inside their own systems.
            </p>
            <div className="facilitator-links">
              <a className="button button-primary" href="https://deepak-y.com" target="_blank" rel="noreferrer">Visit deepak-y.com <span aria-hidden="true">↗</span></a>
              <span>English · Self-paced · Facilitated</span>
            </div>
          </div>
        </div>
      </section>

      <section className="closing shell">
        <p className="eyebrow"><span /> Ready when your repository is</p>
        <h2>Choose a mission.<br />Leave with evidence.</h2>
        <a className="button button-primary" href="#workshops">Start a workshop <span aria-hidden="true">↘</span></a>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div><strong>Engineering Workshop Studio</strong><span>© 2026 Deepak Yadav</span></div>
          <p>Public learning material. Customer code and data stay in customer-controlled systems.</p>
          <a href="https://deepak-y.com" target="_blank" rel="noreferrer">deepak-y.com ↗</a>
        </div>
      </footer>
    </main>
  );
}
