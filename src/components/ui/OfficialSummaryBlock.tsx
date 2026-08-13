type OfficialSummaryBlockProps = {
  summary: string | null;
};

export default function OfficialSummaryBlock({ summary }: OfficialSummaryBlockProps) {
  return (
    <section
      aria-labelledby="official-summary-heading"
      className="rounded-card border border-rule bg-lilac/50 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="official-summary-heading" className="font-display text-lg font-semibold text-ink">
          Official summary
        </h2>
        <p className="text-xs text-slate">As published on Congress.gov. Not legal advice.</p>
      </div>
      <p className="mt-4 text-sm text-ink">
        {summary ??
          "No official summary has been published for this bill yet. Congress.gov typically adds one after committee action."}
      </p>
    </section>
  );
}
