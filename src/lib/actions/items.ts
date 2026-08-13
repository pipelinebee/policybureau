"use server";

import { supabase } from "@/lib/supabase";
import { getCurrentUserId } from "@/data/live/user-items";
import type { ItemKind } from "@/data/sample";

async function toggle(table: "saved_items" | "tracked_items", kind: ItemKind, id: string) {
  const userId = await getCurrentUserId();
  if (!userId) {
    return { requiresSignIn: true as const };
  }

  const { data: existing } = await supabase
    .from(table)
    .select("item_id")
    .eq("user_id", userId)
    .eq("item_kind", kind)
    .eq("item_id", id)
    .maybeSingle();

  if (existing) {
    await supabase
      .from(table)
      .delete()
      .eq("user_id", userId)
      .eq("item_kind", kind)
      .eq("item_id", id);
    return { requiresSignIn: false as const, active: false as const };
  }

  await supabase.from(table).insert({ user_id: userId, item_kind: kind, item_id: id });
  return { requiresSignIn: false as const, active: true as const };
}

export async function toggleSaved(kind: ItemKind, id: string) {
  return toggle("saved_items", kind, id);
}

export async function toggleTracked(kind: ItemKind, id: string) {
  return toggle("tracked_items", kind, id);
}
