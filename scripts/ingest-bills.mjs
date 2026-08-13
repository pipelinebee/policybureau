// Usage: npm run ingest:bills
// Requires CONGRESS_API_KEY, SUPABASE_URL, SUPABASE_SECRET_KEY (see .env.local).
// See src/lib/ingest/bills.mjs for the actual logic — this is also what the
// scheduled /api/cron/ingest-bills route calls.

import { ingestBills } from "../src/lib/ingest/bills.mjs";

const limit = Number(process.env.INGEST_BILL_LIMIT ?? 40);

ingestBills({ limit }).catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
