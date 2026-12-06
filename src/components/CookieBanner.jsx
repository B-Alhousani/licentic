import { useEffect, useState } from "react";
import { getConsent, needsConsent, setConsent, trackingConfigured } from "../analytics";

// Asks visitors in Europe once for consent before any tracking loads.
// Not shown elsewhere, or while no tracking IDs are set.
export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (trackingConfigured() && !getConsent() && needsConsent()) {
      const t = setTimeout(() => setOpen(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  if (!open) return null;

  const choose = (value) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <p className="cookie-text">
        We use cookies to see how visitors use our site so we can improve it. No advertising.{" "}
        <a href="/cookie-policy">Cookie Policy</a>
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn" onClick={() => choose("declined")}>Decline</button>
        <button type="button" className="cookie-btn cookie-btn-primary" onClick={() => choose("accepted")}>Accept</button>
      </div>
    </div>
  );
}
