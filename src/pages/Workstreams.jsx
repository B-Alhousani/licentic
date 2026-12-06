import { useEffect, useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import workstreams from "./workstreamsData";
import "./Workstreams.css";
import { BOOKING_URL } from "../siteLinks";
import Visual from "./WorkstreamVisual";
import Faq from "../components/Faq";
import generalFaqs from "./faqData";

const stats = [
  { value: "$25M+", label: "in verified client savings" },
  { value: "100%", label: "audit defense pass rate to date" },
  { value: "6 to 8", label: "weeks for a typical engagement" },
  { value: "10+", label: "top technology vendors covered" },
];

const steps = [
  { title: "Framework Agreement", text: "One agreement sets the terms. Each workstream can then be engaged on its own." },
  { title: "Work Order", text: "A work order defines the scope, deliverables, timeline, and commercial model." },
  { title: "Delivery in 6 to 8 Weeks", text: "Kick off, execution, initial findings, then final deliverables." },
  { title: "Verified Results", text: "Savings are measured against the agreed baseline and certified." },
];

const models = [
  { name: "Success Based", text: "Paid from verified savings. Licentic earns a share of the savings you actually realize.", tag: "Most popular" },
  { name: "Fixed Fee", text: "A predefined fee for assessments, models, and advisory work where savings are indirect." },
  { name: "Hybrid", text: "A one time assessment fee plus a share of verified savings, with the fee credited against it." },
];

const scrollInApp = (id) => {
  const container = document.querySelector(".app");
  const el = document.getElementById(id);
  if (!container || !el) return;
  const top = container.scrollTop + el.getBoundingClientRect().top - container.getBoundingClientRect().top - 150;
  container.scrollTo({ top, behavior: "smooth" });
};

export default function Workstreams() {
  const [active, setActive] = useState(workstreams[0].id);

  useEffect(() => {
    document.title = "Workstreams | Licentic";
    // Arriving with a link like /workstreams#readiness
    const hash = window.location.hash.replace("#", "");
    if (hash) setTimeout(() => scrollInApp(hash), 300);
  }, []);

  // Highlight the workstream being read in the sticky bar
  useEffect(() => {
    const root = document.querySelector(".app");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { root, rootMargin: "-45% 0px -50% 0px" }
    );
    workstreams.forEach((w) => { const el = document.getElementById(w.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  return (
    <div id="app" className="app">
      <section>
        <Navigation />
        <main className="ws">
          {/* Hero with slanted gradient band */}
          <header className="ws-hero">
            <div className="ws-band" aria-hidden="true" />
            <div className="ws-container ws-hero-inner">
              <span className="hero-eyebrow-pill"><span className="hero-eyebrow-dot" />Service catalogue</span>
              <h1 className="ws-title">Five workstreams. One clear view of your technology spend.</h1>
              <p className="ws-lead">
                Advisory services delivered under a framework agreement and activated through individual work orders.
                Engage one workstream or combine them, each focused on a measurable outcome.
              </p>
            </div>
          </header>

          {/* Bento overview */}
          <section className="ws-container ws-bento" aria-label="Workstreams at a glance">
            {workstreams.map((w) => (
              <a
                key={w.id}
                href={`#${w.id}`}
                onClick={(e) => { e.preventDefault(); scrollInApp(w.id); }}
                className={`ws-tile ws-tile-${w.number}`}
                style={{ "--ws": w.color }}
              >
                <span className="ws-tile-num">{w.number}</span>
                <h2 className="ws-tile-name">{w.name}</h2>
                <p className="ws-tile-short">{w.short}</p>
                <span className="ws-tile-foot">
                  <span className="ws-tag">{w.model}</span>
                  <span className="ws-more">Learn more <span className="link-arrow" aria-hidden="true">&rarr;</span></span>
                </span>
              </a>
            ))}
          </section>

          <div className="ws-sticky-scope">
          {/* Sticky jump bar */}
          <nav className="ws-jump" aria-label="Jump to a workstream">
            <div className="ws-jump-inner">
              {workstreams.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => scrollInApp(w.id)}
                  className={`ws-jump-link ${active === w.id ? "is-active" : ""}`}
                  style={{ "--ws": w.color }}
                >
                  <span className="ws-jump-num">{w.number}</span>
                  <span className="ws-jump-name">{w.label}</span>
                </button>
              ))}
            </div>
          </nav>

          {/* One section per workstream */}
          {workstreams.map((w, i) => (
            <section key={w.id} id={w.id} className={`ws-container ws-detail ${i % 2 ? "is-flipped" : ""}`} style={{ "--ws": w.color }}>
              <div className="ws-detail-text">
                <span className="ws-eyebrow">Workstream {w.number}</span>
                <h2 className="ws-detail-title">{w.name}</h2>
                <p className="ws-detail-summary">{w.summary}</p>
                <ul className="ws-scope">
                  {(w.scopeHighlights || w.scope).map((s) => (<li key={s}>{s}</li>))}
                </ul>
                <div className="ws-deliver">
                  <span className="ws-deliver-label">What you receive</span>
                  <div className="ws-chips">{w.deliverables.map((d) => (<span key={d} className="ws-chip">{d}</span>))}</div>
                </div>
                {/* Pricing note removed here to keep the page light; it still shows on each service page. */}
                <a href={`/workstreams/${w.slug}`} className="ws-more ws-detail-link">
                  Full service details <span className="link-arrow" aria-hidden="true">&rarr;</span>
                </a>
              </div>
              <div className="ws-detail-visual">
                <Visual type={w.visual} color={w.color} />
              </div>
            </section>
          ))}

          </div>

          {/* Stats band */}
          <section className="ws-container ws-stats" aria-label="Licentic in numbers">
            {stats.map((s) => (
              <div key={s.label} className="ws-stat">
                <span className="ws-stat-value">{s.value}</span>
                <span className="ws-stat-label">{s.label}</span>
              </div>
            ))}
          </section>

          {/* How an engagement works */}
          <section className="ws-container ws-steps-wrap">
            <span className="ws-eyebrow ws-eyebrow-center">How it works</span>
            <h2 className="ws-section-title">From First Call to Verified Savings</h2>
            <ol className="ws-steps">
              {steps.map((s, i) => (
                <li key={s.title} className="ws-step">
                  <span className="ws-step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Engagement models */}
          <section className="ws-container ws-models-wrap">
            <span className="ws-eyebrow ws-eyebrow-center">Engagement models</span>
            <h2 className="ws-section-title">Pay in the Way That Fits the Work</h2>
            <div className="ws-models">
              {models.map((m) => (
                <div key={m.name} className={`ws-model-card ${m.tag ? "is-featured" : ""}`}>
                  {m.tag && <span className="ws-tag">{m.tag}</span>}
                  <h3>{m.name}</h3>
                  <p>{m.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Frequently asked questions */}
          <section className="ws-container ws-faq-wrap" aria-labelledby="ws-faq-title">
            <span className="ws-eyebrow ws-eyebrow-center">FAQ</span>
            <h2 id="ws-faq-title" className="ws-section-title">Frequently Asked Questions</h2>
            <Faq items={generalFaqs} />
          </section>

          {/* Closing CTA */}
          <section className="ws-container ws-cta">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="ws-cta-card ws-cta-primary">
              <span className="ws-cta-title">Start With a Spend Review</span>
              <span className="ws-cta-text">Tell us where your technology spend is heading and we will show you where it can go further.</span>
              <span className="ws-more">Book a 30 minute call <span className="link-arrow" aria-hidden="true">&rarr;</span></span>
            </a>
            <a href="/knowledge-hub" className="ws-cta-card">
              <span className="ws-cta-title">Explore the Knowledge Hub</span>
              <span className="ws-cta-text">Guides and tools on how software is licensed, counted, and optimized.</span>
              <span className="ws-more">Open the hub <span className="link-arrow" aria-hidden="true">&rarr;</span></span>
            </a>
          </section>
        </main>
      </section>
      <section>
        <Footer />
      </section>
    </div>
  );
}
