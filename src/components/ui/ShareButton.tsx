"use client";

import { useState } from "react";

type ShareButtonProps = {
  title: string;
};

export default function ShareButton({ title }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // Fall through to clipboard copy if the share sheet is dismissed or unsupported.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied; nothing further to do in Stage 1.
    }
  }

  return (
    <button
      type="button"
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 rounded-input border border-rule bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-bureau hover:text-bureau"
    >
      {copied ? "Link copied" : "Share"}
    </button>
  );
}
