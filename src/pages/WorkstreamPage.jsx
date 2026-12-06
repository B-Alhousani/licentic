import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Faq from "../components/Faq";
import Visual from "./WorkstreamVisual";
import workstreams from "./workstreamsData";
import { BOOKING_URL } from "../siteLinks";
import "./Workstreams.css";

// One service page per workstream, at /workstreams/<slug>.
// All text comes from workstreamsData.js.
export default function WorkstreamPage({ w }) {
  const others = workstreams.filter((x) => x.id !== w.id);

  useEffect(() => {
    document.title = `${w.name} | Licentic`;
  }, [w]);

  return (
    <div id="app" className="app">
      <section>
        <Navigation />
        <main className="ws wsp" style={{ "--ws": w.color }}>
          {/* Hero */}
          <header className="ws-hero wsp-hero">
            <div className="ws-band wsp-band" aria-hidden="true" />
            <div className="ws-container ws-hero-inner">
              <nav className="wsp-crumbs" aria-label="Breadcrumb">
                <a href="/workstreams">Workstreams</a>
                <span aria-hidden="true">/</span>
                <span>Workstream {w.number}</span>
              </nav>
              <h1 className="ws-title wsp-title">{w.name}</h1>
              <p className="ws-lead">{w.summary}</p>
              <div className="wsp-actions">
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="wsp-btn wsp-btn-primary">
                  Book a Spend Review
                </a>
                <a href="/workstreams" className="wsp-btn">See All Workstreams</a>
              </div>
            </div>
          </header>

          {/* What's included */}
          <section className="ws-container ws-detail wsp-detail" aria-labelledby="wsp-scope">
            <div className="ws-detail-text">
              <span className="ws-eyebrow">What&rsquo;s Included</span>
              <h2 id="wsp-scope" className="ws-detail-title">Scope of Work</h2>
              <p className="ws-detail-focus">{w.focus}</p>
              <ul className="ws-scope">
                {w.scope.map((s) => (<li key={s}>{s}</li>))}
              </ul>
              <div className="ws-deliver">
                <span className="ws-deliver-label">What you receive</span>
                <div className="ws-chips">{w.deliverables.map((d) => (<span key={d} className="ws-chip">{d}</span>))}</div>
              </div>
            </div>
            <div className="ws-detail-visual">
              <Visual type={w.visual} color={w.color} />
            </div>
          </section>

          {/* When to call us */}
          <section className="ws-container wsp-section" aria-labelledby="wsp-when">
            <span className="ws-eyebrow ws-eyebrow-center">When to Call Us</span>
            <h2 id="wsp-when" className="ws-section-title">Signs This Workstream Fits</h2>
            <div className="wsp-when">
              {w.whenToCall.map((t, i) => (
                <div key={t} className="wsp-when-card">
                  <span className="wsp-when-num">{String(i + 1).padStart(2, "0")}</span>
                  <p>{t}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Pricing */}
          <section className="ws-container wsp-section" aria-labelledby="wsp-price">
            <div className="wsp-price">
              <div>
                <span className="ws-eyebrow">How It&rsquo;s Priced</span>
                <h2 id="wsp-price" className="wsp-price-title">{w.model}</h2>
              </div>
              <p>{w.modelNote}</p>
            </div>
          </section>

          {/* FAQ */}
          <section className="ws-container wsp-section ws-faq-wrap" aria-labelledby="wsp-faq">
            <span className="ws-eyebrow ws-eyebrow-center">FAQ</span>
            <h2 id="wsp-faq" className="ws-section-title">Common Questions</h2>
            <Faq items={w.faqs} color={w.color} />
            <p className="wsp-faq-more">
              More questions? See the <a href="/workstreams#ws-faq-title">general FAQ</a> or <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">book a call</a>.
            </p>
          </section>

          {/* Other workstreams */}
          <section className="ws-container wsp-section" aria-labelledby="wsp-others">
            <span className="ws-eyebrow ws-eyebrow-center">Explore More</span>
            <h2 id="wsp-others" className="ws-section-title">Other Workstreams</h2>
            <div className="wsp-others">
              {others.map((o) => (
                <a key={o.id} href={`/workstreams/${o.slug}`} className="ws-tile wsp-other" style={{ "--ws": o.color }}>
                  <span className="ws-tile-num">{o.number}</span>
                  <h3 className="ws-tile-name">{o.name}</h3>
                  <p className="ws-tile-short">{o.short}</p>
                  <span className="ws-more">View service <span className="link-arrow" aria-hidden="true">&rarr;</span></span>
                </a>
              ))}
            </div>
          </section>

          {/* Closing CTA */}
          <section className="ws-container ws-cta wsp-cta">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="ws-cta-card ws-cta-primary">
              <span className="ws-cta-title">Start With a Spend Review</span>
              <span className="ws-cta-text">A 30 minute call to see whether this workstream is the right place to start.</span>
              <span className="ws-more">Book a 30 minute call <span className="link-arrow" aria-hidden="true">&rarr;</span></span>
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
