import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLiveRegulation, deriveRegulationSummary } from "@/data/live/regulations";
import { REGULATION_STAGES } from "@/data/sample/types";
import DetailPage from "@/components/detail/DetailPage";
import DaysRemainingChip from "@/components/ui/DaysRemainingChip";
import LiveChip from "@/components/data/LiveChip";
import { getItemState } from "@/data/live/user-items";
import { formatDate } from "@/lib/format";

// Not cached: this page renders per-user Save/Track state.

function daysUntil(dateString: string): number {
  const target = new Date(`${dateString}T12:00:00Z`);
  return Math.round((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export async function generateMetadata(
  props: PageProps<"/regulations/[id]">
): Promise<Metadata> {
  const { id } = await props.params;
  const regulation = await getLiveRegulation(id);
  if (!regulation) return {};
  return {
    title: `${regulation.docket_id ?? regulation.id}: ${regulation.title}`,
    description: deriveRegulationSummary(regulation),
    alternates: { canonical: `/regulations/${regulation.id}` },
  };
}

export default async function RegulationPage(props: PageProps<"/regulations/[id]">) {
  const { id } = await props.params;
  const regulation = await getLiveRegulation(id);
  if (!regulation) notFound();
  const itemState = await getItemState("regulation", regulation.id);

  const importantDates = [
    regulation.posted_date ? { label: "Posted", date: regulation.posted_date } : null,
    regulation.comment_start_date
      ? { label: "Comment period opened", date: regulation.comment_start_date }
      : null,
    regulation.comment_end_date
      ? { label: "Comment period closes", date: regulation.comment_end_date }
      : null,
    regulation.effective_date
      ? { label: "Effective", date: regulation.effective_date }
      : null,
  ].filter((d): d is { label: string; date: string } => Boolean(d));

  return (
    <DetailPage
      typeLabel="Regulation"
      identifier={regulation.docket_id ?? regulation.id}
      title={regulation.title}
      summary={deriveRegulationSummary(regulation)}
      status={{ kind: regulation.status_kind, label: regulation.status_label }}
      lastVerified={regulation.ingested_at}
      officialSource={{
        label: "View on Regulations.gov",
        url: regulation.regulations_gov_url ?? "https://www.regulations.gov",
      }}
      dataChip={<LiveChip />}
      itemKind="regulation"
      itemId={regulation.id}
      initialSaved={itemState.saved}
      initialTracked={itemState.tracked}
      plainEnglish={regulation.ai_plain_english ?? undefined}
      officialSummary={regulation.abstract}
      itemNoun="regulation"
      stages={REGULATION_STAGES}
      stageIndex={regulation.stage_index}
      importantDates={importantDates}
      relatedItems={[]}
      sourceMethodology="Pulled live from Regulations.gov. Stage/status are inferred from document type and comment-period fields and may lag the official record by a few hours."
      extraCta={
        regulation.open_for_comment && regulation.comment_end_date ? (
          <div className="flex flex-col gap-3 rounded-card border border-rule bg-status-amber-tint p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-ink">
                Comment period closes {formatDate(regulation.comment_end_date)}
              </p>
              {regulation.docket_id && (
                <p className="text-xs text-slate">Docket {regulation.docket_id}</p>
              )}
            </div>
            <div className="flex items-center gap-3">
              <DaysRemainingChip days={daysUntil(regulation.comment_end_date)} />
              <a
                href={regulation.regulations_gov_url ?? "https://www.regulations.gov"}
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
            {regulation.agency_id && (
              <p className="text-sm font-medium text-ink">{regulation.agency_id}</p>
            )}
            {regulation.docket_id && (
              <p className="mt-1 font-mono text-xs text-slate">
                Docket {regulation.docket_id}
              </p>
            )}
            {regulation.fr_doc_num && (
              <p className="font-mono text-xs text-slate">FR Doc {regulation.fr_doc_num}</p>
            )}
            {regulation.topics && regulation.topics.length > 0 && (
              <div className="mt-4 border-t border-rule pt-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate">
                  Topics
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {regulation.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full border border-rule bg-lilac px-2 py-0.5 text-xs text-ink"
                    >
                      {topic}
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
