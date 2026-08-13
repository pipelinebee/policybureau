import type { PlainEnglish } from "@/data/sample/types";

type PlainEnglishBlockProps = {
  content: PlainEnglish;
};

export default function PlainEnglishBlock({ content }: PlainEnglishBlockProps) {
  return (
    <section
      aria-labelledby="plain-english-heading"
      className="rounded-card border border-rule bg-lilac/50 p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="plain-english-heading" className="font-display text-lg font-semibold text-ink">
          Plain-English explanation
        </h2>
        <p className="text-xs text-slate">
          Generated from the official text. Not legal advice.
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-5">
        <div>
          <h3 className="text-sm font-semibold text-ink">What it does</h3>
          <ul className="mt-2 flex flex-col gap-1.5 text-sm text-ink">
            {content.whatItDoes.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="text-bureau">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Why it matters</h3>
          <ul className="mt-2 flex flex-col gap-1.5 text-sm text-ink">
            {content.whyItMatters.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="text-bureau">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">Who is affected</h3>
          <ul className="mt-2 flex flex-col gap-1.5 text-sm text-ink">
            {content.whoIsAffected.map((point) => (
              <li key={point} className="flex gap-2">
                <span aria-hidden="true" className="text-bureau">
                  •
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-ink">What happens next</h3>
          <p className="mt-2 text-sm text-ink">{content.whatHappensNext}</p>
        </div>
      </div>
    </section>
  );
}
