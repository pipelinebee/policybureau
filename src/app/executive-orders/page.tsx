import type { Metadata } from "next";
import ItemCard from "@/components/ui/ItemCard";
import LiveChip from "@/components/data/LiveChip";
import { getLiveExecutiveOrders } from "@/data/live/executive-orders";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Executive orders",
  description: "Recently published executive orders, live from the Federal Register.",
  alternates: { canonical: "/executive-orders" },
};

export default async function ExecutiveOrdersIndexPage() {
  const orders = await getLiveExecutiveOrders(25);

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate">
            Executive orders
          </span>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Recently published executive orders
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate">
            The {orders.length} most recently published executive orders,
            pulled live from the Federal Register API. Filtering and search
            are coming in a later stage.
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <p className="mt-10 text-sm text-slate">
          No live executive order data is available right now.
        </p>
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
