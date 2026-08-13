import type { Agency } from "./types";

export const agencies: Agency[] = [
  { id: "epa", name: "Environmental Protection Agency", abbreviation: "EPA" },
  { id: "fcc", name: "Federal Communications Commission", abbreviation: "FCC" },
  { id: "hhs", name: "Department of Health and Human Services", abbreviation: "HHS" },
  { id: "dot", name: "Department of Transportation", abbreviation: "DOT" },
  { id: "doe", name: "Department of Energy", abbreviation: "DOE" },
  { id: "dhs", name: "Department of Homeland Security", abbreviation: "DHS" },
  { id: "usda", name: "Department of Agriculture", abbreviation: "USDA" },
  { id: "treasury", name: "Department of the Treasury", abbreviation: "Treasury" },
  { id: "dol", name: "Department of Labor", abbreviation: "DOL" },
  { id: "ftc", name: "Federal Trade Commission", abbreviation: "FTC" },
  { id: "nist", name: "National Institute of Standards and Technology", abbreviation: "NIST" },
  { id: "cisa", name: "Cybersecurity and Infrastructure Security Agency", abbreviation: "CISA" },
];

export function getAgency(id: string): Agency | undefined {
  return agencies.find((a) => a.id === id);
}
