import Mark from "./Mark";

type WordmarkProps = {
  className?: string;
};

export default function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-ink ${className ?? ""}`}>
      <Mark className="h-7 w-7 shrink-0 text-bureau" />
      <span className="font-display text-lg font-semibold tracking-tight">
        The Policy Bureau
      </span>
    </span>
  );
}
