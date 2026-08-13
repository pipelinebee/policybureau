import type { Metadata } from "next";
import ItemCard from "@/components/ui/ItemCard";
import LiveChip from "@/components/data/LiveChip";
import StatusFilter from "@/components/ui/StatusFilter";
import { getLiveExecutiveOrders } from "@/data/live/executive-orders";
import type { StatusKind } from "@/data/sample/types";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Executive orders",
  description: "Recently published executive orders, live from the Federal Register.",
  alternates: { canonical: "/executive-orders" },
};

const VALID_STATUSES: StatusKind[] = ["new", "active"];
const STATUS_OPTIONS = [
  { value: "new", label: "Newly published" },
  { value: "active", label: "In progress" },
];

export default async function ExecutiveOrdersIndexPage(
  props: PageProps<"/executive-orders">
) {
  const searchParams = await props.searchParams;
  const rawStatus = typeof searchParams.status === "string" ? searchParams.status : "";
  const statusKind = VALID_STATUSES.includes(rawStatus as StatusKind)
    ? (rawStatus as StatusKind)
    : undefined;

  const orders = await getLiveExecutiveOrders({ limit: 25, statusKind });

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate">
            Executive orders
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Recently published executive orders
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate">
            {orders.length} executive orders, pulled live from the Federal
            Register.
          </p>
        </div>
        <StatusFilter action="/executive-orders" current={rawStatus} options={STATUS_OPTIONS} />
      </div>

      {orders.length === 0 ? (
        <p className="mt-10 text-sm text-slate">No executive orders match this filter right now.</p>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orders.map((eo) => (
            <ItemCard
              key={eo.id}
              item={{
                kind: "executive-order",
                identifier: eo.identifier,
                title: eo.title,
                summary: eo.summary,
                status: eo.status,
                href: eo.href,
              }}
              dataChip={<LiveChip />}
            />
          ))}
        </div>
      )}
    </div>
  );
}
