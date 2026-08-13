import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-auth/server";
import { getUserSavedItems, getUserTrackedItems } from "@/data/live/user-items";
import { resolveUserItems } from "@/data/live/resolve-items";
import StatusChip from "@/components/ui/StatusChip";
import LiveChip from "@/components/data/LiveChip";
import { typeLabel } from "@/data/sample";

export const metadata: Metadata = {
  title: "Your account",
  robots: { index: false },
};

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/sign-in?next=/account");
  }

  const [savedRows, trackedRows] = await Promise.all([
    getUserSavedItems(user.id),
    getUserTrackedItems(user.id),
  ]);
  const [saved, tracked] = await Promise.all([
    resolveUserItems(savedRows),
    resolveUserItems(trackedRows),
  ]);

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate">Account</span>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {user.email}
      </h1>

      <section aria-labelledby="saved-heading" className="mt-10">
        <h2 id="saved-heading" className="font-display text-2xl font-semibold text-ink">
          Saved
        </h2>
        <ItemList items={saved} emptyText="Nothing saved yet." />
      </section>

      <section aria-labelledby="tracked-heading" className="mt-12">
        <h2 id="tracked-heading" className="font-display text-2xl font-semibold text-ink">
          Tracking
        </h2>
        <ItemList items={tracked} emptyText="Not tracking anything yet." />
      </section>
    </div>
  );
}

function ItemList({
  items,
  emptyText,
}: {
  items: Awaited<ReturnType<typeof resolveUserItems>>;
  emptyText: string;
}) {
  if (items.length === 0) {
    return <p className="mt-4 text-sm text-slate">{emptyText}</p>;
  }
  return (
    <ul className="mt-4 flex flex-col divide-y divide-rule rounded-card border border-rule bg-surface">
      {items.map((item) => (
        <li
          key={`${item.kind}-${item.id}`}
          className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
        >
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate">
                {typeLabel(item.kind)}
              </span>
              <span className="font-mono text-xs text-slate">{item.identifier}</span>
              <LiveChip />
            </div>
            <Link href={item.href} className="font-medium text-ink hover:text-bureau">
              {item.title}
            </Link>
          </div>
          <StatusChip status={item.status} />
        </li>
      ))}
    </ul>
  );
}
