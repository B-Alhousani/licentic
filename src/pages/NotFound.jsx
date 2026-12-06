import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import "./KnowledgeHub.css";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found | Licentic";
  }, []);

  return (
    <div id="app" className="app">
      <section>
        <Navigation />
        <main className="kh nf">
          <div className="kh-container nf-inner">
            <p className="kh-eyebrow">Error 404</p>
            <h1 className="kh-title">This Page Doesn't Exist</h1>
            <p className="kh-intro">
              The link may be out of date, or the address may have a typo. Here are the best places to go next.
            </p>
            <div className="nf-links">
              <a href="/" className="hero-cta-primary nf-btn">Back to Home</a>
              <a href="/workstreams" className="hero-cta-secondary nf-btn">Explore Our Workstreams</a>
              <a href="/knowledge-hub" className="hero-cta-secondary nf-btn">Knowledge Hub</a>
            </div>
          </div>
        </main>
      </section>
      <section>
        <Footer />
      </section>
    </div>
  );
}
