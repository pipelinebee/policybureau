import type { Metadata } from "next";
import ItemCard from "@/components/ui/ItemCard";
import LiveChip from "@/components/data/LiveChip";
import StatusFilter from "@/components/ui/StatusFilter";
import { getLiveRegulations } from "@/data/live/regulations";
import type { StatusKind } from "@/data/sample/types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Regulations",
  description: "Recently posted federal regulations, live from Regulations.gov.",
  alternates: { canonical: "/regulations" },
};

const VALID_STATUSES: StatusKind[] = ["new", "open", "deadline", "active"];
const STATUS_OPTIONS = [
  { value: "new", label: "Newly proposed" },
  { value: "open", label: "Comment period open" },
  { value: "deadline", label: "Comment deadline soon" },
  { value: "active", label: "In progress / in effect" },
];

export default async function RegulationsIndexPage(props: PageProps<"/regulations">) {
  const searchParams = await props.searchParams;
  const rawStatus = typeof searchParams.status === "string" ? searchParams.status : "";
  const statusKind = VALID_STATUSES.includes(rawStatus as StatusKind)
    ? (rawStatus as StatusKind)
    : undefined;

  const regulations = await getLiveRegulations({ limit: 40, statusKind });

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate">
            Regulations
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Recently posted regulations
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate">
            {regulations.length} proposed and final rules, pulled live from
            Regulations.gov.
          </p>
        </div>
        <StatusFilter action="/regulations" current={rawStatus} options={STATUS_OPTIONS} />
      </div>

      {regulations.length === 0 ? (
        <p className="mt-10 text-sm text-slate">No regulations match this filter right now.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {regulations.map((regulation) => (
            <ItemCard
              key={regulation.id}
              item={{
                kind: "regulation",
                identifier: regulation.identifier,
                title: regulation.title,
                summary: regulation.summary,
                status: regulation.status,
                href: regulation.href,
              }}
              dataChip={<LiveChip />}
            />
          ))}
        </div>
      )}
    </div>
  );
}
