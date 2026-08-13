"use client";

import { useState, useSyncExternalStore } from "react";

const STORAGE_KEY = "policy-bureau-data-source-banner-dismissed";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) === "1";
}

function getServerSnapshot() {
  return false;
}

export default function DataSourceBanner() {
  const dismissedInStorage = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [dismissedLocally, setDismissedLocally] = useState(false);

  if (dismissedInStorage || dismissedLocally) return null;

  return (
    <div className="border-b border-rule bg-lilac">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-4 px-4 py-2 text-sm text-ink sm:px-6">
        <p>
          <strong className="font-semibold">All data is live</strong> — pulled
          directly from Congress.gov, Regulations.gov, and the Federal
          Register. Stage and status are inferred from official records and
          may lag by a few hours.
        </p>
        <button
          type="button"
          onClick={() => {
            window.localStorage.setItem(STORAGE_KEY, "1");
            setDismissedLocally(true);
          }}
          className="shrink-0 rounded-sm px-2 py-1 text-xs font-medium text-slate transition-colors hover:text-bureau"
          aria-label="Dismiss data source notice"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
