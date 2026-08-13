type StageRailProps = {
  stages: readonly string[];
  currentIndex: number;
};

export default function StageRail({ stages, currentIndex }: StageRailProps) {
  return (
    <ol className="flex flex-col gap-0">
      {stages.map((stage, index) => {
        const isComplete = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isLast = index === stages.length - 1;

        return (
          <li key={stage} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute left-[9px] top-5 h-full w-px ${
                  isComplete ? "bg-bureau" : "bg-rule"
                }`}
              />
            )}
            <span
              aria-hidden="true"
              className={`relative z-10 mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                isComplete
                  ? "bg-bureau"
                  : isCurrent
                    ? "bg-surface ring-2 ring-bureau"
                    : "bg-surface ring-1 ring-rule"
              }`}
            >
              {isComplete && (
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 6.2l2.2 2.2 4.8-5"
                    stroke="white"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
              {isCurrent && <span className="h-2 w-2 rounded-full bg-bureau" />}
            </span>
            <div className="pt-0.5">
              <p
                className={`text-sm font-medium ${
                  isComplete || isCurrent ? "text-ink" : "text-slate"
                }`}
                aria-current={isCurrent ? "step" : undefined}
              >
                {stage}
              </p>
              <p className="text-xs text-slate">
                {isComplete ? "Completed" : isCurrent ? "Current stage" : "Not yet reached"}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
