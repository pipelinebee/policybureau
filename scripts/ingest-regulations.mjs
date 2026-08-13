// Usage: npm run ingest:regulations
// Requires REGULATIONS_GOV_API_KEY, SUPABASE_URL, SUPABASE_SECRET_KEY (see .env.local).

import { ingestRegulations } from "../src/lib/ingest/regulations.mjs";

const limitPerType = Number(process.env.INGEST_REGULATION_LIMIT ?? 15);

ingestRegulations({ limitPerType }).catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
