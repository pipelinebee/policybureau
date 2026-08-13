import type { Metadata } from "next";
import ItemCard from "@/components/ui/ItemCard";
import LiveChip from "@/components/data/LiveChip";
import StatusFilter from "@/components/ui/StatusFilter";
import { getLiveBills } from "@/data/live/bills";
import type { StatusKind } from "@/data/sample/types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Legislation",
  description: "Recently updated federal legislation, live from Congress.gov.",
  alternates: { canonical: "/legislation" },
};

const VALID_STATUSES: StatusKind[] = ["new", "active", "closed"];
const STATUS_OPTIONS = [
  { value: "new", label: "Newly introduced" },
  { value: "active", label: "In progress" },
  { value: "closed", label: "Closed / failed" },
];

export default async function LegislationIndexPage(props: PageProps<"/legislation">) {
  const searchParams = await props.searchParams;
  const rawStatus = typeof searchParams.status === "string" ? searchParams.status : "";
  const statusKind = VALID_STATUSES.includes(rawStatus as StatusKind)
    ? (rawStatus as StatusKind)
    : undefined;

  const bills = await getLiveBills({ limit: 40, statusKind });

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate">
            Legislation
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Recently updated bills
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate">
            {bills.length} bills in the 119th Congress, pulled live from
            Congress.gov.
          </p>
        </div>
        <StatusFilter action="/legislation" current={rawStatus} options={STATUS_OPTIONS} />
      </div>

      {bills.length === 0 ? (
        <p className="mt-10 text-sm text-slate">No bills match this filter right now.</p>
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
