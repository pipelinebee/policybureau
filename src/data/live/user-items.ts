import "server-only";
import { supabase } from "@/lib/supabase";
import { createClient as createAuthClient } from "@/lib/supabase-auth/server";
import type { ItemKind } from "@/data/sample";

export async function getCurrentUserId(): Promise<string | null> {
  const authClient = await createAuthClient();
  const {
    data: { user },
  } = await authClient.auth.getUser();
  return user?.id ?? null;
}

export async function getItemState(kind: ItemKind, id: string) {
  const userId = await getCurrentUserId();
  if (!userId) return { signedIn: false, saved: false, tracked: false };

  const [savedRes, trackedRes] = await Promise.all([
    supabase
      .from("saved_items")
      .select("item_id")
      .eq("user_id", userId)
      .eq("item_kind", kind)
      .eq("item_id", id)
      .maybeSingle(),
    supabase
      .from("tracked_items")
      .select("item_id")
      .eq("user_id", userId)
      .eq("item_kind", kind)
      .eq("item_id", id)
      .maybeSingle(),
  ]);

  return {
    signedIn: true,
    saved: Boolean(savedRes.data),
    tracked: Boolean(trackedRes.data),
  };
}

export type SavedOrTrackedRow = {
  item_kind: ItemKind;
  item_id: string;
  created_at: string;
};

export async function getUserSavedItems(userId: string): Promise<SavedOrTrackedRow[]> {
  const { data, error } = await supabase
    .from("saved_items")
    .select("item_kind, item_id, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getUserSavedItems failed:", error.message);
    return [];
  }
  return data as SavedOrTrackedRow[];
}

export async function getUserTrackedItems(userId: string): Promise<SavedOrTrackedRow[]> {
  const { data, error } = await supabase
    .from("tracked_items")
    .select("item_kind, item_id, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getUserTrackedItems failed:", error.message);
    return [];
  }
  return data as SavedOrTrackedRow[];
}
