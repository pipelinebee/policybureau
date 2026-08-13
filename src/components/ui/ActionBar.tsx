"use client";

import { useState, useTransition } from "react";
import { useRouter, usePathname } from "next/navigation";
import ShareButton from "./ShareButton";
import { toggleSaved, toggleTracked } from "@/lib/actions/items";
import type { ItemKind } from "@/data/sample";

type ActionBarProps = {
  title: string;
  officialSourceLabel: string;
  officialSourceUrl: string;
  itemKind: ItemKind;
  itemId: string;
  initialSaved: boolean;
  initialTracked: boolean;
};

export default function ActionBar({
  title,
  officialSourceLabel,
  officialSourceUrl,
  itemKind,
  itemId,
  initialSaved,
  initialTracked,
}: ActionBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [saved, setSaved] = useState(initialSaved);
  const [tracked, setTracked] = useState(initialTracked);
  const [isPending, startTransition] = useTransition();

  function handleToggle(kind: "save" | "track") {
    startTransition(async () => {
      const result =
        kind === "save" ? await toggleSaved(itemKind, itemId) : await toggleTracked(itemKind, itemId);

      if (result.requiresSignIn) {
        router.push(`/sign-in?next=${encodeURIComponent(pathname)}`);
        return;
      }
      if (kind === "save") setSaved(result.active);
      else setTracked(result.active);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        disabled={isPending}
        onClick={() => handleToggle("save")}
        aria-pressed={saved}
        className={`inline-flex items-center gap-1.5 rounded-input border px-3.5 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${
          saved
            ? "border-bureau bg-lilac text-bureau"
            : "border-rule bg-surface text-ink hover:border-bureau"
        }`}
      >
        {saved ? "Saved" : "Save"}
      </button>

      <button
        type="button"
        disabled={isPending}
        onClick={() => handleToggle("track")}
        aria-pressed={tracked}
        className={`inline-flex items-center gap-1.5 rounded-input border px-3.5 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${
          tracked
            ? "border-bureau bg-lilac text-bureau"
            : "border-rule bg-surface text-ink hover:border-bureau"
        }`}
      >
        {tracked ? "Tracking" : "Track updates"}
      </button>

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
