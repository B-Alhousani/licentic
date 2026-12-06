// Visitor tracking for licentic.com.
// Paste the IDs below once the accounts exist. An empty ID means that tool is off.
// Visitors in Europe (EU/EEA, UK, Switzerland) are asked first with the cookie banner,
// and nothing loads until they click "Accept". Visitors elsewhere are tracked without a banner
// and can turn it off on the Cookie Policy page.
// Tracking only runs on the live site (never on the preview site or localhost).

// Google Analytics 4: Admin > Data streams > Web > Measurement ID (looks like G-XXXXXXXXXX)
export const GA4_ID = "G-64PETWW4J8";

// Microsoft Clarity: Settings > Overview > Project ID (looks like abcd1234ef)
export const CLARITY_ID = "zoxkmunqmw";

// Google Search Console: the content="..." value of the HTML tag verification method.
// It is added to every page at build time (no cookies, no banner needed).
export const GOOGLE_SITE_VERIFICATION = "gjKXcFAMDCdz5Q7SrbObd0wuDApGHhpXFPxztJV4GDU";

const LIVE_HOSTS = ["licentic.com", "www.licentic.com"];
const BOOKING_HOST = "bookings.cloud.microsoft";
const CONSENT_KEY = "licentic-cookie-consent"; // "accepted" or "declined"

// Does this visitor need to be asked first? Decided by the device's time zone,
// which needs no server and no extra request. All European time zones count
// (a few non EU ones included, to be safe). If the time zone can't be read, we ask.
const CONSENT_TIME_ZONES = /^(Europe\/|Atlantic\/(Azores|Madeira|Canary|Faroe|Reykjavik)|Arctic\/Longyearbyen|Africa\/Ceuta)/;
export function needsConsent() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!tz) return true;
    return CONSENT_TIME_ZONES.test(tz);
  } catch {
    return true;
  }
}

export const isLiveSite = () => typeof window !== "undefined" && LIVE_HOSTS.includes(window.location.hostname);
export const trackingConfigured = () => Boolean(GA4_ID || CLARITY_ID);

export function getConsent() {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* private mode: the choice lasts for this visit only */
  }
  if (value === "accepted") startTracking();
  window.dispatchEvent(new Event("licentic-consent"));
}

// Used by the buttons on the Cookie Policy page. "declined" also removes any analytics cookies.
export function changeConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* ignore */
  }
  if (value === "declined") {
    const host = window.location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach((c) => {
      const name = c.split("=")[0].trim();
      if (/^(_ga|_gid|_gat|_clck|_clsk|CLID|MUID)/.test(name)) {
        [host, "." + host, ""].forEach((d) => {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? "; domain=" + d : ""}`;
        });
      }
    });
  }
  window.location.reload();
}

// Is analytics on for this visitor right now?
export function analyticsActive() {
  const c = getConsent();
  if (c === "accepted") return true;
  if (c === "declined") return false;
  return !needsConsent();
}

// Sends a named event (a "goal") to the tools that are running.
export function track(name, params = {}) {
  if (window.gtag) window.gtag("event", name, params);
  if (window.clarity) window.clarity("event", name);
}

let started = false;
function startTracking() {
  if (started || !isLiveSite() || !trackingConfigured()) return;
  started = true;

  if (GA4_ID) {
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
  }

  if (CLARITY_ID) {
    window.clarity =
      window.clarity ||
      function clarity() {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
    document.head.appendChild(s);
  }

  // Goals: the clicks that matter most
  document.addEventListener(
    "click",
    (e) => {
      const a = e.target.closest && e.target.closest("a");
      if (!a || !a.href) return;
      const page = window.location.pathname;
      if (a.hostname === BOOKING_HOST) track("book_spend_review_click", { page });
      else if (a.protocol === "mailto:") track("email_click", { page });
      else if (a.protocol === "tel:") track("phone_click", { page });
      else if (a.hostname.endsWith("linkedin.com")) track("linkedin_click", { page });
    },
    true
  );
}

// Called once when the site loads: tracks visitors who accepted, and visitors outside Europe
// who have not turned it off.
export function initAnalytics() {
  if (analyticsActive()) startTracking();
}
