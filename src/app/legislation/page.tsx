import type { Metadata } from "next";
import ItemCard from "@/components/ui/ItemCard";
import LiveChip from "@/components/data/LiveChip";
import { getLiveBills } from "@/data/live/bills";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Legislation",
  description: "Recently updated federal legislation, live from Congress.gov.",
  alternates: { canonical: "/legislation" },
};

export default async function LegislationIndexPage() {
  const bills = await getLiveBills(40);

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate">
            Legislation
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Recently updated bills
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate">
            The {bills.length} most recently updated bills in the 119th
            Congress, pulled live from the Congress.gov API. Filtering and
            search are coming in a later stage.
          </p>
        </div>
      </div>

      {bills.length === 0 ? (
        <p className="mt-10 text-sm text-slate">
          No live legislation data is available right now.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bills.map((bill) => (
            <ItemCard
              key={bill.id}
              item={{
                kind: "bill",
                identifier: bill.identifier,
                title: bill.title,
                summary: bill.summary,
                status: bill.status,
                href: bill.href,
              }}
              dataChip={<LiveChip />}
            />
          ))}
        </div>
      )}
    </div>
  );
}
