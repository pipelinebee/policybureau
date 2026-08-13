import Link from "next/link";

type ComingSoonProps = {
  title: string;
  description: string;
};

export default function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-4 px-4 py-24 sm:px-6">
      <span className="inline-flex items-center rounded-full border border-rule bg-lilac px-3 py-1 text-xs font-semibold text-bureau">
        Coming in a later stage
      </span>
      <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{title}</h1>
      <p className="max-w-lg text-base text-slate">{description}</p>
      <Link
        href="/"
        className="mt-2 inline-flex items-center gap-1.5 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
      >
        Back to homepage
      </Link>
    </div>
  );
}
