import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { regulations, getRegulation, getAgency } from "@/data/sample";
import { REGULATION_STAGES } from "@/data/sample/types";
import { daysUntil } from "@/data/sample";
import DetailPage from "@/components/detail/DetailPage";
import DaysRemainingChip from "@/components/ui/DaysRemainingChip";
import SampleChip from "@/components/data/SampleChip";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return regulations.map((regulation) => ({ id: regulation.id }));
}

export async function generateMetadata(
  props: PageProps<"/regulations/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const regulation = getRegulation(id);
  if (!regulation) return {};
  return {
    title: `${regulation.rin}: ${regulation.title}`,
    description: regulation.summary,
    alternates: { canonical: `/regulations/${regulation.id}` },
  };
}

export default async function RegulationPage(props: PageProps<"/regulations/[id]">) {
  const { id } = await props.params;
  const regulation = getRegulation(id);
  if (!regulation) notFound();

  const agency = getAgency(regulation.agencyId);
  const commentOpen = regulation.commentDeadline && daysUntil(regulation.commentDeadline) >= 0;

  return (
    <DetailPage
      typeLabel="Regulation"
      identifier={regulation.rin}
      title={regulation.title}
      summary={regulation.summary}
      status={regulation.status}
      lastVerified={regulation.lastVerified}
      officialSource={regulation.officialSource}
      dataChip={<SampleChip />}
      plainEnglish={regulation.plainEnglish}
      stages={REGULATION_STAGES}
      stageIndex={regulation.stageIndex}
      importantDates={regulation.importantDates}
      relatedItems={regulation.relatedItems}
      sourceMethodology={regulation.sourceMethodology}
      extraCta={
        regulation.commentDeadline && commentOpen ? (
          <div className="flex flex-col gap-3 rounded-card border border-rule bg-status-amber-tint p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">
                Comment period closes {formatDate(regulation.commentDeadline)}
              </p>
              <p className="text-xs text-slate">Docket {regulation.docketId}</p>
            </div>
            <div className="flex items-center gap-3">
              <DaysRemainingChip days={daysUntil(regulation.commentDeadline)} />
              <a
                href={regulation.commentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
              >
                Comment on Regulations.gov
              </a>
            </div>
          </div>
        ) : undefined
      }
      sidebarExtra={
        <section aria-labelledby="agency-heading">
          <h2 id="agency-heading" className="font-display text-lg font-semibold text-ink">
            Issuing agency
          </h2>
          <div className="mt-4 rounded-card border border-rule bg-surface p-5">
            {agency && <p className="text-sm font-medium text-ink">{agency.name}</p>}
            <p className="mt-1 font-mono text-xs text-slate">RIN {regulation.rin}</p>
            <p className="font-mono text-xs text-slate">Docket {regulation.docketId}</p>
          </div>
        </section>
      }
    />
  );
}
