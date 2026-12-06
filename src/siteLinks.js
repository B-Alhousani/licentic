// Contact details and links used across the site. Change them here only.
export const CONTACT_EMAIL = "contact@licentic.com";

// Microsoft Bookings page "Licentic" (service: Spend review, 30 min Teams call,
// Mon to Thu 9:00 to 17:00 UAE). Managed at bookings.cloud.microsoft.
export const BOOKING_URL = "https://bookings.cloud.microsoft/book/Licentic1@licentic.com/";

// Scrolls to the "Get in touch" details in the footer (present on every page).
export const scrollToContact = () => {
  const container = document.querySelector(".app");
  const el = document.getElementById("contact");
  if (!container || !el) {
    window.location.href = "/#contact";
    return;
  }
  const top = container.scrollTop + el.getBoundingClientRect().top - container.getBoundingClientRect().top;
  container.scrollTo({ top, behavior: "smooth" });
};

// Copies the email address, with a fallback for older browsers.
export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(CONTACT_EMAIL);
    return true;
  } catch {
    const t = document.createElement("textarea");
    t.value = CONTACT_EMAIL;
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand("copy");
    t.remove();
    return ok;
  }
};
