import type { Regulation } from "./types";

export const regulations: Regulation[] = [
  {
    id: "epa-vehicle-emissions-2026",
    rin: "2060-AV12",
    docketId: "EPA-HQ-OAR-2026-0142",
    title: "Light-Duty Vehicle Emissions Standards Update",
    summary:
      "Tightens tailpipe emissions limits for new light-duty passenger vehicles starting with model year 2029.",
    status: { kind: "deadline", label: "Comment period closes in 7 days" },
    stageIndex: 1,
    agencyId: "epa",
    publishedDate: "2026-06-20",
    commentDeadline: "2026-08-20",
    effectiveDate: null,
    lastVerified: "2026-08-13T08:00:00Z",
    issueAreaIds: ["energy-environment"],
    plainEnglish: {
      whatItDoes: [
        "Lowers the fleet-average tailpipe emissions limit for new light-duty vehicles by 15% starting model year 2029.",
        "Phases in the new limit over three model years.",
      ],
      whyItMatters: [
        "Transportation is one of the largest sources of greenhouse gas emissions in the United States.",
      ],
      whoIsAffected: [
        "Automakers selling light-duty vehicles in the U.S.",
        "New vehicle buyers, through potential cost and model availability changes.",
      ],
      whatHappensNext:
        "EPA is accepting public comments through August 20, 2026, before finalizing the rule.",
    },
    importantDates: [
      { label: "Proposed rule published", date: "2026-06-20" },
      { label: "Comment period closes", date: "2026-08-20" },
    ],
    relatedItems: [{ kind: "bill", id: "hr-4231" }],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the notice of proposed rulemaking published in the Federal Register. Not legal advice.",
  },
  {
    id: "fcc-broadband-labels",
    rin: "3060-AL44",
    docketId: "FCC-2025-0088",
    title: "Broadband Consumer Label Update",
    summary:
      "Updates the required point-of-sale label format internet providers use to disclose pricing and speeds.",
    status: { kind: "active", label: "Final rule issued" },
    stageIndex: 2,
    agencyId: "fcc",
    publishedDate: "2026-05-11",
    commentDeadline: "2026-04-01",
    effectiveDate: "2026-10-01",
    lastVerified: "2026-08-05T09:00:00Z",
    issueAreaIds: ["technology-privacy"],
    plainEnglish: {
      whatItDoes: [
        "Requires internet providers to display a standardized label showing price, speed, and data caps at point of sale.",
        "Adds a required disclosure for any promotional pricing expiration.",
      ],
      whyItMatters: [
        "FCC research found inconsistent disclosure formats made it difficult for consumers to compare plans.",
      ],
      whoIsAffected: [
        "Internet service providers.",
        "Consumers comparing broadband plans.",
      ],
      whatHappensNext:
        "The final rule takes effect October 1, 2026. Providers must update point-of-sale materials by that date.",
    },
    importantDates: [
      { label: "Comment period closed", date: "2026-04-01" },
      { label: "Final rule published", date: "2026-05-11" },
      { label: "Effective date", date: "2026-10-01" },
    ],
    relatedItems: [{ kind: "bill", id: "hr-4231" }],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the final rule published in the Federal Register. Not legal advice.",
  },
  {
    id: "hhs-drug-price-disclosure",
    rin: "0938-AV21",
    docketId: "CMS-2026-0067",
    title: "Prescription Drug List Price Disclosure Rule",
    summary:
      "Would require manufacturers to file advance disclosures for list price increases above 10% annually.",
    status: { kind: "new", label: "Newly proposed" },
    stageIndex: 0,
    agencyId: "hhs",
    publishedDate: "2026-08-07",
    commentDeadline: "2026-10-06",
    effectiveDate: null,
    lastVerified: "2026-08-12T09:00:00Z",
    issueAreaIds: ["healthcare"],
    plainEnglish: {
      whatItDoes: [
        "Would require drug manufacturers to submit a disclosure to HHS before list price increases above 10% take effect.",
      ],
      whyItMatters: [
        "Mirrors a pending legislative proposal (S. 2210) and would apply regardless of that bill's outcome if finalized.",
      ],
      whoIsAffected: [
        "Pharmaceutical manufacturers.",
        "Patients and insurers tracking list price changes.",
      ],
      whatHappensNext:
        "HHS is accepting public comments through October 6, 2026.",
    },
    importantDates: [
      { label: "Proposed rule published", date: "2026-08-07" },
      { label: "Comment period closes", date: "2026-10-06" },
    ],
    relatedItems: [{ kind: "bill", id: "s-2210" }],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the notice of proposed rulemaking published in the Federal Register. Not legal advice.",
  },
  {
    id: "dot-drone-delivery-safety",
    rin: "2120-AL30",
    docketId: "FAA-2026-0219",
    title: "Small Unmanned Aircraft Delivery Safety Rule",
    summary:
      "Sets operating altitude and population-density restrictions for commercial drone delivery flights.",
    status: { kind: "deadline", label: "Comment period closes in 3 days" },
    stageIndex: 1,
    agencyId: "dot",
    publishedDate: "2026-06-15",
    commentDeadline: "2026-08-16",
    effectiveDate: null,
    lastVerified: "2026-08-13T08:10:00Z",
    issueAreaIds: ["transportation-infrastructure", "technology-privacy"],
    plainEnglish: {
      whatItDoes: [
        "Sets a maximum operating altitude of 400 feet for commercial drone delivery flights over populated areas.",
        "Requires operators to file flight-density reports in urban delivery zones.",
      ],
      whyItMatters: [
        "Commercial drone delivery volume has grown quickly; the FAA says the rule addresses airspace safety gaps.",
      ],
      whoIsAffected: [
        "Commercial drone delivery operators.",
        "Residents in areas with drone delivery service.",
      ],
      whatHappensNext:
        "The FAA is accepting public comments through August 16, 2026, before finalizing the rule.",
    },
    importantDates: [
      { label: "Proposed rule published", date: "2026-06-15" },
      { label: "Comment period closes", date: "2026-08-16" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the notice of proposed rulemaking published in the Federal Register. Not legal advice.",
  },
  {
    id: "doe-ev-charging-grants",
    rin: "1901-AB55",
    docketId: "DOE-2025-0134",
    title: "EV Charging Infrastructure Grant Program Rule",
    summary:
      "Establishes eligibility and reporting requirements for the federal EV charging station grant program.",
    status: { kind: "active", label: "In effect" },
    stageIndex: 3,
    agencyId: "doe",
    publishedDate: "2025-12-01",
    commentDeadline: "2025-10-15",
    effectiveDate: "2026-02-01",
    lastVerified: "2026-08-02T09:00:00Z",
    issueAreaIds: ["energy-environment", "transportation-infrastructure"],
    plainEnglish: {
      whatItDoes: [
        "Sets minimum uptime and reporting requirements for charging stations funded through the federal grant program.",
      ],
      whyItMatters: [
        "The rule affects how billions in previously authorized federal charging infrastructure funds are distributed.",
      ],
      whoIsAffected: [
        "State transportation agencies and charging network operators receiving federal grants.",
      ],
      whatHappensNext:
        "The rule is in effect. DOE is now reviewing the first round of state compliance reports.",
    },
    importantDates: [
      { label: "Final rule published", date: "2025-12-01" },
      { label: "Effective date", date: "2026-02-01" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the final rule published in the Federal Register. Not legal advice.",
  },
  {
    id: "dhs-air-cargo-screening",
    rin: "1652-AB19",
    docketId: "TSA-2025-0301",
    title: "Air Cargo Advanced Screening Requirements",
    summary:
      "Expands advance electronic data screening requirements for inbound international air cargo shipments.",
    status: { kind: "active", label: "Final rule issued" },
    stageIndex: 2,
    agencyId: "dhs",
    publishedDate: "2026-03-18",
    commentDeadline: "2025-12-20",
    effectiveDate: "2026-09-15",
    lastVerified: "2026-08-06T09:00:00Z",
    issueAreaIds: ["public-safety-cyber", "trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Requires additional shipment-level data to be filed electronically before inbound air cargo departs its origin.",
      ],
      whyItMatters: [
        "TSA says expanded advance data improves the agency's ability to screen high-risk shipments before they reach U.S. airspace.",
      ],
      whoIsAffected: [
        "Air cargo carriers and freight forwarders.",
        "Importers relying on international air freight.",
      ],
      whatHappensNext:
        "The rule takes effect September 15, 2026. Carriers must update filing systems by that date.",
    },
    importantDates: [
      { label: "Comment period closed", date: "2025-12-20" },
      { label: "Final rule published", date: "2026-03-18" },
      { label: "Effective date", date: "2026-09-15" },
    ],
    relatedItems: [{ kind: "bill", id: "s-981" }],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the final rule published in the Federal Register. Not legal advice.",
  },
  {
    id: "usda-school-meal-nutrition",
    rin: "0584-AE78",
    docketId: "FNS-2026-0022",
    title: "School Meal Nutrition Standards Update",
    summary:
      "Updates sodium and added-sugar limits for federally subsidized school breakfast and lunch programs.",
    status: { kind: "deadline", label: "Comment period closes tomorrow" },
    stageIndex: 1,
    agencyId: "usda",
    publishedDate: "2026-06-12",
    commentDeadline: "2026-08-14",
    effectiveDate: null,
    lastVerified: "2026-08-13T07:00:00Z",
    issueAreaIds: ["education", "healthcare"],
    plainEnglish: {
      whatItDoes: [
        "Lowers the maximum sodium content allowed in federally subsidized school meals, phased in over four years.",
        "Sets a new limit on added sugar in flavored milk offered through school meal programs.",
      ],
      whyItMatters: [
        "USDA cites rising rates of diet-related health conditions among school-age children as motivation for the update.",
      ],
      whoIsAffected: [
        "School districts participating in federal meal programs.",
        "Food service vendors supplying school cafeterias.",
      ],
      whatHappensNext:
        "The comment period closes August 14, 2026. USDA will review comments before publishing a final rule.",
    },
    importantDates: [
      { label: "Proposed rule published", date: "2026-06-12" },
      { label: "Comment period closes", date: "2026-08-14" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the notice of proposed rulemaking published in the Federal Register. Not legal advice.",
  },
  {
    id: "treasury-beneficial-ownership",
    rin: "1506-AB56",
    docketId: "FINCEN-2026-0011",
    title: "Beneficial Ownership Reporting Clarification Rule",
    summary:
      "Clarifies which small entities qualify for exemptions from beneficial ownership information reporting.",
    status: { kind: "new", label: "Newly proposed" },
    stageIndex: 0,
    agencyId: "treasury",
    publishedDate: "2026-08-04",
    commentDeadline: "2026-10-03",
    effectiveDate: null,
    lastVerified: "2026-08-11T09:00:00Z",
    issueAreaIds: ["trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Would clarify exemption criteria for small entities under existing beneficial ownership reporting requirements.",
      ],
      whyItMatters: [
        "Small business groups have said the current exemption criteria are unclear, leading to inconsistent compliance.",
      ],
      whoIsAffected: [
        "Small businesses and their legal or accounting advisors.",
      ],
      whatHappensNext:
        "FinCEN is accepting public comments through October 3, 2026.",
    },
    importantDates: [
      { label: "Proposed rule published", date: "2026-08-04" },
      { label: "Comment period closes", date: "2026-10-03" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the notice of proposed rulemaking published in the Federal Register. Not legal advice.",
  },
  {
    id: "dol-overtime-threshold",
    rin: "1235-AA39",
    docketId: "WHD-2025-0044",
    title: "Overtime Pay Threshold Adjustment Rule",
    summary:
      "Raises the salary threshold under which most salaried employees automatically qualify for overtime pay.",
    status: { kind: "active", label: "Final rule issued" },
    stageIndex: 2,
    agencyId: "dol",
    publishedDate: "2026-04-09",
    commentDeadline: "2026-01-30",
    effectiveDate: "2027-01-01",
    lastVerified: "2026-08-03T09:00:00Z",
    issueAreaIds: ["labor-employment"],
    plainEnglish: {
      whatItDoes: [
        "Raises the salary threshold for automatic overtime eligibility to $58,500 per year, effective January 1, 2027.",
        "Establishes automatic threshold updates every three years tied to wage growth data.",
      ],
      whyItMatters: [
        "DOL estimates the change extends automatic overtime eligibility to roughly 3.6 million additional workers.",
      ],
      whoIsAffected: [
        "Salaried employees near the current overtime threshold.",
        "Employers who must reclassify affected positions.",
      ],
      whatHappensNext:
        "The rule takes effect January 1, 2027. Employers have until then to review affected job classifications.",
    },
    importantDates: [
      { label: "Comment period closed", date: "2026-01-30" },
      { label: "Final rule published", date: "2026-04-09" },
      { label: "Effective date", date: "2027-01-01" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the final rule published in the Federal Register. Not legal advice.",
  },
  {
    id: "ftc-subscription-cancellation",
    rin: "3084-AB57",
    docketId: "FTC-2025-0091",
    title: "Click-to-Cancel Subscription Rule",
    summary:
      "Requires businesses to make canceling a subscription as easy as signing up for one.",
    status: { kind: "active", label: "In effect" },
    stageIndex: 3,
    agencyId: "ftc",
    publishedDate: "2025-11-20",
    commentDeadline: "2025-09-01",
    effectiveDate: "2026-05-01",
    lastVerified: "2026-08-04T09:00:00Z",
    issueAreaIds: ["technology-privacy", "trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Requires businesses offering online subscription sign-up to also provide an equally simple online cancellation method.",
        "Bans multi-step retention flows that make cancellation meaningfully harder than sign-up.",
      ],
      whyItMatters: [
        "FTC cited a high volume of consumer complaints about difficult subscription cancellation processes.",
      ],
      whoIsAffected: [
        "Businesses offering subscription services online.",
        "Consumers managing recurring subscriptions.",
      ],
      whatHappensNext:
        "The rule is in effect. FTC enforcement staff are reviewing complaints against noncompliant businesses.",
    },
    importantDates: [
      { label: "Final rule published", date: "2025-11-20" },
      { label: "Effective date", date: "2026-05-01" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the final rule published in the Federal Register. Not legal advice.",
  },
  {
    id: "nist-ai-risk-framework",
    rin: "0693-AB47",
    docketId: "NIST-2026-0015",
    title: "AI Risk Management Framework Update",
    summary:
      "Would update federal guidance on evaluating and documenting risk in high-impact AI systems.",
    status: { kind: "new", label: "Newly proposed" },
    stageIndex: 0,
    agencyId: "nist",
    publishedDate: "2026-08-11",
    commentDeadline: null,
    effectiveDate: null,
    lastVerified: "2026-08-13T06:30:00Z",
    issueAreaIds: ["technology-privacy"],
    plainEnglish: {
      whatItDoes: [
        "Would update NIST's voluntary AI risk management guidance with new documentation standards for high-impact systems.",
      ],
      whyItMatters: [
        "The framework is widely referenced by federal agencies and private companies when building AI governance programs.",
      ],
      whoIsAffected: [
        "Federal agencies deploying AI systems.",
        "Companies that voluntarily align with NIST AI guidance.",
      ],
      whatHappensNext:
        "NIST has published the proposal and will open a formal comment period in the coming weeks.",
    },
    importantDates: [{ label: "Proposal published", date: "2026-08-11" }],
    relatedItems: [{ kind: "executive-order", id: "eo-14330" }],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the draft framework published by NIST. Not legal advice.",
  },
  {
    id: "epa-pfas-water-standard",
    rin: "2040-AG12",
    docketId: "EPA-HQ-OW-2026-0098",
    title: "PFAS Drinking Water Standard Rule",
    summary:
      "Would set enforceable limits on additional PFAS compounds in public drinking water systems.",
    status: { kind: "open", label: "Comment period open" },
    stageIndex: 1,
    agencyId: "epa",
    publishedDate: "2026-07-01",
    commentDeadline: "2026-09-30",
    effectiveDate: null,
    lastVerified: "2026-08-10T09:00:00Z",
    issueAreaIds: ["energy-environment", "healthcare"],
    plainEnglish: {
      whatItDoes: [
        "Would set enforceable maximum contaminant levels for four additional PFAS compounds in public water systems.",
        "Requires public water systems to begin monitoring for the compounds within two years of a final rule.",
      ],
      whyItMatters: [
        "PFAS compounds have been linked to health risks even at low concentrations, according to EPA research.",
      ],
      whoIsAffected: [
        "Public water systems and the ratepayers who fund treatment upgrades.",
        "Communities near industrial sites with known PFAS contamination.",
      ],
      whatHappensNext:
        "EPA is accepting public comments through September 30, 2026, before finalizing the rule.",
    },
    importantDates: [
      { label: "Proposed rule published", date: "2026-07-01" },
      { label: "Comment period closes", date: "2026-09-30" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Regulations.gov", url: "https://www.regulations.gov" },
    commentUrl: "https://www.regulations.gov",
    sourceMethodology:
      "Summary generated from the notice of proposed rulemaking published in the Federal Register. Not legal advice.",
  },
];

export function getRegulation(id: string): Regulation | undefined {
  return regulations.find((r) => r.id === id);
}
