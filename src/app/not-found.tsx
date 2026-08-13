import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-4 px-4 py-24 sm:px-6">
      <span className="inline-flex items-center rounded-full border border-rule bg-lilac px-3 py-1 text-xs font-semibold text-bureau">
        404
      </span>
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
        We couldn&rsquo;t find that page
      </h1>
      <p className="max-w-lg text-base text-slate">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-1.5 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
      >
        Back to homepage
      </Link>
    </div>
  );
}
