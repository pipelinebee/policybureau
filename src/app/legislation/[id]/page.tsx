import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bills, getBill, getSponsor, getCommittee } from "@/data/sample";
import { BILL_STAGES } from "@/data/sample/types";
import DetailPage from "@/components/detail/DetailPage";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return bills.map((bill) => ({ id: bill.id }));
}

export async function generateMetadata(
  props: PageProps<"/legislation/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const bill = getBill(id);
  if (!bill) return {};
  return {
    title: `${bill.billNumber}: ${bill.title}`,
    description: bill.summary,
    alternates: { canonical: `/legislation/${bill.id}` },
  };
}

export default async function BillPage(props: PageProps<"/legislation/[id]">) {
  const { id } = await props.params;
  const bill = getBill(id);
  if (!bill) notFound();

  const sponsor = getSponsor(bill.sponsorId);
  const committeeList = bill.committeeIds
    .map(getCommittee)
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <DetailPage
      typeLabel="Legislation"
      identifier={bill.billNumber}
      title={bill.title}
      summary={bill.summary}
      status={bill.status}
      lastVerified={bill.lastVerified}
      officialSource={bill.officialSource}
      plainEnglish={bill.plainEnglish}
      stages={BILL_STAGES}
      stageIndex={bill.stageIndex}
      importantDates={bill.importantDates}
      relatedItems={bill.relatedItems}
      sourceMethodology={bill.sourceMethodology}
      sidebarExtra={
        <section aria-labelledby="sponsor-heading">
          <h2 id="sponsor-heading" className="font-display text-lg font-semibold text-ink">
            Sponsor &amp; committees
          </h2>
          <div className="mt-4 rounded-card border border-rule bg-surface p-5">
            {sponsor && (
              <div>
                <p className="text-sm font-medium text-ink">
                  {sponsor.role} {sponsor.name}
                </p>
                <p className="text-xs text-slate">
                  {sponsor.chamber} · {sponsor.state}
                </p>
              </div>
            )}
            <p className="mt-3 text-xs text-slate">
              {bill.cosponsorCount} cosponsors as of {formatDate(bill.lastActionDate)}
            </p>
            {committeeList.length > 0 && (
              <div className="mt-4 border-t border-rule pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                  Committees
                </p>
                <ul className="mt-2 flex flex-col gap-1.5">
                  {committeeList.map((committee) => (
                    <li key={committee.id} className="text-sm text-ink">
                      {committee.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      }
    />
  );
}
