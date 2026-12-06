import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { CONTACT_EMAIL } from "../siteLinks";
import { GA4_ID, CLARITY_ID, getConsent, resetConsent } from "../analytics";
import "./KnowledgeHub.css";

const UPDATED = "6 December 2026";

export default function CookiePolicy() {
  useEffect(() => {
    document.title = "Cookie Policy | Licentic";
  }, []);

  const consent = getConsent();
  const status = consent === "accepted" ? "You have accepted analytics cookies." : consent === "declined" ? "You have declined analytics cookies." : "You have not made a choice yet.";

  return (
    <div id="app" className="app">
      <section>
        <Navigation />
        <main className="kh legal">
          <div className="kh-container legal-inner">
            <p className="kh-eyebrow">Legal</p>
            <h1 className="kh-title kh-title-left">Cookie Policy</h1>
            <p className="legal-updated">Last updated {UPDATED}</p>

            <h2>What cookies are</h2>
            <p>
              Cookies are small files a website stores in your browser. They help a site remember your choices and
              understand how it is used.
            </p>

            <h2>How Licentic uses them</h2>
            <p>
              We use analytics cookies only to understand how visitors find and use licentic.com, for example which
              pages are read and where visitors come from, so we can improve the site. We do not use advertising
              cookies, and we do not sell any data. Analytics cookies are set only after you click Accept on the
              cookie banner.
            </p>

            <h2>Cookies we may set</h2>
            <div className="legal-table-wrap">
              <table className="legal-table">
                <thead>
                  <tr><th>Provider</th><th>Cookies</th><th>Purpose</th><th>Duration</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Licentic</td>
                    <td>licentic-cookie-consent (stored in your browser)</td>
                    <td>Remembers whether you accepted or declined analytics cookies.</td>
                    <td>Until you clear it</td>
                  </tr>
                  {GA4_ID && (
                    <tr>
                      <td>Google Analytics</td>
                      <td>_ga, _ga_*</td>
                      <td>Counts visits and shows how the site is used, such as pages viewed and traffic sources.</td>
                      <td>Up to 2 years</td>
                    </tr>
                  )}
                  {CLARITY_ID && (
                    <tr>
                      <td>Microsoft Clarity</td>
                      <td>_clck, _clsk, CLID, MUID</td>
                      <td>Shows how visitors scroll and click, to find parts of the site that are hard to use.</td>
                      <td>1 day to 1 year</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <h2>Your choice</h2>
            <p>{status} You can change your choice at any time, and you can also block or delete cookies in your browser settings.</p>
            <button type="button" className="hero-cta-secondary legal-btn" onClick={resetConsent}>Change Cookie Settings</button>

            <h2>Contact</h2>
            <p>
              Questions about this policy can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </main>
      </section>
      <section>
        <Footer />
      </section>
    </div>
  );
}
