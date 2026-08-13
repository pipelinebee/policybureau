import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLiveExecutiveOrder, deriveExecutiveOrderSummary } from "@/data/live/executive-orders";
import { EXECUTIVE_ORDER_STAGES } from "@/data/sample/types";
import DetailPage from "@/components/detail/DetailPage";
import LiveChip from "@/components/data/LiveChip";
import { getItemState } from "@/data/live/user-items";

// Not cached: this page renders per-user Save/Track state.

export async function generateMetadata(
  props: PageProps<"/executive-orders/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const eo = await getLiveExecutiveOrder(id);
  if (!eo) return {};
  return {
    title: `E.O. ${eo.eo_number}: ${eo.title}`,
    description: deriveExecutiveOrderSummary(eo),
    alternates: { canonical: `/executive-orders/${eo.id}` },
  };
}

export default async function ExecutiveOrderPage(
  props: PageProps<"/executive-orders/[id]">
) {
  const { id } = await props.params;
  const eo = await getLiveExecutiveOrder(id);
  if (!eo) notFound();
  const itemState = await getItemState("executive-order", eo.id);

  const importantDates = [
    eo.signing_date ? { label: "Signed", date: eo.signing_date } : null,
    eo.publication_date
      ? { label: "Published in Federal Register", date: eo.publication_date }
      : null,
  ].filter((d): d is { label: string; date: string } => Boolean(d));

  return (
    <DetailPage
      typeLabel="Executive order"
      identifier={`E.O. ${eo.eo_number}`}
      title={eo.title}
      summary={deriveExecutiveOrderSummary(eo)}
      status={{ kind: eo.status_kind, label: eo.status_label }}
      lastVerified={eo.ingested_at}
      officialSource={{
        label: "View on FederalRegister.gov",
        url: eo.html_url ?? "https://www.federalregister.gov",
      }}
      dataChip={<LiveChip />}
      itemKind="executive-order"
      itemId={eo.id}
      initialSaved={itemState.saved}
      initialTracked={itemState.tracked}
      plainEnglish={eo.ai_plain_english ?? undefined}
      officialSummary={eo.abstract}
      itemNoun="executive order"
      stages={EXECUTIVE_ORDER_STAGES}
      stageIndex={eo.stage_index}
      importantDates={importantDates}
      relatedItems={[]}
      sourceMethodology="Pulled live from the Federal Register. It does not publish a structured list of agencies directed to comply, so that isn't shown here — only what's actually sourced."
      sidebarExtra={
        <section aria-labelledby="citation-heading">
          <h2 id="citation-heading" className="font-display text-lg font-semibold text-ink">
            Federal Register citation
          </h2>
          <div className="mt-4 rounded-card border border-rule bg-surface p-5">
            {eo.citation && <p className="text-sm font-medium text-ink">{eo.citation}</p>}
            {eo.document_number && (
              <p className="mt-1 font-mono text-xs text-slate">
                Document {eo.document_number}
              </p>
            )}
          </div>
        </section>
      }
    />
  );
}
