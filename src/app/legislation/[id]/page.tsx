import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLiveBill, deriveBillSummary } from "@/data/live/bills";
import { BILL_STAGES } from "@/data/sample/types";
import DetailPage from "@/components/detail/DetailPage";
import LiveChip from "@/components/data/LiveChip";
import { getItemState } from "@/data/live/user-items";
import { formatDate } from "@/lib/format";

// Not cached: this page renders per-user Save/Track state.

export async function generateMetadata(
  props: PageProps<"/legislation/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const bill = await getLiveBill(id);
  if (!bill) return {};
  return {
    title: `${bill.bill_number}: ${bill.title}`,
    description: deriveBillSummary(bill),
    alternates: { canonical: `/legislation/${bill.id}` },
  };
}

export default async function BillPage(props: PageProps<"/legislation/[id]">) {
  const { id } = await props.params;
  const bill = await getLiveBill(id);
  if (!bill) notFound();
  const itemState = await getItemState("bill", bill.id);

  const importantDates = [
    bill.introduced_date ? { label: "Introduced", date: bill.introduced_date } : null,
    bill.latest_action_date && bill.latest_action_text
      ? { label: bill.latest_action_text, date: bill.latest_action_date }
      : null,
  ].filter((d): d is { label: string; date: string } => Boolean(d));

  return (
    <DetailPage
      typeLabel="Legislation"
      identifier={bill.bill_number}
      title={bill.title}
      summary={deriveBillSummary(bill)}
      status={{ kind: bill.status_kind, label: bill.status_label }}
      lastVerified={bill.ingested_at}
      officialSource={{
        label: "View on Congress.gov",
        url: bill.congress_gov_url ?? "https://www.congress.gov",
      }}
      dataChip={<LiveChip />}
      itemKind="bill"
      itemId={bill.id}
      initialSaved={itemState.saved}
      initialTracked={itemState.tracked}
      plainEnglish={bill.ai_plain_english ?? undefined}
      officialSummary={bill.official_summary}
      itemNoun="bill"
      stages={BILL_STAGES}
      stageIndex={bill.stage_index}
      importantDates={importantDates}
      relatedItems={[]}
      sourceMethodology="Pulled live from Congress.gov. Stage/status are inferred from the bill's latest recorded action and may lag the official record by a few hours."
      sidebarExtra={
        <section aria-labelledby="sponsor-heading">
          <h2 id="sponsor-heading" className="font-display text-lg font-semibold text-ink">
            Sponsor
          </h2>
          <div className="mt-4 rounded-card border border-rule bg-surface p-5">
            {bill.sponsor_name ? (
              <div>
                <p className="text-sm font-medium text-ink">{bill.sponsor_name}</p>
                <p className="text-xs text-slate">
                  {[
                    bill.sponsor_party,
                    bill.sponsor_state,
                    bill.sponsor_district != null ? `District ${bill.sponsor_district}` : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            ) : (
              <p className="text-sm text-slate">Sponsor not available yet.</p>
            )}
            {bill.policy_area && (
              <div className="mt-4 border-t border-rule pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                  Policy area
                </p>
                <p className="mt-1 text-sm text-ink">{bill.policy_area}</p>
              </div>
            )}
            <div className="mt-4 border-t border-rule pt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                Data pulled
              </p>
              <p className="mt-1 font-mono text-xs text-slate">
                {formatDate(bill.ingested_at.slice(0, 10))}
              </p>
            </div>
          </div>
        </section>
      }
    />
  );
}
