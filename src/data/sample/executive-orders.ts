import type { ExecutiveOrder } from "./types";

export const executiveOrders: ExecutiveOrder[] = [
  {
    id: "eo-14295",
    eoNumber: "14295",
    title: "Strengthening Federal Supply Chain Resilience",
    summary:
      "Directs federal agencies to map and reduce single-source dependency risk across critical supply chains.",
    status: { kind: "active", label: "Agency deadlines in progress" },
    stageIndex: 2,
    signedDate: "2026-03-02",
    publishedDate: "2026-03-07",
    agencyIds: ["doe", "dhs", "treasury"],
    lastVerified: "2026-08-05T09:00:00Z",
    issueAreaIds: ["trade-economy", "public-safety-cyber"],
    plainEnglish: {
      whatItDoes: [
        "Directs DOE, DHS, and Treasury to jointly map single-source supplier risk in critical materials and components.",
        "Requires each agency to submit a risk-reduction plan within 180 days of the order's publication.",
      ],
      whyItMatters: [
        "Supply chain disruptions in recent years exposed dependency risks in several critical industries.",
      ],
      whoIsAffected: [
        "Manufacturers in critical supply chains identified by the review.",
        "Federal agencies tasked with the risk assessment.",
      ],
      whatHappensNext:
        "Agencies are preparing risk-reduction plans due within 180 days of publication.",
    },
    importantDates: [
      { label: "Signed", date: "2026-03-02" },
      { label: "Published in Federal Register", date: "2026-03-07" },
      { label: "Agency plans due", date: "2026-09-03" },
    ],
    relatedItems: [],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
  {
    id: "eo-14301",
    eoNumber: "14301",
    title: "Advancing Rural Broadband Deployment on Federal Lands",
    summary:
      "Directs agencies to streamline permitting for broadband infrastructure built on federal land.",
    status: { kind: "new", label: "Newly published" },
    stageIndex: 1,
    signedDate: "2026-08-05",
    publishedDate: "2026-08-08",
    agencyIds: ["fcc", "doe"],
    lastVerified: "2026-08-12T09:00:00Z",
    issueAreaIds: ["technology-privacy", "transportation-infrastructure"],
    plainEnglish: {
      whatItDoes: [
        "Directs agencies managing federal land to create an expedited permitting track for broadband infrastructure projects.",
        "Sets a 90-day target for permitting decisions on qualifying broadband applications.",
      ],
      whyItMatters: [
        "Permitting delays on federal land have been cited as a bottleneck for rural broadband buildout.",
      ],
      whoIsAffected: [
        "Internet service providers building infrastructure on federal land.",
        "Rural communities awaiting broadband access.",
      ],
      whatHappensNext:
        "Agencies have 90 days from publication to establish the expedited permitting process.",
    },
    importantDates: [
      { label: "Signed", date: "2026-08-05" },
      { label: "Published in Federal Register", date: "2026-08-08" },
      { label: "Agency process due", date: "2026-11-06" },
    ],
    relatedItems: [
      { kind: "bill", id: "hr-4231" },
      { kind: "regulation", id: "fcc-broadband-labels" },
    ],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
  {
    id: "eo-14288",
    eoNumber: "14288",
    title: "Modernizing Federal Cybersecurity Incident Reporting",
    summary:
      "Directs civilian agencies to adopt a standardized cyber incident reporting timeline and format.",
    status: { kind: "deadline", label: "Agency deadline in 6 days" },
    stageIndex: 2,
    signedDate: "2026-01-14",
    publishedDate: "2026-01-19",
    agencyIds: ["cisa", "dhs", "nist"],
    lastVerified: "2026-08-13T08:20:00Z",
    issueAreaIds: ["public-safety-cyber"],
    plainEnglish: {
      whatItDoes: [
        "Requires civilian federal agencies to report significant cyber incidents to CISA within 72 hours of detection.",
        "Directs NIST to publish a standardized incident-severity classification system.",
      ],
      whyItMatters: [
        "Prior to this order, agencies used inconsistent timelines and formats for reporting cyber incidents.",
      ],
      whoIsAffected: [
        "Civilian federal agencies and their IT security teams.",
        "Federal contractors supporting agency IT systems.",
      ],
      whatHappensNext:
        "Agencies must complete implementation of the new reporting system by August 19, 2026.",
    },
    importantDates: [
      { label: "Signed", date: "2026-01-14" },
      { label: "Published in Federal Register", date: "2026-01-19" },
      { label: "Agency compliance deadline", date: "2026-08-19" },
    ],
    relatedItems: [{ kind: "bill", id: "hr-2762" }],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
  {
    id: "eo-14310",
    eoNumber: "14310",
    title: "Supporting Domestic Critical Mineral Production",
    summary:
      "Directs agencies to expedite environmental review for domestic critical mineral extraction projects.",
    status: { kind: "new", label: "Newly signed" },
    stageIndex: 0,
    signedDate: "2026-08-12",
    publishedDate: "2026-08-12",
    agencyIds: ["doe", "epa", "treasury"],
    lastVerified: "2026-08-13T07:00:00Z",
    issueAreaIds: ["energy-environment", "trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Directs EPA and DOE to establish an expedited environmental review track for qualifying domestic critical mineral projects.",
        "Directs Treasury to study tax incentive options for domestic critical mineral processing.",
      ],
      whyItMatters: [
        "The order responds to concerns about U.S. reliance on foreign sources for minerals used in batteries and electronics.",
      ],
      whoIsAffected: [
        "Domestic mining and mineral processing companies.",
        "Communities near proposed extraction sites.",
      ],
      whatHappensNext:
        "The order has been signed. Publication in the Federal Register is expected within the week.",
    },
    importantDates: [{ label: "Signed", date: "2026-08-12" }],
    relatedItems: [],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text as signed. Not legal advice.",
  },
  {
    id: "eo-14275",
    eoNumber: "14275",
    title: "Improving Veteran Access to Telehealth Services",
    summary:
      "Directs VA to expand telehealth infrastructure investment in rural and underserved areas.",
    status: { kind: "active", label: "Agency deadlines in progress" },
    stageIndex: 2,
    signedDate: "2026-01-08",
    publishedDate: "2026-01-13",
    agencyIds: ["hhs"],
    lastVerified: "2026-07-28T09:00:00Z",
    issueAreaIds: ["healthcare"],
    plainEnglish: {
      whatItDoes: [
        "Directs VA to invest in telehealth infrastructure, including broadband partnerships, at rural VA facilities.",
        "Directs HHS to coordinate with VA on shared telehealth technology standards.",
      ],
      whyItMatters: [
        "The order complements a related legislative proposal (S. 1440) extending VA telehealth flexibilities.",
      ],
      whoIsAffected: [
        "Veterans in rural areas enrolled in VA healthcare.",
        "VA and HHS telehealth program staff.",
      ],
      whatHappensNext:
        "VA is implementing infrastructure investments under the order's multi-year timeline.",
    },
    importantDates: [
      { label: "Signed", date: "2026-01-08" },
      { label: "Published in Federal Register", date: "2026-01-13" },
    ],
    relatedItems: [{ kind: "bill", id: "s-1440" }],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
  {
    id: "eo-14262",
    eoNumber: "14262",
    title: "Reducing Administrative Burden in Federal Permitting",
    summary:
      "Directs agencies to identify and streamline duplicative permitting review requirements.",
    status: { kind: "active", label: "Agency deadlines in progress" },
    stageIndex: 2,
    signedDate: "2025-12-04",
    publishedDate: "2025-12-09",
    agencyIds: ["epa", "dot", "doe"],
    lastVerified: "2026-07-20T09:00:00Z",
    issueAreaIds: ["energy-environment", "transportation-infrastructure"],
    plainEnglish: {
      whatItDoes: [
        "Directs EPA, DOT, and DOE to identify permitting requirements that duplicate state-level review.",
        "Requires each agency to propose consolidated review procedures where duplication is found.",
      ],
      whyItMatters: [
        "Overlapping federal and state permitting requirements have been cited as a source of infrastructure project delays.",
      ],
      whoIsAffected: [
        "Infrastructure project developers navigating multiple permitting reviews.",
        "State permitting agencies coordinating with federal counterparts.",
      ],
      whatHappensNext:
        "Agencies are developing consolidated review proposals under the order's timeline.",
    },
    importantDates: [
      { label: "Signed", date: "2025-12-04" },
      { label: "Published in Federal Register", date: "2025-12-09" },
    ],
    relatedItems: [],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
  {
    id: "eo-14249",
    eoNumber: "14249",
    title: "Enhancing Port and Maritime Cybersecurity",
    summary:
      "Directed enhanced cybersecurity requirements for maritime port operating systems before being revoked.",
    status: { kind: "closed", label: "Revoked" },
    stageIndex: 2,
    signedDate: "2025-11-10",
    publishedDate: "2025-11-15",
    agencyIds: ["dhs", "cisa"],
    lastVerified: "2026-04-05T09:00:00Z",
    issueAreaIds: ["public-safety-cyber", "trade-economy"],
    plainEnglish: {
      whatItDoes: [
        "Had directed DHS and CISA to establish cybersecurity requirements for maritime port operating systems.",
      ],
      whyItMatters: [
        "The order's requirements were superseded by cybersecurity provisions enacted in the Port Cybersecurity Modernization Act (S. 981).",
      ],
      whoIsAffected: [
        "Port authorities previously preparing to comply with the order's requirements.",
      ],
      whatHappensNext:
        "The order was revoked on April 2, 2026, after related statutory requirements were enacted into law.",
    },
    importantDates: [
      { label: "Signed", date: "2025-11-10" },
      { label: "Published in Federal Register", date: "2025-11-15" },
      { label: "Revoked", date: "2026-04-02" },
    ],
    relatedItems: [{ kind: "bill", id: "s-981" }],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
  {
    id: "eo-14330",
    eoNumber: "14330",
    title: "Directing Review of Federal AI Procurement Standards",
    summary:
      "Directs agencies to review AI procurement standards against updated federal risk management guidance.",
    status: { kind: "active", label: "Published, review underway" },
    stageIndex: 1,
    signedDate: "2026-07-22",
    publishedDate: "2026-07-27",
    agencyIds: ["nist", "ftc"],
    lastVerified: "2026-08-09T09:00:00Z",
    issueAreaIds: ["technology-privacy"],
    plainEnglish: {
      whatItDoes: [
        "Directs federal agencies to review AI procurement contracts against NIST's AI risk management guidance.",
        "Directs FTC to review AI vendor marketing claims for consistency with actual system capabilities.",
      ],
      whyItMatters: [
        "The review is expected to inform NIST's pending update to its AI Risk Management Framework.",
      ],
      whoIsAffected: [
        "Federal agencies procuring AI systems.",
        "AI vendors contracting with the federal government.",
      ],
      whatHappensNext:
        "Agencies are conducting procurement reviews; findings are expected to inform future guidance updates.",
    },
    importantDates: [
      { label: "Signed", date: "2026-07-22" },
      { label: "Published in Federal Register", date: "2026-07-27" },
    ],
    relatedItems: [{ kind: "regulation", id: "nist-ai-risk-framework" }],
    officialSource: { label: "View on FederalRegister.gov", url: "https://www.federalregister.gov" },
    sourceMethodology:
      "Summary generated from the order text published in the Federal Register. Not legal advice.",
  },
];

export function getExecutiveOrder(id: string): ExecutiveOrder | undefined {
  return executiveOrders.find((e) => e.id === id);
}
