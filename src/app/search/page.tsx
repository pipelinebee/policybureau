import type { Metadata } from "next";
import Link from "next/link";
import StatusChip from "@/components/ui/StatusChip";
import LiveChip from "@/components/data/LiveChip";
import { typeLabel } from "@/data/sample";
import { searchAll } from "@/data/live/search";

export const metadata: Metadata = {
  title: "Search",
  robots: { index: false },
};

export default async function SearchPage(props: PageProps<"/search">) {
  const { q } = await props.searchParams;
  const query = typeof q === "string" ? q : "";
  const results = query ? await searchAll(query) : [];

  return (
    <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6 sm:py-16">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate">Search</span>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {query ? (
          <>
            Results for &ldquo;{query}&rdquo;
          </>
        ) : (
          "Search"
        )}
      </h1>

      <form action="/search" method="GET" className="mt-6 flex max-w-xl gap-2">
        <label htmlFor="search-q" className="sr-only">
          Search bills, regulations, and executive orders
        </label>
        <input
          id="search-q"
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search bills, regulations, and executive orders…"
          className="min-w-0 flex-1 rounded-input border border-rule bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate focus:outline-none focus:border-bureau"
        />
        <button
          type="submit"
          className="shrink-0 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
        >
          Search
        </button>
      </form>

      {!query && (
        <p className="mt-8 text-sm text-slate">
          Search titles across live legislation, regulations, and executive orders.
        </p>
      )}

      {query && results.length === 0 && (
        <p className="mt-8 text-sm text-slate">
          No matches for &ldquo;{query}&rdquo; in current titles. Try a different
          word — this searches titles only for now.
        </p>
      )}

      {results.length > 0 && (
        <ul className="mt-8 flex flex-col divide-y divide-rule rounded-card border border-rule bg-surface">
          {results.map((item) => (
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
      )}
    </div>
  );
}
