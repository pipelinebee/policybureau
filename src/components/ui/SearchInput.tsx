export default function SearchInput() {
  return (
    <form action="/search" method="GET" role="search" className="w-full max-w-xl">
      <label htmlFor="site-search" className="sr-only">
        Search bills, regulations, and executive orders
      </label>
      <div className="flex items-center gap-2 rounded-input border border-rule bg-surface p-1.5 shadow-card focus-within:border-bureau">
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className="ml-2 shrink-0 text-slate"
        >
          <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12.5 12.5L16 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <input
          id="site-search"
          type="search"
          name="q"
          placeholder="Search bills, regulations, and executive orders…"
          className="min-w-0 flex-1 bg-transparent px-1 py-2 text-sm text-ink placeholder:text-slate focus:outline-none"
        />
        <button
          type="submit"
          className="shrink-0 rounded-input bg-bureau px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
        >
          Search
        </button>
      </div>
      <p className="mt-2 text-xs text-slate">Searches titles across live legislation, regulations, and executive orders.</p>
    </form>
  );
}
