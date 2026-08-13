import Link from "next/link";
import type { FeedItem } from "@/data/sample";
import { typeLabel } from "@/data/sample";
import StatusChip from "./StatusChip";
import SampleChip from "@/components/data/SampleChip";

type ItemCardProps = {
  item: FeedItem;
};

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <article className="flex flex-col gap-3 rounded-card border border-rule bg-surface p-4 shadow-card transition-shadow hover:shadow-[0_2px_8px_rgba(25,19,32,0.08)] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate">
          {typeLabel(item.kind)}
        </span>
        <StatusChip status={item.status} />
      </div>

      <h3 className="font-display text-base font-semibold leading-snug text-ink">
        <Link href={item.href} className="hover:text-bureau">
          {item.title}
        </Link>
      </h3>

      <p className="text-sm text-slate">{item.summary}</p>

      <div className="mt-auto flex items-center gap-2 pt-1">
        <span className="font-mono text-xs text-slate">{item.identifier}</span>
        <SampleChip />
      </div>
    </article>
  );
}
