// The five Licentic workstreams.
// Source: "Licentic - Company Profile, October 2026" (Service Catalogue section).
// Edit the text here and the Workstreams page, each service page (/workstreams/<slug>)
// and the menus update automatically. Keep slugs stable: they are the page addresses.

const workstreams = [
  {
    id: "spend-usage",
    number: "01",
    label: "Spend & Usage",
    name: "IT Spend & Usage Optimization",
    short: "Align software and cloud spend with actual usage.",
    color: "#10b981",
    summary:
      "Align software, cloud, and technology spending with actual usage and business needs.",
    focus: "Focused on measurable savings, improved utilization, and stronger commercial outcomes.",
    scope: [
      "License utilization review",
      "Adoption analysis",
      "Entitlement reconciliation",
      "Cloud cost optimization",
      "Renewal planning",
      "Vendor negotiations",
    ],
    deliverables: ["Optimization report", "Savings model", "Renewal strategy", "Negotiation recommendations", "Verified savings certificate"],
    model: "Success Based",
    modelNote: "Paid as a share of verified savings. An optional fixed fee diagnostic is credited against the success fee.",
    visual: "usage",
    // The 4 scope items shown on the Workstreams page (the service page shows the full list).
    scopeHighlights: [
      "License utilization review",
      "Entitlement reconciliation",
      "Cloud cost optimization",
      "Vendor negotiations",
    ],
    slug: "it-spend-usage-optimization",
    metaDescription:
      "Align software, cloud and technology spend with actual usage. License utilization, entitlement reconciliation, cloud cost, renewals and vendor negotiations, paid from verified savings.",
    whenToCall: [
      "A major renewal or true up is due in the next 6 to 12 months.",
      "You suspect you are paying for licenses or cloud capacity nobody uses.",
      "A vendor has announced a price increase or a change to its licensing model.",
    ],
    faqs: [
      { q: "What does an IT spend and usage review cover?", a: "We compare what you are entitled to with what is actually deployed and used, across software licenses and cloud. That covers license utilization, adoption, entitlement reconciliation and cloud cost, and it feeds directly into renewal planning and vendor negotiations." },
      { q: "How are the savings verified?", a: "Savings are measured against a baseline agreed with you at the start of the engagement. Once they are realized, they are recorded in a verified savings certificate, which is also the basis for the success fee." },
      { q: "Is there an upfront cost?", a: "Not under the success based model: Licentic is paid a share of the savings you actually realize. If you prefer to start with a fixed fee diagnostic, that fee is credited against the success fee." },
    ],
  },
  {
    id: "project-spend",
    number: "02",
    label: "Project Spend",
    name: "Project Spend Optimization",
    short: "Cut project costs before contracts are signed.",
    color: "#06b6d4",
    summary:
      "Optimize project scope, commercial proposals, and contract terms before commitments are made.",
    focus: "Focused on reducing project costs before commitments are made.",
    scope: [
      "Scope review and optimization",
      "Proposal normalization",
      "Financial analysis and TCO comparison",
      "Commercial evaluation matrix",
      "Vendor negotiation support",
      "Contract terms review and optimization",
    ],
    deliverables: ["Scope challenge report", "Commercial evaluation matrix", "Savings estimate", "Negotiation recommendations", "Contract review notes"],
    model: "Success Based",
    modelNote: "Paid as a share of verified project cost reductions. A fixed fee review is available when an independent assessment is needed first.",
    visual: "proposals",
    // The 4 scope items shown on the Workstreams page (the service page shows the full list).
    scopeHighlights: [
      "Scope review and optimization",
      "Proposal normalization",
      "Financial analysis and TCO comparison",
      "Contract terms review and optimization",
    ],
    slug: "project-spend-optimization",
    metaDescription:
      "Reduce project costs before contracts are signed. Scope review, proposal normalization, TCO comparison, vendor negotiation support and contract terms review.",
    whenToCall: [
      "You are about to issue an RFP or evaluate vendor proposals.",
      "Proposals from different vendors are hard to compare like for like.",
      "A large project contract is close to signature.",
    ],
    faqs: [
      { q: "When should we bring Licentic into a project?", a: "As early as possible: ideally before proposals are evaluated, and always before the contract is signed. Once commitments are made, most of the room to reduce cost is gone." },
      { q: "What does proposal normalization mean?", a: "Vendors price, scope and phase their proposals differently. We restate them on the same basis, including a total cost of ownership comparison, so you can see which offer is the best value like for like." },
      { q: "How is this workstream priced?", a: "It is success based: Licentic is paid a share of the verified reduction in project cost. A fixed fee review is available when you need an independent assessment first." },
    ],
  },
  {
    id: "architecture",
    number: "03",
    label: "Architecture",
    name: "Enterprise Architecture & Operational Efficiency Review",
    short: "Simplify architecture and remove redundancy.",
    color: "#3b82f6",
    summary:
      "Identify opportunities to simplify technology architecture, reduce redundancy, and improve operational efficiency.",
    focus: "Focused on simplifying technology and improving operational efficiency.",
    scope: [
      "Business layer: process automation and simplification",
      "Application layer: rationalization and functional overlap",
      "Integration layer: API and middleware simplification",
      "Data layer: duplication and reporting efficiency",
      "Security layer: security tool overlap review",
    ],
    deliverables: ["Architecture assessment report", "Opportunity register", "Business case estimates", "Prioritized roadmap"],
    model: "Fixed Fee",
    modelNote: "Primarily fixed fee, with an optional success fee where recommendations lead to measurable direct savings.",
    visual: "layers",
    // The 4 scope items shown on the Workstreams page (the service page shows the full list).
    scopeHighlights: [
      "Application layer: rationalization and functional overlap",
      "Integration layer: API and middleware simplification",
      "Data layer: duplication and reporting efficiency",
      "Security layer: security tool overlap review",
    ],
    slug: "enterprise-architecture-review",
    metaDescription:
      "Simplify technology architecture, remove redundancy and improve operational efficiency across the business, application, integration, data and security layers.",
    whenToCall: [
      "Several applications or tools do the same job.",
      "Integrations and middleware have become complex and costly to run.",
      "Security tools overlap after years of separate purchases.",
    ],
    faqs: [
      { q: "Which parts of our technology does the review cover?", a: "Five layers: business processes and automation, applications and functional overlap, integration and middleware, data duplication and reporting, and overlap between security tools." },
      { q: "What do we receive at the end?", a: "An architecture assessment report, an opportunity register, business case estimates for each opportunity, and a prioritized roadmap so you know what to act on first." },
      { q: "How is this workstream priced?", a: "Primarily as a fixed fee. An optional success fee can apply where recommendations lead to measurable direct savings." },
    ],
  },
  {
    id: "readiness",
    number: "04",
    label: "Readiness",
    name: "Regulatory & Transformation Readiness Assessment",
    short: "Know the cost and risk of change before it lands.",
    color: "#8b5cf6",
    summary:
      "Assess the impact of regulatory mandates and major transformation initiatives on technology, operations, and cost.",
    focus: "Focused on reducing implementation risk and avoiding unnecessary cost.",
    scope: [
      "Current state assessment",
      "Gap analysis",
      "Architecture implications",
      "Cost implications",
      "Readiness recommendations",
    ],
    deliverables: ["Readiness assessment report", "Gap analysis", "Cost implications summary", "Action roadmap"],
    model: "Fixed Fee",
    modelNote: "Fixed fee based on scope, number of entities, data availability, and model complexity.",
    visual: "readiness",
    // The 4 scope items shown on the Workstreams page (the service page shows the full list).
    scopeHighlights: [
      "Current state assessment",
      "Gap analysis",
      "Cost implications",
      "Readiness recommendations",
    ],
    slug: "regulatory-transformation-readiness",
    metaDescription:
      "Assess the impact of regulatory mandates and major transformation programs on your technology, operations and cost before you commit budget.",
    whenToCall: [
      "A new regulation or mandate affects your systems or data.",
      "A major transformation program is being planned.",
      "You need a clear view of cost and risk before committing budget.",
    ],
    faqs: [
      { q: "What kind of initiatives does this assessment cover?", a: "Regulatory mandates and major transformation programs, wherever they affect your technology, operations and cost." },
      { q: "What does the assessment produce?", a: "A readiness assessment report, a gap analysis against your current state, a summary of the cost implications, and an action roadmap." },
      { q: "How is this workstream priced?", a: "As a fixed fee, based on scope, the number of entities, data availability and model complexity." },
    ],
  },
  {
    id: "financial-planning",
    number: "05",
    label: "Financial Planning",
    name: "IT Financial Planning & Cost Allocation Advisory",
    short: "Budgeting, forecasting, and chargeback that hold up.",
    color: "#f59e0b",
    summary:
      "Design budgeting, forecasting, and cost allocation models to improve financial planning, transparency, and accountability.",
    focus: "Enabling disciplined budgeting, transparent cost allocation, and stronger financial accountability.",
    scope: [
      "Annual budget model design and multi year forecasting",
      "Run vs. change analysis, CAPEX and OPEX classification",
      "IT service catalogue and cost pool mapping",
      "Allocation drivers and rate card development",
      "Governance framework",
    ],
    deliverables: ["Budget model", "Forecast templates", "Cost allocation model", "Allocation rules and rate cards", "Governance framework"],
    model: "Fixed Fee",
    modelNote: "Fixed fee based on scope, number of entities, data availability, and model complexity.",
    visual: "allocation",
    // The 4 scope items shown on the Workstreams page (the service page shows the full list).
    scopeHighlights: [
      "Annual budget model design and multi year forecasting",
      "IT service catalogue and cost pool mapping",
      "Allocation drivers and rate card development",
      "Governance framework",
    ],
    slug: "it-financial-planning-cost-allocation",
    metaDescription:
      "Design IT budgeting, forecasting and cost allocation models: run vs. change, CAPEX and OPEX, service catalogue, cost pools, rate cards and governance.",
    whenToCall: [
      "IT budgets are hard to forecast or defend.",
      "Business units do not know what their technology really costs.",
      "You want to introduce chargeback for IT services.",
    ],
    faqs: [
      { q: "What is IT cost allocation?", a: "It is how the cost of IT services is distributed to the business units that use them, using clear allocation drivers and rate cards. It makes technology cost visible and builds accountability for consumption." },
      { q: "What does Licentic deliver?", a: "A budget model, forecast templates, a cost allocation model with its rules and rate cards, and a governance framework to keep it running." },
      { q: "How is this workstream priced?", a: "As a fixed fee, based on scope, the number of entities, data availability and model complexity." },
    ],
  },
];

export default workstreams;
