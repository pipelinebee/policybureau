import { ingestExecutiveOrders } from "@/lib/ingest/executive-orders.mjs";

export async function GET(request: Request) {
  const auth = request.headers.get("authorization");
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const { count } = await ingestExecutiveOrders({ limit: 25 });
    return Response.json({ ok: true, count, ranAt: new Date().toISOString() });
  } catch (err) {
    console.error("ingest-executive-orders cron failed:", err);
    return Response.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
