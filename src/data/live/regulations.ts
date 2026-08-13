import "server-only";
import { supabase } from "@/lib/supabase";
import type { PlainEnglish, StatusKind } from "@/data/sample/types";

export type LiveRegulationRow = {
  id: string;
  docket_id: string | null;
  agency_id: string | null;
  document_type: string;
  title: string;
  abstract: string | null;
  ai_plain_english: PlainEnglish | null;
  ai_summary_generated_at: string | null;
  posted_date: string | null;
  comment_start_date: string | null;
  comment_end_date: string | null;
  open_for_comment: boolean;
  effective_date: string | null;
  fr_doc_num: string | null;
  citation: string | null;
  topics: string[] | null;
  stage_index: number;
  status_kind: StatusKind;
  status_label: string;
  regulations_gov_url: string | null;
  ingested_at: string;
};

export type LiveRegulationSummaryItem = {
  id: string;
  identifier: string;
  title: string;
  summary: string;
  status: { kind: StatusKind; label: string };
  href: string;
  lastUpdated: string;
  deadlineDate: string | null;
};

function oneLineSummary(row: Pick<LiveRegulationRow, "abstract" | "document_type" | "agency_id">) {
  if (row.abstract) {
    const firstSentence = row.abstract.split(/(?<=[.!?])\s/)[0];
    return firstSentence.length > 220 ? `${firstSentence.slice(0, 217)}…` : firstSentence;
  }
  const agency = row.agency_id ?? "a federal agency";
  const kind = row.document_type === "Rule" ? "final rule" : "proposed rule";
  return `A ${kind} from ${agency}. Official abstract not available for this document.`;
}

function toSummaryItem(row: LiveRegulationRow): LiveRegulationSummaryItem {
  return {
    id: row.id,
    identifier: row.docket_id ?? row.id,
    title: row.title,
    summary: oneLineSummary(row),
    status: { kind: row.status_kind, label: row.status_label },
    href: `/regulations/${encodeURIComponent(row.id)}`,
    lastUpdated: row.posted_date ?? row.ingested_at,
    deadlineDate: row.status_kind === "deadline" ? row.comment_end_date : null,
  };
}

export async function getLiveRegulations({
  limit = 40,
  statusKind,
}: { limit?: number; statusKind?: StatusKind } = {}): Promise<LiveRegulationSummaryItem[]> {
  let query = supabase.from("regulations").select("*").order("posted_date", { ascending: false });
  if (statusKind) query = query.eq("status_kind", statusKind);
  const { data, error } = await query.limit(limit);

  if (error) {
    console.error("getLiveRegulations failed:", error.message);
    return [];
  }
  return (data as LiveRegulationRow[]).map(toSummaryItem);
}

export async function getLiveRegulation(id: string): Promise<LiveRegulationRow | null> {
  const { data, error } = await supabase
    .from("regulations")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("getLiveRegulation failed:", error.message);
    return null;
  }
  return data as LiveRegulationRow | null;
}

export async function getTrendingRegulationTopics(limit = 6) {
  const { data, error } = await supabase.from("regulations").select("topics");
  if (error || !data) return [];
  const counts = new Map<string, number>();
  for (const row of data as { topics: string[] | null }[]) {
    for (const topic of row.topics ?? []) {
      counts.set(topic, (counts.get(topic) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([topic, count]) => ({ topic, count }));
}

export { oneLineSummary as deriveRegulationSummary };
