import "server-only";
import { supabase } from "@/lib/supabase";
import type { PlainEnglish, StatusKind } from "@/data/sample/types";

export type LiveBillRow = {
  id: string;
  congress: number;
  bill_type: string;
  bill_number: string;
  title: string;
  official_summary: string | null;
  ai_plain_english: PlainEnglish | null;
  ai_summary_generated_at: string | null;
  origin_chamber: string | null;
  introduced_date: string | null;
  latest_action_date: string | null;
  latest_action_text: string | null;
  update_date: string | null;
  sponsor_name: string | null;
  sponsor_party: string | null;
  sponsor_state: string | null;
  sponsor_district: number | null;
  policy_area: string | null;
  stage_index: number;
  status_kind: StatusKind;
  status_label: string;
  congress_gov_url: string | null;
  ingested_at: string;
};

export type LiveBillSummaryItem = {
  id: string;
  identifier: string;
  title: string;
  summary: string;
  status: { kind: StatusKind; label: string };
  href: string;
  lastUpdated: string;
};

function oneLineSummary(row: Pick<LiveBillRow, "official_summary" | "origin_chamber">) {
  if (row.official_summary) {
    const firstSentence = row.official_summary.split(/(?<=[.!?])\s/)[0];
    return firstSentence.length > 220
      ? `${firstSentence.slice(0, 217)}…`
      : firstSentence;
  }
  const chamber = row.origin_chamber ?? "Congress";
  return `A bill introduced in the ${chamber}. Official summary not yet published by Congress.gov.`;
}

function toSummaryItem(row: LiveBillRow): LiveBillSummaryItem {
  return {
    id: row.id,
    identifier: row.bill_number,
    title: row.title,
    summary: oneLineSummary(row),
    status: { kind: row.status_kind, label: row.status_label },
    href: `/legislation/${row.id}`,
    lastUpdated: row.update_date ?? row.latest_action_date ?? row.introduced_date ?? "",
  };
}

export async function getLiveBills({
  limit = 40,
  statusKind,
}: { limit?: number; statusKind?: StatusKind } = {}): Promise<LiveBillSummaryItem[]> {
  let query = supabase.from("bills").select("*").order("update_date", { ascending: false });
  if (statusKind) query = query.eq("status_kind", statusKind);
  const { data, error } = await query.limit(limit);

  if (error) {
    console.error("getLiveBills failed:", error.message);
    return [];
  }
  return (data as LiveBillRow[]).map(toSummaryItem);
}

export async function getLiveBill(id: string): Promise<LiveBillRow | null> {
  const { data, error } = await supabase
    .from("bills")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getLiveBill failed:", error.message);
    return null;
  }
  return data as LiveBillRow | null;
}

export { oneLineSummary as deriveBillSummary };
