import type { Metadata } from "next";
import Link from "next/link";
import { signUp } from "@/lib/actions/auth";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a Policy Bureau account.",
  alternates: { canonical: "/sign-up" },
};

export default async function SignUpPage(props: PageProps<"/sign-up">) {
  const searchParams = await props.searchParams;
  const error = typeof searchParams.error === "string" ? searchParams.error : null;
  const confirm = searchParams.confirm === "1";
  const next = typeof searchParams.next === "string" ? searchParams.next : "/account";

  if (confirm) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:px-6 sm:py-20">
        <h1 className="font-display text-3xl font-semibold text-ink">Check your email</h1>
        <p className="mt-3 text-sm text-slate">
          We sent a confirmation link to finish creating your account. Once
          confirmed, come back and sign in.
        </p>
        <Link
          href="/sign-in"
          className="mt-6 inline-flex items-center gap-1.5 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
        >
          Go to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 sm:py-20">
      <h1 className="font-display text-3xl font-semibold text-ink">Sign up</h1>
      <p className="mt-2 text-sm text-slate">
        Create an account to save items and track updates.
      </p>

      {error && (
        <p role="alert" className="mt-4 rounded-input bg-status-rose-tint px-3 py-2 text-sm text-status-rose">
          {error}
        </p>
      )}

      <form action={signUp} className="mt-6 flex flex-col gap-4">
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
            minLength={6}
            autoComplete="new-password"
            className="w-full rounded-input border border-rule bg-surface px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-bureau"
          />
        </div>
        <button
          type="submit"
          className="mt-2 rounded-input bg-bureau px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-bureau-hover"
        >
          Sign up
        </button>
      </form>

      <p className="mt-6 text-sm text-slate">
        Already have an account?{" "}
        <Link href={`/sign-in?next=${encodeURIComponent(next)}`} className="font-medium text-bureau hover:text-bureau-hover">
          Sign in
        </Link>
      </p>
    </div>
  );
}
