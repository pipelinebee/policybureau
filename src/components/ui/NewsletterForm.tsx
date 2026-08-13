"use client";

import { useState, type FormEvent } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Enter a valid email address, like name@example.com.");
      return;
    }
    setError(null);
    setSubscribed(true);
  }

  if (subscribed) {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-card border border-rule bg-surface p-5"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          aria-hidden="true"
          className="shrink-0 text-bureau"
        >
          <circle cx="11" cy="11" r="10" stroke="currentColor" strokeWidth="1.4" />
          <path d="M6.5 11.3l3 3 6-6.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-sm text-ink">
          You&rsquo;re on the list. In Stage 1 this doesn&rsquo;t send anything — no
          message was actually sent.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
          className="w-full rounded-input border border-rule bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-slate focus:outline-none"
        />
        {error && (
          <p id="newsletter-error" role="alert" className="mt-1.5 text-xs text-status-rose">
            {error}
          </p>
        )}
      </div>
      <button
        type="submit"
        className="shrink-0 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
      >
        Sign up
      </button>
    </form>
  );
}
