import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Auth-aware client: uses the publishable key + the visitor's session
// cookie, respects RLS. NOT the same as src/lib/supabase.ts (the
// server-only secret-key client used for all data reads/writes).
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component render — safe to ignore since
            // middleware refreshes the session on every request.
          }
        },
      },
    }
  );
}
