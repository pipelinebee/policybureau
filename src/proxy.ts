import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Refreshes the Supabase auth session cookie on every request. Renamed from
// "middleware" to "proxy" as of Next.js 16 — same mechanism.
export async function proxy(request: NextRequest) {
  // Canonicalize www -> apex domain (both are valid Vercel domains/certs;
  // this just picks one so links/SEO aren't split across two hosts).
  if (request.nextUrl.hostname === "www.policybureau.co") {
    const canonical = new URL(request.nextUrl);
    canonical.hostname = "policybureau.co";
    return NextResponse.redirect(canonical, 308);
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|mark.svg).*)"],
};
