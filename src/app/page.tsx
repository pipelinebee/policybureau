import Link from "next/link";
import type { Metadata } from "next";
import SearchInput from "@/components/ui/SearchInput";
import ItemCard, { type ItemCardData } from "@/components/ui/ItemCard";
import StatusChip from "@/components/ui/StatusChip";
import DaysRemainingChip from "@/components/ui/DaysRemainingChip";
import NewsletterForm from "@/components/ui/NewsletterForm";
import LiveChip from "@/components/data/LiveChip";
import { typeLabel } from "@/data/sample";
import { getLiveBills } from "@/data/live/bills";
import { getLiveRegulations, getTrendingRegulationTopics } from "@/data/live/regulations";
import { getLiveExecutiveOrders } from "@/data/live/executive-orders";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "The Policy Bureau",
  description:
    "Track federal legislation, regulations, and executive orders, explained in plain English.",
  alternates: { canonical: "/" },
};

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "We track official sources",
    body: "Every bill, rule, and order is pulled from the same official text Congress, agencies, and the White House publish.",
  },
  {
    step: "2",
    title: "We explain it in plain English",
    body: "Each item gets an AI-generated summary of its actual official text — what it does, why it matters, who's affected — kept visually separate from the verified facts, and labeled as AI-generated, not legal advice.",
  },
  {
    step: "3",
    title: "You follow what matters to you",
    body: "See where something sits in its real procedural sequence, and what happens next.",
  },
];

