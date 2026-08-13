"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "@/components/brand/Wordmark";
import { signOutAction } from "@/lib/actions/auth";
import { createClient } from "@/lib/supabase-auth/browser";

const NAV_LINKS = [
  { label: "Legislation", href: "/legislation" },
  { label: "Regulations", href: "/regulations" },
  { label: "Executive orders", href: "/executive-orders" },
  { label: "Issues", href: "/issues" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createClient();
    // Re-checked on every route change too: sign-in/out redirect via a
    // Server Action, which is a soft client-side navigation that doesn't
    // remount this layout-level component, so onAuthStateChange alone
    // (which only fires for auth calls the browser client itself makes)
    // won't see a session the server just set.
    supabase.auth.getUser().then(({ data }) => setUserEmail(data.user?.email ?? null));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-parchment/95 backdrop-blur supports-[backdrop-filter]:bg-parchment/80">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-4 sm:px-6">
        <Link href="/" className="rounded-sm" aria-label="The Policy Bureau home">
          <Wordmark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate transition-colors hover:text-bureau"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          {userEmail ? (
            <>
              <Link
                href="/account"
                className="text-sm font-medium text-slate transition-colors hover:text-bureau"
              >
                {userEmail}
              </Link>
              <form action={signOutAction}>
                <button
                  type="submit"
                  className="rounded-input border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-bureau hover:text-bureau"
                >
                  Sign out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/sign-in"
              className="rounded-input border border-rule bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-bureau hover:text-bureau"
            >
              Sign in
            </Link>
          )}
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-input border border-rule bg-surface text-ink sm:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Primary"
          className="border-t border-rule bg-parchment px-4 pb-4 sm:hidden"
        >
          <ul className="flex flex-col gap-1 pt-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-input px-2 py-2.5 text-base font-medium text-ink hover:bg-lilac"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-rule pt-3">
              {userEmail ? (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/account"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-input border border-rule bg-surface px-2 py-2.5 text-center text-base font-medium text-ink"
                  >
                    {userEmail}
                  </Link>
                  <form action={signOutAction}>
                    <button
                      type="submit"
                      className="w-full rounded-input border border-rule bg-surface px-2 py-2.5 text-center text-base font-medium text-ink"
                    >
                      Sign out
                    </button>
                  </form>
                </div>
              ) : (
                <Link
                  href="/sign-in"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-input border border-rule bg-surface px-2 py-2.5 text-center text-base font-medium text-ink"
                >
                  Sign in
                </Link>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
