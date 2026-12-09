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
    title: "Workday FSE: Get the New Deal Right",
    // Full title on the page itself and in search results
    seoTitle: "Workday FSE Explained: Avoid Overpaying on a New Contract",
    tag: "Case study",
    summary:
      "Workday bills on Full Service Equivalents (FSE), not headcount. Part time, contingent and inactive records counted at the wrong weight can add millions over a contract term. See how it happens, then test the gap on your own numbers.",
    metaDescription:
      "Workday bills on Full Service Equivalents (FSE), not headcount. Learn how wrong worker weights inflate a new Workday contract, and estimate your own gap with a free calculator.",
    updated: "9 Dec 2026",
    // Shown under the case study and marked up for search engines and AI assistants
    faqTitle: "Workday FSE: Common Questions",
    faqs: [
      { q: "What is a Workday Full Service Equivalent (FSE)?", a: "FSE is the weighted worker count Workday uses to price HCM subscriptions. A full time employee counts as one FSE, while part time and contingent workers count at the lower weights set in your order form, and inactive records should count as zero." },
     { q: "Is a new Workday deal priced on FSE or on headcount?", a: "Check the metric in the proposal and order form. If it is FSE, the weights for each worker category decide what you commit to for the whole term. If it is plain headcount, negotiate FSE weights before you sign." },
      { q: "What weight do part time workers carry in a Workday FSE count?", a: "The weight is set in your order form, commonly between 25% and 50%. Check whether part time is defined by Time Type or by a weekly hours threshold, because that decides how each worker is counted." },
     { q: "Why can part time workers be counted as full time in a Workday deal?", a: "If the deal is sized from an HR export where part time positions are recorded as full time, often because they were copied from full time templates, each of those workers is counted at 100%. After go live the bill follows the Time Type field in Workday, so it needs to be set correctly from the start." },
      { q: "How should contractors be set up in Workday to avoid overpaying?", a: "Contractors, locums and agency staff should be set up as Contingent Workers, which usually carry a lower weight. If they are onboarded as fixed term employees, each one counts as a full FSE." },
     { q: "Can we agree custom FSE categories with Workday?", a: "Custom categories for locums, interns, seasonal or field staff are possible, but only if they are written into the contract, so raise them during the negotiation, before signature." },
      { q: "When is the Workday FSE count taken?", a: "On the count date set in your contract. If that date falls in a seasonal hiring peak, the count and the price follow the peak." },
     { q: "Do leavers, pre hire and test records count toward FSE?", a: "They should count as zero. When a new deal is sized from an HR export, leavers awaiting termination, early pre hires and test entries are common sources of overcounting, so remove them before the count is agreed." },
      { q: "Can workers with additional jobs be counted twice?", a: "Yes, workers with additional jobs and rehires with duplicate records can be counted more than once. Each person should count once at the right weight." },
     { q: "Can a Workday FSE commitment go down after signing?", a: "Only if your contract allows true downs. Without them, the count you sign becomes the floor and the annual uplift compounds on top of it until renewal, so negotiate true down rights and an uplift cap before you sign." },
    ],
  },
];

export default knowledgeHubItems;