function daysUntil(dateString: string): number {
  const target = new Date(`${dateString}T12:00:00Z`);
  return Math.round((target.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

type HomeItem = ItemCardData & { id: string; lastUpdated: string; deadlineDate?: string | null };

export default async function HomePage() {
  const [liveBills, liveRegulations, liveExecutiveOrders, trendingTopics] = await Promise.all([
    getLiveBills({ limit: 40 }),
    getLiveRegulations({ limit: 40 }),
    getLiveExecutiveOrders({ limit: 25 }),
    getTrendingRegulationTopics(8),
  ]);

  const billItems: HomeItem[] = liveBills.map((bill) => ({
    kind: "bill",
    id: bill.id,
    identifier: bill.identifier,
    title: bill.title,
    summary: bill.summary,
    status: bill.status,
    href: bill.href,
    lastUpdated: bill.lastUpdated,
  }));
  const regulationItems: HomeItem[] = liveRegulations.map((reg) => ({
    kind: "regulation",
    id: reg.id,
    identifier: reg.identifier,
    title: reg.title,
    summary: reg.summary,
    status: reg.status,
    href: reg.href,
    lastUpdated: reg.lastUpdated,
    deadlineDate: reg.deadlineDate,
  }));
  const eoItems: HomeItem[] = liveExecutiveOrders.map((eo) => ({
    kind: "executive-order",
    id: eo.id,
    identifier: eo.identifier,
    title: eo.title,
    summary: eo.summary,
    status: eo.status,
    href: eo.href,
    lastUpdated: eo.lastUpdated,
  }));

  const allItems = [...billItems, ...regulationItems, ...eoItems];
  const byRecency = (a: HomeItem, b: HomeItem) =>
    a.lastUpdated < b.lastUpdated ? 1 : -1;

  const briefing = [...allItems].sort(byRecency).slice(0, 4);
  const recentlyUpdated = [...allItems].sort(byRecency).slice(0, 6);
  const legislationLane = billItems.slice(0, 3);
  const regulationsLane = regulationItems.slice(0, 3);
  const executiveOrdersLane = eoItems.slice(0, 3);
  const deadlines = regulationItems.filter((i) => i.status.kind === "deadline").slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-6 px-4 py-16 sm:px-6 sm:py-20">
          <h1 className="max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            Understand what Washington is doing, why it matters, and what
            happens next.
          </h1>
          <p className="max-w-xl text-base text-slate sm:text-lg">
            The Policy Bureau tracks federal legislation, regulations, and
            executive orders — and explains each one in plain English.
          </p>
          <SearchInput />
        </div>
      </section>

      <div className="mx-auto flex max-w-[1180px] flex-col gap-16 px-4 py-16 sm:px-6 sm:gap-20 sm:py-20">
        {/* What changed today */}
        <section aria-labelledby="briefing-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="briefing-heading" className="font-display text-2xl font-semibold text-ink">
              What changed today
            </h2>
            <p className="text-sm text-slate">Live from Congress.gov, Regulations.gov &amp; the Federal Register</p>
          </div>
          <ul className="mt-6 flex flex-col divide-y divide-rule rounded-card border border-rule bg-surface">
            {briefing.map((item) => (
              <li key={`${item.kind}-${item.id}`} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate">
                      {typeLabel(item.kind)}
                    </span>
                    <span className="font-mono text-xs text-slate">{item.identifier}</span>
                    <LiveChip />
                  </div>
                  <Link href={item.href} className="font-medium text-ink hover:text-bureau">
                    {item.title}
                  </Link>
                </div>
                <StatusChip status={item.status} />
              </li>
            ))}
          </ul>
        </section>

        {/* Three lanes */}
        <div className="flex flex-col gap-14">
          <LaneSection title="Legislation" viewAllHref="/legislation" items={legislationLane} />
          <LaneSection title="Regulations" viewAllHref="/regulations" items={regulationsLane} />
          <LaneSection
            title="Executive orders"
            viewAllHref="/executive-orders"
            items={executiveOrdersLane}
          />
        </div>

        {/* Trending topics + deadlines approaching */}
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr]">
          <section aria-labelledby="trending-heading">
            <h2 id="trending-heading" className="font-display text-2xl font-semibold text-ink">
              Trending regulation topics
            </h2>
            <p className="mt-1 text-xs text-slate">From live Regulations.gov subject tags</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {trendingTopics.map(({ topic, count }) => (
                <li key={topic}>
                  <Link
                    href="/regulations"
                    className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-3.5 py-1.5 text-sm font-medium text-ink transition-colors hover:border-bureau hover:text-bureau"
                  >
                    {topic}
                    <span className="text-xs text-slate">{count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="deadlines-heading">
            <h2 id="deadlines-heading" className="font-display text-2xl font-semibold text-ink">
              Deadlines approaching
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {deadlines.map((item) => (
                <li
                  key={`${item.kind}-${item.id}`}
                  className="flex flex-col gap-2 rounded-card border border-rule bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate">
                        {typeLabel(item.kind)}
                      </span>
                      <span className="font-mono text-xs text-slate">{item.identifier}</span>
                    </div>
                    <Link href={item.href} className="font-medium text-ink hover:text-bureau">
                      {item.title}
                    </Link>
                  </div>
                  {item.deadlineDate && (
                    <DaysRemainingChip days={daysUntil(item.deadlineDate)} />
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Recently updated */}
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading" className="font-display text-2xl font-semibold text-ink">
            Recently updated
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentlyUpdated.map((item) => (
              <ItemCard key={`${item.kind}-${item.id}`} item={item} dataChip={<LiveChip />} />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-it-works-heading">
          <h2 id="how-it-works-heading" className="font-display text-2xl font-semibold text-ink">
            How it works
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="rounded-card border border-rule bg-surface p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bureau font-mono text-sm font-semibold text-white">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section
          aria-labelledby="newsletter-heading"
          className="rounded-card border border-rule bg-lilac p-6 sm:p-10"
        >
          <div className="max-w-xl">
            <h2 id="newsletter-heading" className="font-display text-2xl font-semibold text-ink">
              Get the weekly briefing
            </h2>
            <p className="mt-2 text-sm text-slate">
              A once-a-week email summarizing what moved in Congress, federal
              agencies, and the White House. No spam, unsubscribe anytime.
            </p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

function LaneSection({
  title,
  viewAllHref,
  items,
}: {
  title: string;
  viewAllHref: string;
  items: HomeItem[];
}) {
  return (
    <section aria-labelledby={`lane-${title}`}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id={`lane-${title}`} className="font-display text-2xl font-semibold text-ink">
          {title}
        </h2>
        <Link href={viewAllHref} className="text-sm font-medium text-bureau hover:text-bureau-hover">
          View all →
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.length === 0 ? (
          <p className="text-sm text-slate">Nothing to show right now.</p>
        ) : (
          items.map((item) => (
            <ItemCard key={`${item.kind}-${item.id}`} item={item} dataChip={<LiveChip />} />
          ))
        )}
      </div>
    </section>
  );
}
