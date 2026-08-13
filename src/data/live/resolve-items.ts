import "server-only";
import { supabase } from "@/lib/supabase";
import type { SavedOrTrackedRow } from "./user-items";
import type { StatusInfo } from "@/data/sample/types";

export type ResolvedUserItem = {
  kind: "bill" | "regulation" | "executive-order";
  id: string;
  identifier: string;
  title: string;
  status: StatusInfo;
  href: string;
  savedAt: string;
};

export async function resolveUserItems(
  rows: SavedOrTrackedRow[]
): Promise<ResolvedUserItem[]> {
  const billIds = rows.filter((r) => r.item_kind === "bill").map((r) => r.item_id);
  const regulationIds = rows.filter((r) => r.item_kind === "regulation").map((r) => r.item_id);
  const eoIds = rows.filter((r) => r.item_kind === "executive-order").map((r) => r.item_id);

  const [billsRes, regulationsRes, eosRes] = await Promise.all([
    billIds.length
      ? supabase.from("bills").select("id, bill_number, title, status_kind, status_label").in("id", billIds)
      : Promise.resolve({ data: [] }),
    regulationIds.length
      ? supabase
          .from("regulations")
          .select("id, docket_id, title, status_kind, status_label")
          .in("id", regulationIds)
      : Promise.resolve({ data: [] }),
    eoIds.length
      ? supabase
          .from("executive_orders")
          .select("id, eo_number, title, status_kind, status_label")
          .in("id", eoIds)
      : Promise.resolve({ data: [] }),
  ]);

  const byId = new Map<string, ResolvedUserItem>();

  for (const row of billsRes.data ?? []) {
    byId.set(`bill:${row.id}`, {
      kind: "bill",
      id: row.id,
      identifier: row.bill_number,
      title: row.title,
      status: { kind: row.status_kind, label: row.status_label },
      href: `/legislation/${row.id}`,
      savedAt: "",
    });
  }
  for (const row of regulationsRes.data ?? []) {
    byId.set(`regulation:${row.id}`, {
      kind: "regulation",
      id: row.id,
      identifier: row.docket_id ?? row.id,
      title: row.title,
      status: { kind: row.status_kind, label: row.status_label },
      href: `/regulations/${encodeURIComponent(row.id)}`,
      savedAt: "",
    });
  }
  for (const row of eosRes.data ?? []) {
    byId.set(`executive-order:${row.id}`, {
      kind: "executive-order",
      id: row.id,
      identifier: `E.O. ${row.eo_number}`,
      title: row.title,
      status: { kind: row.status_kind, label: row.status_label },
      href: `/executive-orders/${row.id}`,
      savedAt: "",
    });
  }

  return rows
    .map((row) => {
      const resolved = byId.get(`${row.item_kind}:${row.item_id}`);
      return resolved ? { ...resolved, savedAt: row.created_at } : null;
    })
    .filter((item): item is ResolvedUserItem => Boolean(item));
}
