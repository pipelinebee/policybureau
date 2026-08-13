import type { IssueArea } from "./types";

export const issueAreas: IssueArea[] = [
  { id: "healthcare", name: "Healthcare", description: "Coverage, drug pricing, and public health policy." },
  { id: "technology-privacy", name: "Technology & Privacy", description: "Data privacy, AI, and telecommunications." },
  { id: "energy-environment", name: "Energy & Environment", description: "Climate, emissions, and power infrastructure." },
  { id: "immigration", name: "Immigration", description: "Border policy, visas, and asylum process." },
  { id: "transportation-infrastructure", name: "Transportation & Infrastructure", description: "Roads, transit, aviation, and freight." },
  { id: "housing", name: "Housing", description: "Affordability, zoning, and housing finance." },
  { id: "education", name: "Education", description: "K-12, higher education, and student aid." },
  { id: "labor-employment", name: "Labor & Employment", description: "Wages, workplace safety, and benefits." },
  { id: "trade-economy", name: "Trade & Economy", description: "Tariffs, banking, and economic policy." },
  { id: "public-safety-cyber", name: "Public Safety & Cybersecurity", description: "Infrastructure security and emergency response." },
];

export function getIssueArea(id: string): IssueArea | undefined {
  return issueAreas.find((i) => i.id === id);
}
