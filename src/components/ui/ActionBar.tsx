import ShareButton from "./ShareButton";

type ActionBarProps = {
  title: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
};

const INERT_TOOLTIP = "Available when you create an account";

export default function ActionBar({
  title,
  officialSourceLabel,
  officialSourceUrl,
}: ActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <span className="group relative inline-block">
        <button
          type="button"
          aria-disabled="true"
          aria-describedby="action-tooltip-save"
          className="inline-flex items-center gap-1.5 rounded-input border border-rule bg-surface px-3.5 py-2 text-sm font-medium text-slate"
        >
          Save
        </button>
        <span
          id="action-tooltip-save"
          role="tooltip"
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-max max-w-[200px] -translate-x-1/2 rounded-input bg-ink px-2.5 py-1.5 text-xs text-parchment opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          {INERT_TOOLTIP}
        </span>
      </span>

      <span className="group relative inline-block">
        <button
          type="button"
          aria-disabled="true"
          aria-describedby="action-tooltip-track"
          className="inline-flex items-center gap-1.5 rounded-input border border-rule bg-surface px-3.5 py-2 text-sm font-medium text-slate"
        >
          Track updates
        </button>
        <span
          id="action-tooltip-track"
          role="tooltip"
          className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-max max-w-[200px] -translate-x-1/2 rounded-input bg-ink px-2.5 py-1.5 text-xs text-parchment opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
        >
          {INERT_TOOLTIP}
        </span>
      </span>

      <ShareButton title={title} />

      <a
        href={officialSourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-input bg-bureau px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
      >
        {officialSourceLabel}
        <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M5 3h6v6M11 3L3 11"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </div>
  );
}
