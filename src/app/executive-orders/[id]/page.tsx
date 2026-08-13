import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { executiveOrders, getExecutiveOrder, getAgency } from "@/data/sample";
import { EXECUTIVE_ORDER_STAGES } from "@/data/sample/types";
import DetailPage from "@/components/detail/DetailPage";
import SampleChip from "@/components/data/SampleChip";

export function generateStaticParams() {
  return executiveOrders.map((eo) => ({ id: eo.id }));
}

export async function generateMetadata(
  props: PageProps<"/executive-orders/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const eo = getExecutiveOrder(id);
  if (!eo) return {};
  return {
    title: `E.O. ${eo.eoNumber}: ${eo.title}`,
    description: eo.summary,
    alternates: { canonical: `/executive-orders/${eo.id}` },
  };
}

export default async function ExecutiveOrderPage(
  props: PageProps<"/executive-orders/[id]">
) {
  const { id } = await props.params;
  const eo = getExecutiveOrder(id);
  if (!eo) notFound();

  const directedAgencies = eo.agencyIds
    .map(getAgency)
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <DetailPage
      typeLabel="Executive order"
      identifier={`E.O. ${eo.eoNumber}`}
      title={eo.title}
      summary={eo.summary}
      status={eo.status}
      lastVerified={eo.lastVerified}
      officialSource={eo.officialSource}
      dataChip={<SampleChip />}
      plainEnglish={eo.plainEnglish}
      stages={EXECUTIVE_ORDER_STAGES}
      stageIndex={eo.stageIndex}
      importantDates={eo.importantDates}
      relatedItems={eo.relatedItems}
      sourceMethodology={eo.sourceMethodology}
      sidebarExtra={
        <section aria-labelledby="agencies-heading">
          <h2 id="agencies-heading" className="font-display text-lg font-semibold text-ink">
            Agencies directed
          </h2>
          <div className="mt-4 rounded-card border border-rule bg-surface p-5">
            <ul className="flex flex-col gap-2">
              {directedAgencies.map((agency) => (
                <li key={agency.id} className="text-sm text-ink">
                  {agency.name}
                  <span className="ml-1.5 font-mono text-xs text-slate">
                    ({agency.abbreviation})
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      }
    />
  );
}
