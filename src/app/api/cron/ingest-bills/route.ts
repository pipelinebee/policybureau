import { ingestBills } from "@/lib/ingest/bills.mjs";

// Scheduled by vercel.json's `crons` config. Vercel signs its own cron
// requests with this same secret automatically when CRON_SECRET is set as
// a project environment variable; any other caller must send it manually.
export async function GET(request: Request) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const { count } = await ingestBills({ limit: 40 });
    return Response.json({ ok: true, count, ranAt: new Date().toISOString() });
  } catch (err) {
    console.error("ingest-bills cron failed:", err);
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
