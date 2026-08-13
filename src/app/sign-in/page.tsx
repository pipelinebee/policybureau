import type { Metadata } from "next";
import Link from "next/link";
import { signIn } from "@/lib/actions/auth";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to The Policy Bureau.",
  alternates: { canonical: "/sign-in" },
};

export default async function SignInPage(props: PageProps<"/sign-in">) {
  const searchParams = await props.searchParams;
  const error = typeof searchParams.error === "string" ? searchParams.error : null;
  const next = typeof searchParams.next === "string" ? searchParams.next : "/account";

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="font-display text-3xl font-semibold text-ink">Sign in</h1>
      <p className="mt-2 text-sm text-slate">
        Sign in to save items and track updates.
      </p>

      {error && (
        <p role="alert" className="mt-4 rounded-input bg-status-rose-tint px-3 py-2 text-sm text-status-rose">
          {error}
        </p>
      )}

      <form action={signIn} className="mt-6 flex flex-col gap-4">
        <input type="hidden" name="next" value={next} />
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-input border border-rule bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-bureau"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium text-ink">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-input border border-rule bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-bureau"
          />
        </div>
        <button
          type="submit"
          className="mt-2 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
        >
          Sign in
        </button>
      </form>

      <p className="mt-6 text-sm text-slate">
        No account?{" "}
        <Link href={`/sign-up?next=${encodeURIComponent(next)}`} className="font-medium text-bureau hover:text-bureau-hover">
          Sign up
        </Link>
      </p>
    </div>
  );
}
