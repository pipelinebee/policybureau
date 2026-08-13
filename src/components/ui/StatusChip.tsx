import type { StatusInfo } from "@/data/sample/types";

const KIND_CLASSES: Record<StatusInfo["kind"], string> = {
  new: "text-status-blue bg-status-blue-tint",
  open: "text-status-teal bg-status-teal-tint",
  deadline: "text-status-amber bg-status-amber-tint",
  closed: "text-status-rose bg-status-rose-tint",
  active: "text-bureau bg-lilac",
};

type StatusChipProps = {
  status: StatusInfo;
  className?: string;
};

export default function StatusChip({ status, className }: StatusChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${KIND_CLASSES[status.kind]} ${className ?? ""}`}
    >
      {status.label}
    </span>
  );
}
