import type { Bill } from "./types";

export const bills: Bill[] = [
  {
    id: "hr-4231",
    billNumber: "H.R. 4231",
    congress: 119,
    title: "Rural Broadband Access Act",
    summary:
      "Directs federal grant funding toward expanding high-speed internet in underserved rural counties.",
    status: { kind: "active", label: "Under committee review" },
    stageIndex: 1,
    introducedDate: "2026-05-04",
    lastActionDate: "2026-07-28",
    lastVerified: "2026-08-12T09:00:00Z",
    sponsorId: "sponsor-castillo",
    cosponsorCount: 34,
    committeeIds: ["house-energy-commerce"],
    issueAreaIds: ["technology-privacy", "transportation-infrastructure"],
    plainEnglish: {
      whatItDoes: [
        "Creates a $2.4 billion grant fund for internet service providers building broadband in rural counties.",
        "Requires funded projects to offer at least 100 Mbps download speeds.",
      ],
      whyItMatters: [
        "About 14 million rural households currently lack access to broadband meeting federal speed standards.",
      ],
      whoIsAffected: [
        "Rural households and small businesses in underserved counties.",
        "Regional internet service providers applying for grants.",
      ],
      whatHappensNext:
        "The House Energy and Commerce Committee is reviewing the bill and may schedule a markup session.",
    },
    importantDates: [
      { label: "Introduced", date: "2026-05-04" },
      { label: "Referred to committee", date: "2026-05-06" },
    ],
    relatedItems: [
      { kind: "regulation", id: "fcc-broadband-labels" },
      { kind: "executive-order", id: "eo-14301" },
    ],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the House Clerk. Not legal advice.",
  },
  {
    id: "s-2210",
    billNumber: "S. 2210",
    congress: 119,
    title: "Prescription Drug Price Transparency Act",
    summary:
      "Requires drug manufacturers to publicly disclose list price increases above 10% within 30 days.",
    status: { kind: "deadline", label: "Floor vote expected in 3 days" },
    stageIndex: 2,
    introducedDate: "2026-02-11",
    lastActionDate: "2026-08-09",
    lastVerified: "2026-08-13T08:00:00Z",
    sponsorId: "sponsor-nakamura",
    cosponsorCount: 19,
    committeeIds: ["senate-finance"],
    issueAreaIds: ["healthcare"],
    plainEnglish: {
      whatItDoes: [
        "Requires manufacturers to file a public disclosure with HHS before raising a drug's list price more than 10% in a year.",
        "Directs HHS to publish a searchable database of price-increase disclosures.",
      ],
      whyItMatters: [
        "Supporters say the bill gives patients and insurers advance notice of price changes that affect out-of-pocket costs.",
      ],
      whoIsAffected: [
        "Pharmaceutical manufacturers selling in the U.S. market.",
        "Patients, insurers, and pharmacy benefit managers.",
      ],
      whatHappensNext:
        "The full Senate is scheduled to vote after clearing the Finance Committee. A floor vote is expected within the week.",
    },
    importantDates: [
      { label: "Introduced", date: "2026-02-11" },
      { label: "Passed committee", date: "2026-06-30" },
      { label: "Floor vote expected", date: "2026-08-16" },
    ],
    relatedItems: [{ kind: "regulation", id: "hhs-drug-price-disclosure" }],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the Senate. Not legal advice.",
  },
  {
    id: "hr-1187",
    billNumber: "H.R. 1187",
    congress: 119,
    title: "Wildfire Resilience and Forest Health Act",
    summary:
      "Funds forest thinning and controlled-burn programs in high-risk wildfire zones on federal land.",
    status: { kind: "active", label: "Passed House, in Senate" },
    stageIndex: 3,
    introducedDate: "2026-01-22",
    lastActionDate: "2026-07-15",
    lastVerified: "2026-08-11T09:00:00Z",
    sponsorId: "sponsor-hollis",
    cosponsorCount: 41,
    committeeIds: ["house-agriculture"],
    issueAreaIds: ["energy-environment"],
    plainEnglish: {
      whatItDoes: [
        "Authorizes $850 million over five years for forest thinning, controlled burns, and fuel-break maintenance.",
        "Directs USDA to prioritize funding for communities adjacent to federal forest land with elevated wildfire risk.",
      ],
      whyItMatters: [
        "Backers argue proactive forest management reduces the severity of future wildfire seasons.",
      ],
      whoIsAffected: [
        "Communities bordering federal forest land.",
        "USDA Forest Service contractors and land managers.",
      ],
      whatHappensNext:
        "The bill passed the House and now awaits action in the Senate, where it has been referred to committee.",
    },
    importantDates: [
      { label: "Introduced", date: "2026-01-22" },
      { label: "Passed House", date: "2026-07-15" },
    ],
    relatedItems: [{ kind: "bill", id: "s-1765" }],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the House Clerk. Not legal advice.",
  },
  {
    id: "s-981",
    billNumber: "S. 981",
    congress: 119,
    title: "Port Cybersecurity Modernization Act",
    summary:
      "Requires major U.S. ports to adopt minimum cybersecurity standards for terminal operating systems.",
    status: { kind: "active", label: "Became law" },
    stageIndex: 5,
    introducedDate: "2025-09-18",
    lastActionDate: "2026-04-02",
    lastVerified: "2026-08-01T09:00:00Z",
    sponsorId: "sponsor-obuya",
    cosponsorCount: 22,
    committeeIds: ["senate-commerce"],
    issueAreaIds: ["public-safety-cyber", "trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Requires the 25 largest U.S. ports by cargo volume to meet CISA-defined cybersecurity baseline standards by 2028.",
        "Establishes a grant program to help ports upgrade legacy operating systems.",
      ],
      whyItMatters: [
        "Ports handle roughly $2 trillion in annual trade; a successful cyberattack could disrupt shipping nationwide.",
      ],
      whoIsAffected: [
        "Port authorities and terminal operators.",
        "Shipping companies and importers/exporters relying on port systems.",
      ],
      whatHappensNext:
        "The bill was signed into law. CISA is now developing the implementing compliance standards.",
    },
    importantDates: [
      { label: "Introduced", date: "2025-09-18" },
      { label: "Signed into law", date: "2026-04-02" },
    ],
    relatedItems: [{ kind: "regulation", id: "dhs-air-cargo-screening" }],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the enrolled bill text. Not legal advice.",
  },
  {
    id: "hr-3305",
    billNumber: "H.R. 3305",
    congress: 119,
    title: "Student Loan Servicing Accountability Act",
    summary:
      "Sets new response-time and error-correction requirements for federal student loan servicers.",
    status: { kind: "new", label: "Newly introduced" },
    stageIndex: 0,
    introducedDate: "2026-08-10",
    lastActionDate: "2026-08-10",
    lastVerified: "2026-08-13T07:30:00Z",
    sponsorId: "sponsor-delgado",
    cosponsorCount: 6,
    committeeIds: ["house-financial-services"],
    issueAreaIds: ["education"],
    plainEnglish: {
      whatItDoes: [
        "Requires loan servicers to respond to borrower disputes within 15 business days.",
        "Creates a penalty structure for servicers with repeated billing errors.",
      ],
      whyItMatters: [
        "Aims to address a rise in borrower complaints about billing errors and delayed responses.",
      ],
      whoIsAffected: [
        "Federal student loan borrowers.",
        "Companies that service federal student loans.",
      ],
      whatHappensNext:
        "The bill has been referred to the House Financial Services Committee, where no hearing has been scheduled yet.",
    },
    importantDates: [{ label: "Introduced", date: "2026-08-10" }],
    relatedItems: [],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the House Clerk. Not legal advice.",
  },
  {
    id: "s-1440",
    billNumber: "S. 1440",
    congress: 119,
    title: "Veterans Telehealth Expansion Act",
    summary:
      "Permanently extends VA telehealth coverage flexibilities for rural veterans beyond the current pilot program.",
    status: { kind: "active", label: "Sent to President" },
    stageIndex: 4,
    introducedDate: "2025-11-06",
    lastActionDate: "2026-07-30",
    lastVerified: "2026-08-10T09:00:00Z",
    sponsorId: "sponsor-whitfield",
    cosponsorCount: 28,
    committeeIds: ["senate-help"],
    issueAreaIds: ["healthcare"],
    plainEnglish: {
      whatItDoes: [
        "Makes permanent a pilot program allowing VA telehealth visits across state lines without added licensing burden.",
        "Expands the program to include mental health and physical therapy telehealth visits.",
      ],
      whyItMatters: [
        "Rural veterans often travel long distances for in-person VA appointments; telehealth reduces that burden.",
      ],
      whoIsAffected: [
        "Veterans enrolled in VA healthcare, particularly in rural areas.",
        "VA telehealth providers.",
      ],
      whatHappensNext:
        "The bill passed both chambers and has been sent to the President for signature.",
    },
    importantDates: [
      { label: "Introduced", date: "2025-11-06" },
      { label: "Passed Senate", date: "2026-06-18" },
      { label: "Passed House", date: "2026-07-30" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the engrossed bill text. Not legal advice.",
  },
  {
    id: "hr-2762",
    billNumber: "H.R. 2762",
    congress: 119,
    title: "Small Business Cyber Defense Grant Act",
    summary:
      "Establishes a matching-grant program to help small businesses adopt basic cybersecurity protections.",
    status: { kind: "deadline", label: "Committee markup in 5 days" },
    stageIndex: 1,
    introducedDate: "2026-04-14",
    lastActionDate: "2026-08-05",
    lastVerified: "2026-08-13T08:15:00Z",
    sponsorId: "sponsor-abara",
    cosponsorCount: 17,
    committeeIds: ["house-financial-services", "house-homeland"],
    issueAreaIds: ["public-safety-cyber", "trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Creates a 50% matching-grant program, up to $25,000, for small businesses to purchase cybersecurity tools and training.",
        "Directs the Small Business Administration to administer applications jointly with CISA.",
      ],
      whyItMatters: [
        "Small businesses are frequent targets of ransomware but often lack budget for dedicated security staff.",
      ],
      whoIsAffected: [
        "Small businesses with fewer than 100 employees.",
        "Cybersecurity vendors serving small-business clients.",
      ],
      whatHappensNext:
        "The House Financial Services Committee has scheduled a markup session for the week of August 18.",
    },
    importantDates: [
      { label: "Introduced", date: "2026-04-14" },
      { label: "Committee markup scheduled", date: "2026-08-18" },
    ],
    relatedItems: [{ kind: "executive-order", id: "eo-14288" }],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the House Clerk. Not legal advice.",
  },
  {
    id: "s-3312",
    billNumber: "S. 3312",
    congress: 119,
    title: "Immigration Court Backlog Reduction Act",
    summary:
      "Funds 100 additional immigration judge positions to reduce the multi-year case backlog.",
    status: { kind: "active", label: "In committee" },
    stageIndex: 1,
    introducedDate: "2026-03-19",
    lastActionDate: "2026-06-22",
    lastVerified: "2026-08-09T09:00:00Z",
    sponsorId: "sponsor-obuya",
    cosponsorCount: 11,
    committeeIds: ["senate-judiciary"],
    issueAreaIds: ["immigration"],
    plainEnglish: {
      whatItDoes: [
        "Funds 100 new immigration judge positions and associated support staff over three years.",
        "Directs the Executive Office for Immigration Review to report annually on backlog reduction progress.",
      ],
      whyItMatters: [
        "The immigration court backlog exceeds 2 million pending cases, with average wait times of several years.",
      ],
      whoIsAffected: [
        "Individuals with pending immigration court cases.",
        "Immigration judges and court staff.",
      ],
      whatHappensNext:
        "The bill remains in the Senate Judiciary Committee awaiting a hearing date.",
    },
    importantDates: [{ label: "Introduced", date: "2026-03-19" }],
    relatedItems: [],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the Senate. Not legal advice.",
  },
  {
    id: "hr-905",
    billNumber: "H.R. 905",
    congress: 119,
    title: "Affordable Housing Zoning Reform Incentive Act",
    summary:
      "Offers federal infrastructure grant priority to localities that reduce single-family-only zoning restrictions.",
    status: { kind: "active", label: "Became law" },
    stageIndex: 5,
    introducedDate: "2025-06-02",
    lastActionDate: "2026-02-18",
    lastVerified: "2026-08-01T09:00:00Z",
    sponsorId: "sponsor-fenwick",
    cosponsorCount: 53,
    committeeIds: ["house-financial-services"],
    issueAreaIds: ["housing"],
    plainEnglish: {
      whatItDoes: [
        "Gives localities that reduce single-family-only zoning priority scoring on federal infrastructure grant applications.",
        "Directs HUD to publish an annual scorecard of zoning reform progress by locality.",
      ],
      whyItMatters: [
        "Supporters argue zoning restrictions are a major driver of housing shortages in high-demand metro areas.",
      ],
      whoIsAffected: [
        "Local governments applying for federal infrastructure grants.",
        "Renters and homebuyers in metro areas with zoning restrictions.",
      ],
      whatHappensNext:
        "The law is in effect. HUD is finalizing the scorecard methodology for the first annual report.",
    },
    importantDates: [
      { label: "Introduced", date: "2025-06-02" },
      { label: "Signed into law", date: "2026-02-18" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the enrolled bill text. Not legal advice.",
  },
  {
    id: "s-2599",
    billNumber: "S. 2599",
    congress: 119,
    title: "Federal Workforce Childcare Access Act",
    summary:
      "Directs federal agencies to expand on-site and subsidized childcare options for federal employees.",
    status: { kind: "active", label: "Passed Senate, in House" },
    stageIndex: 3,
    introducedDate: "2026-02-25",
    lastActionDate: "2026-07-09",
    lastVerified: "2026-08-08T09:00:00Z",
    sponsorId: "sponsor-park",
    cosponsorCount: 15,
    committeeIds: ["senate-help"],
    issueAreaIds: ["labor-employment"],
    plainEnglish: {
      whatItDoes: [
        "Requires large federal agencies to study on-site childcare feasibility at major facilities.",
        "Expands subsidy eligibility for federal employees using off-site licensed childcare.",
      ],
      whyItMatters: [
        "Backers say childcare access affects federal workforce retention, particularly for early-career employees.",
      ],
      whoIsAffected: [
        "Federal employees with dependent children.",
        "Federal agency human resources offices.",
      ],
      whatHappensNext:
        "The bill passed the Senate and has been referred to a House committee for review.",
    },
    importantDates: [
      { label: "Introduced", date: "2026-02-25" },
      { label: "Passed Senate", date: "2026-07-09" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the engrossed bill text. Not legal advice.",
  },
  {
    id: "hr-3820",
    billNumber: "H.R. 3820",
    congress: 119,
    title: "Highway Bridge Safety Inspection Act",
    summary:
      "Increases the minimum inspection frequency for federally funded bridges rated in poor condition.",
    status: { kind: "deadline", label: "Committee vote in 2 days" },
    stageIndex: 1,
    introducedDate: "2026-04-30",
    lastActionDate: "2026-08-06",
    lastVerified: "2026-08-13T07:45:00Z",
    sponsorId: "sponsor-harmon",
    cosponsorCount: 9,
    committeeIds: ["house-transportation"],
    issueAreaIds: ["transportation-infrastructure"],
    plainEnglish: {
      whatItDoes: [
        "Requires bridges rated in poor condition to be inspected every 12 months instead of every 24 months.",
        "Directs DOT to maintain a public dashboard of bridge inspection status.",
      ],
      whyItMatters: [
        "Roughly 42,000 federally funded bridges are currently rated in poor condition.",
      ],
      whoIsAffected: [
        "State transportation departments responsible for bridge inspections.",
        "Commuters and freight carriers using affected bridges.",
      ],
      whatHappensNext:
        "The House Transportation and Infrastructure Committee has scheduled a committee vote for August 15.",
    },
    importantDates: [
      { label: "Introduced", date: "2026-04-30" },
      { label: "Committee vote scheduled", date: "2026-08-15" },
    ],
    relatedItems: [],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the House Clerk. Not legal advice.",
  },
  {
    id: "s-1765",
    billNumber: "S. 1765",
    congress: 119,
    title: "Agricultural Trade Modernization Act",
    summary:
      "Would have updated federal agricultural export financing programs for small and mid-size producers.",
    status: { kind: "closed", label: "Failed floor vote" },
    stageIndex: 2,
    introducedDate: "2025-10-08",
    lastActionDate: "2026-05-14",
    lastVerified: "2026-08-01T09:00:00Z",
    sponsorId: "sponsor-obuya",
    cosponsorCount: 8,
    committeeIds: ["senate-finance"],
    issueAreaIds: ["trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Would have expanded export financing eligibility to agricultural producers with under $5 million in annual revenue.",
      ],
      whyItMatters: [
        "Sponsors argued small and mid-size producers have limited access to existing export financing programs.",
      ],
      whoIsAffected: [
        "Small and mid-size agricultural exporters.",
      ],
      whatHappensNext:
        "The bill failed a floor vote in the Senate on May 14, 2026, and is not expected to advance further this Congress.",
    },
    importantDates: [
      { label: "Introduced", date: "2025-10-08" },
      { label: "Failed floor vote", date: "2026-05-14" },
    ],
    relatedItems: [{ kind: "bill", id: "hr-1187" }],
    officialSource: { label: "View on Congress.gov", url: "https://www.congress.gov" },
    sourceMethodology:
      "Summary generated from the bill text as published by the Senate. Not legal advice.",
  },
];

export function getBill(id: string): Bill | undefined {
  return bills.find((b) => b.id === id);
}
