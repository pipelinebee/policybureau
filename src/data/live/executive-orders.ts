import "server-only";
import { supabase } from "@/lib/supabase";
import type { PlainEnglish, StatusKind } from "@/data/sample/types";

export type LiveExecutiveOrderRow = {
  id: string;
  eo_number: string;
  title: string;
  abstract: string | null;
  ai_plain_english: PlainEnglish | null;
  ai_summary_generated_at: string | null;
  signing_date: string | null;
  publication_date: string | null;
  document_number: string | null;
  citation: string | null;
  html_url: string | null;
  stage_index: number;
  status_kind: StatusKind;
  status_label: string;
  ingested_at: string;
};

export type LiveExecutiveOrderSummaryItem = {
  id: string;
  identifier: string;
  title: string;
  summary: string;
  status: { kind: StatusKind; label: string };
  href: string;
  lastUpdated: string;
};

function oneLineSummary(row: Pick<LiveExecutiveOrderRow, "abstract">) {
  if (row.abstract) {
    const firstSentence = row.abstract.split(/(?<=[.!?])\s/)[0];
    return firstSentence.length > 220 ? `${firstSentence.slice(0, 217)}…` : firstSentence;
  }
  return "No official abstract published for this order in the Federal Register.";
}

function toSummaryItem(row: LiveExecutiveOrderRow): LiveExecutiveOrderSummaryItem {
  return {
    id: row.id,
    identifier: `E.O. ${row.eo_number}`,
    title: row.title,
    summary: oneLineSummary(row),
    status: { kind: row.status_kind, label: row.status_label },
    href: `/executive-orders/${row.id}`,
    lastUpdated: row.publication_date ?? row.signing_date ?? row.ingested_at,
  };
}

export async function getLiveExecutiveOrders({
  limit = 25,
  statusKind,
}: { limit?: number; statusKind?: StatusKind } = {}): Promise<LiveExecutiveOrderSummaryItem[]> {
  let query = supabase
    .from("executive_orders")
    .select("*")
    .order("publication_date", { ascending: false });
  if (statusKind) query = query.eq("status_kind", statusKind);
  const { data, error } = await query.limit(limit);

  if (error) {
    console.error("getLiveExecutiveOrders failed:", error.message);
    return [];
  }
  return (data as LiveExecutiveOrderRow[]).map(toSummaryItem);
}

export async function getLiveExecutiveOrder(id: string): Promise<LiveExecutiveOrderRow | null> {
  const { data, error } = await supabase
    .from("executive_orders")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getLiveExecutiveOrder failed:", error.message);
    return null;
  }
  return data as LiveExecutiveOrderRow | null;
}

export { oneLineSummary as deriveExecutiveOrderSummary };
