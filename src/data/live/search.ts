import "server-only";
import { supabase } from "@/lib/supabase";
import type { StatusKind } from "@/data/sample/types";

export type SearchResultItem = {
  kind: "bill" | "regulation" | "executive-order";
  id: string;
  identifier: string;
  title: string;
  status: { kind: StatusKind; label: string };
  href: string;
};

function escapeForIlike(query: string) {
  // Strip characters that have special meaning in PostgREST's filter DSL.
  return query.replace(/[,()%*]/g, " ").trim();
}

export async function searchAll(query: string, limitPerType = 8): Promise<SearchResultItem[]> {
  const cleaned = escapeForIlike(query);
  if (!cleaned) return [];
  const pattern = `%${cleaned}%`;

  const [bills, regulations, executiveOrders] = await Promise.all([
    supabase
      .from("bills")
      .select("id, bill_number, title, status_kind, status_label")
      .ilike("title", pattern)
      .limit(limitPerType),
    supabase
      .from("regulations")
      .select("id, docket_id, title, status_kind, status_label")
      .ilike("title", pattern)
      .limit(limitPerType),
    supabase
      .from("executive_orders")
      .select("id, eo_number, title, status_kind, status_label")
      .ilike("title", pattern)
      .limit(limitPerType),
  ]);

  const results: SearchResultItem[] = [];

  for (const row of bills.data ?? []) {
    results.push({
      kind: "bill",
      id: row.id,
      identifier: row.bill_number,
      title: row.title,
      status: { kind: row.status_kind as StatusKind, label: row.status_label },
      href: `/legislation/${row.id}`,
    });
  }
  for (const row of regulations.data ?? []) {
    results.push({
      kind: "regulation",
      id: row.id,
      identifier: row.docket_id ?? row.id,
      title: row.title,
      status: { kind: row.status_kind as StatusKind, label: row.status_label },
      href: `/regulations/${encodeURIComponent(row.id)}`,
    });
  }
  for (const row of executiveOrders.data ?? []) {
    results.push({
      kind: "executive-order",
      id: row.id,
      identifier: `E.O. ${row.eo_number}`,
      title: row.title,
      status: { kind: row.status_kind as StatusKind, label: row.status_label },
      href: `/executive-orders/${row.id}`,
    });
  }

  return results;
}
