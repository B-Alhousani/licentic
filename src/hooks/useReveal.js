import { useEffect } from "react";

// Adds a soft fade and scale in to elements as they scroll into view.
// Styles live in styles/glass.css (.reveal and .reveal.in-view).
export default function useReveal(selectors, rootSelector = ".app") {
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = Array.from(document.querySelectorAll(selectors));
    if (reduce || !("IntersectionObserver" in window)) return;

    els.forEach((el) => el.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { root: document.querySelector(rootSelector), threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selectors, rootSelector]);
}
