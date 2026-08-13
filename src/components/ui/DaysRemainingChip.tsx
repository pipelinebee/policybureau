type DaysRemainingChipProps = {
  days: number;
};

export default function DaysRemainingChip({ days }: DaysRemainingChipProps) {
  const label =
    days <= 0
      ? "Due today"
      : days === 1
        ? "1 day left"
        : `${days} days left`;

  return (
    <span className="inline-flex items-center rounded-full bg-status-amber-tint px-2.5 py-1 text-xs font-semibold text-status-amber">
      {label}
    </span>
  );
}
