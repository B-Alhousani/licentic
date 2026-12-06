// Knowledge Hub entries.
// To add a new resource: put its HTML file in public/embeds/
// and add an entry below. The page will appear on /knowledge-hub automatically.
const knowledgeHubItems = [
  {
    slug: "licensing-map",
    file: "/embeds/licensing-map.html",
    title: "The Licensing Map",
    tag: "Interactive guide",
    summary:
      "A field guide to how software is counted. Explore licensing models across infrastructure, people and consumption, then tap a vendor to see where its products sit on the map.",
    updated: "4 Oct 2026",
  },
  {
    slug: "workday-fse-licensing",
    // Older address, kept working (shared on the preview site before the rename)
    aliases: ["workday-fse-case-study"],
    file: "/embeds/workday-fse-case-study.html",
    // Short title on the Knowledge Hub card
    title: "Workday FSE: The True Up Trap",
    // Full title on the page itself and in search results
    seoTitle: "Workday FSE Explained: How to Avoid Overpaying at True Up",
    tag: "Case study",
    summary:
      "Workday bills on Full Service Equivalents (FSE), not headcount. Part time, contingent and inactive records counted at the wrong weight can add millions over a contract term. See how it happens, then test the gap on your own numbers.",
    metaDescription:
      "Workday bills on Full Service Equivalents (FSE), not headcount. Learn how wrong worker weights inflate your true up, and estimate your own gap with a free calculator.",
    updated: "1 Dec 2026",
    // Shown under the case study and marked up for search engines and AI assistants
    faqTitle: "Workday FSE: Common Questions",
    faqs: [
      { q: "What is a Workday Full Service Equivalent (FSE)?", a: "FSE is the weighted worker count Workday uses to price HCM subscriptions. A full time employee counts as one FSE, while part time and contingent workers count at the lower weights set in your order form, and inactive records should count as zero." },
      { q: "Is my Workday contract priced on FSE or on headcount?", a: "Check the metric in your order form. If it is FSE, the weights for each worker category decide what you pay at every true up. If it is plain headcount, the main lever is the renewal rather than the true up." },
      { q: "What weight do part time workers carry in a Workday FSE count?", a: "The weight is set in your order form, commonly between 25% and 50%. Check whether part time is defined by Time Type or by a weekly hours threshold, because that decides how each worker is counted." },
      { q: "Why can part time workers be billed as full time in Workday?", a: "If a position is cloned from a full time template, its Time Type can say Full time even when the scheduled hours and FTE percentage say part time. The bill follows the Time Type, so each of those workers counts at 100%." },
      { q: "How should contractors be set up in Workday to avoid overpaying?", a: "Contractors, locums and agency staff should be set up as Contingent Workers, which usually carry a lower weight. If they are onboarded as fixed term employees, each one counts as a full FSE." },
      { q: "Can we agree custom FSE categories with Workday?", a: "Custom categories for locums, interns, seasonal or field staff are possible, but only if they are agreed in the contract, usually at signature or renewal." },
      { q: "When is the Workday FSE count taken?", a: "On the count date set in your contract. If that date falls in a seasonal hiring peak, the count and the price follow the peak." },
      { q: "Do terminated, pre hire and test records count toward FSE?", a: "They should count as zero, but only if they are out of the active population on the count date. Unprocessed terminations, early pre hires and implementation test workers are common sources of overcounting." },
      { q: "Can workers with additional jobs be counted twice?", a: "Yes, workers with additional jobs and rehires with duplicate records can be counted more than once. Each person should count once at the right weight." },
      { q: "Can a Workday FSE count go down after a true up?", a: "Only if your contract allows true downs. Without them, every overcounted worker becomes the new floor and the annual uplift compounds on top of it until renewal, so check both the true down terms and the uplift cap." },
    ],
  },
];

export default knowledgeHubItems;
