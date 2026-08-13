import { bills, getBill } from "./bills";
import { regulations, getRegulation } from "./regulations";
import { executiveOrders, getExecutiveOrder } from "./executive-orders";
import { issueAreas, getIssueArea } from "./issues";
import { agencies, getAgency } from "./agencies";
import { committees, getCommittee } from "./committees";
import { sponsors, getSponsor } from "./sponsors";
import type { RelatedItem, StatusInfo } from "./types";

export const IS_SAMPLE_DATA = true;

export {
  bills,
  getBill,
  regulations,
  getRegulation,
  executiveOrders,
  getExecutiveOrder,
  issueAreas,
  getIssueArea,
  agencies,
  getAgency,
  committees,
  getCommittee,
  sponsors,
  getSponsor,
};

export type ItemKind = "bill" | "regulation" | "executive-order";

export type FeedItem = {
  kind: ItemKind;
  id: string;
  identifier: string;
  title: string;
  summary: string;
  status: StatusInfo;
  href: string;
  lastUpdated: string;
  issueAreaIds: string[];
  deadlineDate: string | null;
};

// Reference "now" for countdowns and recency, matching the fixture data.
export const SAMPLE_DATA_NOW = new Date("2026-08-13T12:00:00Z");

export function hrefFor(kind: ItemKind, id: string): string {
  switch (kind) {
    case "bill":
      return `/legislation/${id}`;
    case "regulation":
      return `/regulations/${id}`;
    case "executive-order":
      return `/executive-orders/${id}`;
  }
}

export function typeLabel(kind: ItemKind): string {
  switch (kind) {
    case "bill":
      return "Legislation";
    case "regulation":
      return "Regulation";
    case "executive-order":
      return "Executive order";
  }
}

function deadlineDateFor(
  status: StatusInfo,
  importantDates: { date: string }[]
): string | null {
  if (status.kind !== "deadline") return null;
  return importantDates[importantDates.length - 1]?.date ?? null;
}

function billToFeedItem(b: (typeof bills)[number]): FeedItem {
  return {
    kind: "bill",
    id: b.id,
    identifier: b.billNumber,
    title: b.title,
    summary: b.summary,
    status: b.status,
    href: hrefFor("bill", b.id),
    lastUpdated: b.lastActionDate,
    issueAreaIds: b.issueAreaIds,
    deadlineDate: deadlineDateFor(b.status, b.importantDates),
  };
}

function regulationToFeedItem(r: (typeof regulations)[number]): FeedItem {
  return {
    kind: "regulation",
    id: r.id,
    identifier: r.rin,
    title: r.title,
    summary: r.summary,
    status: r.status,
    href: hrefFor("regulation", r.id),
    lastUpdated: r.publishedDate,
    issueAreaIds: r.issueAreaIds,
    deadlineDate: deadlineDateFor(r.status, r.importantDates),
  };
}

function eoToFeedItem(e: (typeof executiveOrders)[number]): FeedItem {
  return {
    kind: "executive-order",
    id: e.id,
    identifier: `E.O. ${e.eoNumber}`,
    title: e.title,
    summary: e.summary,
    status: e.status,
    href: hrefFor("executive-order", e.id),
    lastUpdated: e.signedDate,
    issueAreaIds: e.issueAreaIds,
    deadlineDate: deadlineDateFor(e.status, e.importantDates),
  };
}

// Bills are excluded from the unscoped feed: legislation is now backed by
// live Congress.gov data (see src/data/live/bills.ts), so these sample
// fixtures are only reachable by explicitly asking for kind: "bill".
export function getFeedItems(kind?: ItemKind): FeedItem[] {
  if (kind === "bill") return bills.map(billToFeedItem);
  const all: FeedItem[] = [
    ...regulations.map(regulationToFeedItem),
    ...executiveOrders.map(eoToFeedItem),
  ];
  return kind ? all.filter((item) => item.kind === kind) : all;
}

export function getRecentlyUpdated(limit = 6): FeedItem[] {
  return [...getFeedItems()]
    .sort((a, b) => (a.lastUpdated < b.lastUpdated ? 1 : -1))
    .slice(0, limit);
}

export function getDeadlineItems(limit = 6): FeedItem[] {
  return getFeedItems()
    .filter((item) => item.status.kind === "deadline" && item.deadlineDate)
    .sort((a, b) => (a.deadlineDate! < b.deadlineDate! ? -1 : 1))
    .slice(0, limit);
}

export function getNewItems(limit = 6): FeedItem[] {
  return getFeedItems()
    .filter((item) => item.status.kind === "new")
    .sort((a, b) => (a.lastUpdated < b.lastUpdated ? 1 : -1))
    .slice(0, limit);
}

export function getTrendingIssues(limit = 6) {
  const counts = new Map<string, number>();
  for (const item of getFeedItems()) {
    for (const issueId of item.issueAreaIds) {
      counts.set(issueId, (counts.get(issueId) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([id, count]) => ({ issue: getIssueArea(id), count }))
    .filter((entry): entry is { issue: NonNullable<typeof entry.issue>; count: number } =>
      Boolean(entry.issue)
    )
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function daysUntil(dateString: string, from: Date = SAMPLE_DATA_NOW): number {
  const target = new Date(`${dateString}T12:00:00Z`);
  const diffMs = target.getTime() - from.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export type ResolvedRelatedItem = {
  kind: ItemKind;
  id: string;
  identifier: string;
  title: string;
  href: string;
};

export function resolveRelatedItem(item: RelatedItem): ResolvedRelatedItem | undefined {
  if (item.kind === "bill") {
    // Sample bill fixtures no longer correspond to a routable page —
    // /legislation/[id] now looks up live Congress.gov data instead.
    return undefined;
  }
  if (item.kind === "regulation") {
    const reg = getRegulation(item.id);
    if (!reg) return undefined;
    return {
      kind: "regulation",
      id: reg.id,
      identifier: reg.rin,
      title: reg.title,
      href: hrefFor("regulation", reg.id),
    };
  }
  const eo = getExecutiveOrder(item.id);
  if (!eo) return undefined;
  return {
    kind: "executive-order",
    id: eo.id,
    identifier: `E.O. ${eo.eoNumber}`,
    title: eo.title,
    href: hrefFor("executive-order", eo.id),
  };
}
