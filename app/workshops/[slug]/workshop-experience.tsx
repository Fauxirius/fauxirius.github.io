"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ProviderId, Workshop } from "../data";
import { providers } from "../data";

const validProvider = (value: string | null): value is ProviderId =>
  providers.some((provider) => provider.id === value);

export default function WorkshopExperience({ workshop }: { workshop: Workshop }) {
  const [providerId, setProviderId] = useState<ProviderId>("codex");
  const [stage, setStage] = useState(0);
  const [evidence, setEvidence] = useState<boolean[]>(workshop.evidence.map(() => false));
  const [copied, setCopied] = useState(false);
  const progressLoaded = useRef(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const queryProvider = new URLSearchParams(window.location.search).get("provider");
      const savedProvider = window.localStorage.getItem("workshop-provider");
      const nextProvider = validProvider(queryProvider)
        ? queryProvider
        : validProvider(savedProvider)
          ? savedProvider
          : "codex";
      setProviderId(nextProvider);

      const savedProgress = window.localStorage.getItem(`workshop-progress:${workshop.slug}`);
      if (savedProgress) {
        try {
          const parsed = JSON.parse(savedProgress) as { stage?: number; evidence?: boolean[] };
          if (typeof parsed.stage === "number") setStage(Math.min(parsed.stage, workshop.stages.length - 1));
          if (Array.isArray(parsed.evidence) && parsed.evidence.length === workshop.evidence.length) setEvidence(parsed.evidence);
        } catch {
          // Invalid local progress is ignored; the workshop remains fully usable.
        }
      }
      progressLoaded.current = true;
    });

    return () => window.cancelAnimationFrame(frame);
  }, [workshop.evidence.length, workshop.slug, workshop.stages.length]);

  useEffect(() => {
    if (!progressLoaded.current) return;
    window.localStorage.setItem(`workshop-progress:${workshop.slug}`, JSON.stringify({ stage, evidence }));
  }, [stage, evidence, workshop.slug]);

  const provider = useMemo(
    () => providers.find((item) => item.id === providerId) ?? providers[0],
    [providerId],
  );

  const selectProvider = (id: ProviderId) => {
    setProviderId(id);
    window.localStorage.setItem("workshop-provider", id);
    const url = new URL(window.location.href);
    url.searchParams.set("provider", id);
    window.history.replaceState({}, "", url);
  };

  const toggleEvidence = (index: number) => {
    setEvidence((current) => current.map((value, itemIndex) => itemIndex === index ? !value : value));
  };

  const starterBrief = `MISSION\n${workshop.mission}\n\nCURRENT STAGE\n${workshop.stages[stage].title}: ${workshop.stages[stage].description}\n\nWORKING AGREEMENT\nInspect before editing. State assumptions. Keep changes bounded. Run the agreed checks. Report evidence and residual risk; do not claim success without verification.`;

  const copyBrief = async () => {
    await navigator.clipboard.writeText(starterBrief);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const completed = evidence.filter(Boolean).length;

  return (
    <main className="workshop-page">
      <header className="site-header workshop-header">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">DY</span>
          <span><strong>Engineering Workshop Studio</strong><small>by Deepak Yadav</small></span>
        </Link>
        <nav className="site-nav" aria-label="Workshop navigation">
          <Link href="/#workshops">All workshops</Link>
          <a href="#mission">Mission</a>
          <a href="#evidence">Evidence</a>
          <span className="progress-chip">{completed}/{workshop.evidence.length} evidence</span>
        </nav>
      </header>

      <section className="workshop-hero shell">
        <div className="breadcrumb"><Link href="/">Studio</Link><span>/</span><Link href="/#workshops">Workshops</Link><span>/</span><b>{workshop.shortTitle}</b></div>
        <div className="workshop-title-grid">
          <div>
            <p className="eyebrow"><span /> {workshop.kicker}</p>
            <h1>{workshop.title}</h1>
            <p className="workshop-summary">{workshop.summary}</p>
          </div>
          <div className="workshop-meta-card">
            <dl>
              <div><dt>Duration</dt><dd>{workshop.duration}</dd></div>
              <div><dt>Level</dt><dd>{workshop.difficulty}</dd></div>
              <div><dt>Stack</dt><dd>{workshop.stack}</dd></div>
              <div><dt>Access</dt><dd>{workshop.access}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="workshop-main shell" id="mission">
        <div className="mission-column">
          <article className="mission-card">
            <p className="card-kicker">YOUR MISSION</p>
            <h2>{workshop.mission}</h2>
            <div className="mission-rule"><span>Same mission</span><i /><span>Same evidence</span><i /><strong>Your selected agent</strong></div>
          </article>

          {workshop.workspace ? (
            <article className="workspace-card" aria-label="Runnable workshop package">
              <div>
                <p className="card-kicker">RUNNABLE WORKSPACE</p>
                <h2>{workshop.workspace.path}</h2>
                <p>{workshop.workspace.expected}</p>
              </div>
              <ol>
                {workshop.workspace.commands.map((command, index) => (
                  <li key={command}><span>0{index + 1}</span><code>{command}</code></li>
                ))}
              </ol>
            </article>
          ) : null}

          <div className="stage-selector" role="tablist" aria-label="Workshop stages">
            {workshop.stages.map((item, index) => (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={stage === index}
                className={stage === index ? "active" : index < stage ? "complete" : ""}
                onClick={() => setStage(index)}
              >
                <span>{index < stage ? "✓" : `0${index + 1}`}</span>
                <b>{item.title}</b>
              </button>
            ))}
          </div>

          <article className="stage-card" aria-live="polite">
            <div className="stage-card-top"><span>{workshop.stages[stage].eyebrow}</span><span>Checkpoint {stage + 1} of {workshop.stages.length}</span></div>
            <h2>{workshop.stages[stage].title}</h2>
            <p>{workshop.stages[stage].description}</p>
            <div className="checkpoint-box">
              <span>READY WHEN</span>
              <p>{workshop.stages[stage].checkpoint}</p>
            </div>
            <div className="stage-actions">
              <button className="button button-secondary" type="button" onClick={copyBrief}>{copied ? "Brief copied" : "Copy starter brief"}</button>
              <button className="button button-primary" type="button" onClick={() => setStage((current) => Math.min(current + 1, workshop.stages.length - 1))} disabled={stage === workshop.stages.length - 1}>
                {stage === workshop.stages.length - 1 ? "Final checkpoint" : `Continue to ${workshop.stages[stage + 1].title}`} <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        </div>

        <aside className="provider-panel">
          <div className="panel-heading">
            <p className="card-kicker">EXECUTION PATH</p>
            <h2>Choose your coding agent</h2>
            <p>Your selection persists across workshop journeys on this device.</p>
          </div>
          <div className="provider-buttons" role="group" aria-label="Coding agent selection">
            {providers.map((item) => (
              <button key={item.id} type="button" onClick={() => selectProvider(item.id)} aria-pressed={providerId === item.id} className={providerId === item.id ? "selected" : ""}>
                <span>{item.shortName.slice(0, 2).toUpperCase()}</span>{item.shortName}<i aria-hidden="true">{providerId === item.id ? "✓" : ""}</i>
              </button>
            ))}
          </div>
          <div className="provider-detail" aria-live="polite">
            <div className="provider-detail-title"><span>{provider.shortName.slice(0, 2).toUpperCase()}</span><div><small>SELECTED</small><h3>{provider.name}</h3></div></div>
            <p>{provider.description}</p>
            <dl>
              <div><dt>Persistent guidance</dt><dd><code>{provider.guidance}</code></dd></div>
              <div><dt>Reusable workflow</dt><dd>{provider.workflow}</dd></div>
              <div><dt>Safety control</dt><dd>{provider.control}</dd></div>
            </dl>
            <div className="next-action"><span>START HERE</span><p>{workshop.providerActions[providerId]}</p></div>
          </div>
          <div className="safety-note"><span aria-hidden="true">◇</span><p><strong>Customer-safe by design</strong>Use only approved repositories, accounts, models, tools, and synthetic lab data. Never paste credentials or customer data.</p></div>
        </aside>
      </section>

      <section className="evidence-section" id="evidence">
        <div className="shell">
          <div className="section-heading split-heading evidence-heading">
            <div><p className="eyebrow eyebrow-light"><span /> COMPLETION EVIDENCE</p><h2>Evidence, not a completion claim.</h2></div>
            <p>Check an item only after you have inspected the artifact and can explain what it proves—and what it does not.</p>
          </div>
          <div className="evidence-grid">
            {workshop.evidence.map((item, index) => (
              <button className={evidence[index] ? "evidence-item checked" : "evidence-item"} type="button" onClick={() => toggleEvidence(index)} key={item.title} aria-pressed={evidence[index]}>
                <span className="evidence-check">{evidence[index] ? "✓" : `0${index + 1}`}</span>
                <span><strong>{item.title}</strong><small>{item.description}</small></span>
              </button>
            ))}
          </div>
          <div className="source-note">
            <span>SOURCE BASIS</span>
            {workshop.sourceUrl ? <a href={workshop.sourceUrl}>{workshop.source} ↗</a> : <p>{workshop.source}</p>}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div><strong>Engineering Workshop Studio</strong><span>© 2026 Deepak Yadav</span></div>
          <p>Progress is stored only in this browser. No workshop data is sent or collected.</p>
          <Link href="/#workshops">Choose another workshop ↑</Link>
        </div>
      </footer>
    </main>
  );
}
