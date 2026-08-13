import type { ReactNode } from "react";
import Link from "next/link";
import type { ImportantDate, PlainEnglish, RelatedItem, StatusInfo } from "@/data/sample/types";
import { resolveRelatedItem, typeLabel as feedTypeLabel, type ItemKind } from "@/data/sample";
import { formatDate, formatDateTime } from "@/lib/format";
import StatusChip from "@/components/ui/StatusChip";
import StageRail from "@/components/ui/StageRail";
import ActionBar from "@/components/ui/ActionBar";
import PlainEnglishBlock from "@/components/ui/PlainEnglishBlock";
import OfficialSummaryBlock from "@/components/ui/OfficialSummaryBlock";

type DetailPageProps = {
  typeLabel: string;
  identifier: string;
  title: string;
  summary: string;
  status: StatusInfo;
  lastVerified: string;
  officialSource: { label: string; url: string };
  dataChip: ReactNode;
  itemKind: ItemKind;
  itemId: string;
  initialSaved: boolean;
  initialTracked: boolean;
  /** Sample-data path: a fabricated four-part plain-English breakdown. */
  plainEnglish?: PlainEnglish;
  /** Live-data path: the real official summary text, or null if none published yet. */
  officialSummary?: string | null;
  /** Live-data path only: noun used in the "no summary published" fallback, e.g. "bill". */
  itemNoun?: string;
  stages: readonly string[];
  stageIndex: number;
  importantDates: ImportantDate[];
  relatedItems: RelatedItem[];
  sidebarExtra: ReactNode;
  extraCta?: ReactNode;
  sourceMethodology: string;
};

export default function DetailPage({
  typeLabel,
  identifier,
  title,
  summary,
  status,
  lastVerified,
  officialSource,
  dataChip,
  itemKind,
  itemId,
  initialSaved,
  initialTracked,
  plainEnglish,
  officialSummary,
  itemNoun = "item",
  stages,
  stageIndex,
  importantDates,
  relatedItems,
  sidebarExtra,
  extraCta,
  sourceMethodology,
}: DetailPageProps) {
  const resolvedRelated = relatedItems
    .map(resolveRelatedItem)
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <article>
      <div className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-[1180px] px-4 py-10 sm:px-6 sm:py-12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate">
              {typeLabel}
            </span>
            <span className="font-mono text-xs text-slate">{identifier}</span>
            {dataChip}
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {title}
          </h1>

          <p className="mt-3 max-w-2xl text-base text-slate sm:text-lg">{summary}</p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <StatusChip status={status} />
            <span className="text-xs text-slate">
              Last verified {formatDateTime(lastVerified)}
            </span>
          </div>

          <div className="mt-6">
            <ActionBar
              title={title}
              officialSourceLabel={officialSource.label}
              officialSourceUrl={officialSource.url}
              itemKind={itemKind}
              itemId={itemId}
              initialSaved={initialSaved}
              initialTracked={initialTracked}
            />
          </div>

          {extraCta && <div className="mt-4">{extraCta}</div>}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-10">
          {plainEnglish ? (
            <PlainEnglishBlock content={plainEnglish} />
          ) : (
            <OfficialSummaryBlock
              summary={officialSummary ?? null}
              sourceName={officialSource.label.replace(/^View on /, "")}
              itemLabel={itemNoun}
            />
          )}

          <section aria-labelledby="important-dates-heading">
            <h2 id="important-dates-heading" className="font-display text-xl font-semibold text-ink">
              Important dates
            </h2>
            <ul className="mt-4 flex flex-col divide-y divide-rule rounded-card border border-rule bg-surface">
              {importantDates.map((date) => (
                <li
                  key={`${date.label}-${date.date}`}
                  className="flex items-center justify-between gap-4 p-4"
                >
                  <span className="text-sm text-ink">{date.label}</span>
                  <span className="font-mono text-sm text-slate">{formatDate(date.date)}</span>
                </li>
              ))}
            </ul>
          </section>

          {resolvedRelated.length > 0 && (
            <section aria-labelledby="related-heading">
              <h2 id="related-heading" className="font-display text-xl font-semibold text-ink">
                Related items
              </h2>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {resolvedRelated.map((related) => (
                  <li key={`${related.kind}-${related.id}`}>
                    <Link
                      href={related.href}
                      className="block rounded-card border border-rule bg-surface p-4 transition-colors hover:border-bureau"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wide text-slate">
                          {feedTypeLabel(related.kind)}
                        </span>
                        <span className="font-mono text-xs text-slate">{related.identifier}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-ink">{related.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="sources-heading">
            <h2 id="sources-heading" className="font-display text-xl font-semibold text-ink">
              Official links &amp; sources
            </h2>
            <div className="mt-4 rounded-card border border-rule bg-surface p-5">
              <a
                href={officialSource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-bureau hover:text-bureau-hover"
              >
                {officialSource.label} ↗
              </a>
              <p className="mt-3 text-sm text-slate">{sourceMethodology}</p>
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-8">
          <section aria-labelledby="stage-rail-heading">
            <h2 id="stage-rail-heading" className="font-display text-lg font-semibold text-ink">
              Where this stands
            </h2>
            <div className="mt-4 rounded-card border border-rule bg-surface p-5">
              <StageRail stages={stages} currentIndex={stageIndex} />
            </div>
          </section>

          {sidebarExtra}
        </aside>
      </div>
    </article>
  );
}
