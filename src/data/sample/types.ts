export type StatusKind = "new" | "open" | "deadline" | "closed" | "active";

export type StatusInfo = {
  kind: StatusKind;
  label: string;
};

export type ImportantDate = {
  label: string;
  date: string;
};

export type RelatedItem = {
  kind: "bill" | "regulation" | "executive-order";
  id: string;
};

export type Sponsor = {
  id: string;
  name: string;
  role: string;
  chamber: "House" | "Senate";
  state: string;
};

export type Committee = {
  id: string;
  name: string;
  chamber: "House" | "Senate" | "Joint";
};

export type Agency = {
  id: string;
  name: string;
  abbreviation: string;
};

export type IssueArea = {
  id: string;
  name: string;
  description: string;
};

export type SourceLink = {
  label: string;
  url: string;
};

export type PlainEnglish = {
  whatItDoes: string[];
  whyItMatters: string[];
  whoIsAffected: string[];
  whatHappensNext: string;
};

export const BILL_STAGES = [
  "Introduced",
  "Committee",
  "Floor vote",
  "Other chamber",
  "To President",
  "Law",
] as const;

export const REGULATION_STAGES = [
  "Proposed rule",
  "Comment period",
  "Final rule",
  "Effective",
] as const;

export const EXECUTIVE_ORDER_STAGES = [
  "Signed",
  "Published in Federal Register",
  "Agency deadlines",
] as const;

export type Bill = {
  id: string;
  billNumber: string;
  congress: number;
  title: string;
  summary: string;
  status: StatusInfo;
  stageIndex: number;
  introducedDate: string;
  lastActionDate: string;
  lastVerified: string;
  sponsorId: string;
  cosponsorCount: number;
  committeeIds: string[];
  issueAreaIds: string[];
  plainEnglish: PlainEnglish;
  importantDates: ImportantDate[];
  relatedItems: RelatedItem[];
  officialSource: SourceLink;
  sourceMethodology: string;
};

export type Regulation = {
  id: string;
  rin: string;
  docketId: string;
  title: string;
  summary: string;
  status: StatusInfo;
  stageIndex: number;
  agencyId: string;
  publishedDate: string;
  commentDeadline: string | null;
  effectiveDate: string | null;
  lastVerified: string;
  issueAreaIds: string[];
  plainEnglish: PlainEnglish;
  importantDates: ImportantDate[];
  relatedItems: RelatedItem[];
  officialSource: SourceLink;
  commentUrl: string;
  sourceMethodology: string;
};

export type ExecutiveOrder = {
  id: string;
  eoNumber: string;
  title: string;
  summary: string;
  status: StatusInfo;
  stageIndex: number;
  signedDate: string;
  publishedDate: string;
  agencyIds: string[];
  lastVerified: string;
  issueAreaIds: string[];
  plainEnglish: PlainEnglish;
  importantDates: ImportantDate[];
  relatedItems: RelatedItem[];
  officialSource: SourceLink;
  sourceMethodology: string;
};
