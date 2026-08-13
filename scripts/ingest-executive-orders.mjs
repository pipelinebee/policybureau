// Usage: npm run ingest:eos
// Requires SUPABASE_URL, SUPABASE_SECRET_KEY (see .env.local). No API key
// needed for the Federal Register API itself.

import { ingestExecutiveOrders } from "../src/lib/ingest/executive-orders.mjs";

const limit = Number(process.env.INGEST_EO_LIMIT ?? 25);

ingestExecutiveOrders({ limit }).catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
