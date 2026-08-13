// Shared ingestion logic for pulling executive orders from the Federal
// Register API (no API key required) and upserting them into Supabase.
import { createClient } from "@supabase/supabase-js";
import { fetchExecutiveOrderFullText } from "./full-text.mjs";
import { generatePlainEnglishSummary } from "./summarize.mjs";

function daysAgo(dateString) {
  if (!dateString) return Infinity;
  const diffMs = Date.now() - new Date(`${dateString}T00:00:00Z`).getTime();
  return diffMs / (1000 * 60 * 60 * 24);
}

function classifyStatus(publicationDate) {
  if (daysAgo(publicationDate) <= 14) {
    return { kind: "new", label: "Newly published" };
  }
  return { kind: "active", label: "Published in Federal Register" };
}

/**
 * @param {{ limit?: number, log?: (msg: string) => void }} [options]
 * @returns {Promise<{ count: number }>}
 */
export async function ingestExecutiveOrders({ limit = 25, log = console.log } = {}) {
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

  if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_SECRET_KEY.");
  }
  if (!ANTHROPIC_API_KEY) {
    log("Warning: ANTHROPIC_API_KEY not set — skipping plain-English summary generation.");
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: { persistSession: false },
  });

  log(`Fetching ${limit} most recent executive orders from federalregister.gov...`);
  const listUrl =
    `https://www.federalregister.gov/api/v1/documents.json` +
    `?conditions%5Bpresidential_document_type%5D=executive_order` +
    `&conditions%5Btype%5D=PRESDOCU&order=newest&per_page=${limit}`;
  const listRes = await fetch(listUrl);
  if (!listRes.ok) {
    throw new Error(`Federal Register list → ${listRes.status}`);
  }
  const list = await listRes.json();
  const documents = list.results ?? [];
  log(`Got ${documents.length} executive orders. Fetching detail for each...`);

  const rows = [];
  for (const doc of documents) {
    let detail = null;
    try {
      const detailRes = await fetch(
        `https://www.federalregister.gov/api/v1/documents/${doc.document_number}.json`
      );
      if (detailRes.ok) detail = await detailRes.json();
    } catch (err) {
      log(`  skip detail for ${doc.document_number}: ${err.message}`);
    }

    const eoNumber = detail?.executive_order_number ?? null;
    if (!eoNumber) {
      log(`  skip ${doc.document_number}: no executive_order_number`);
      continue;
    }

    const publicationDate = detail?.publication_date ?? doc.publication_date ?? null;
    const status = classifyStatus(publicationDate);
    const id = `eo-${eoNumber}`;

    let aiSummaryFields = {};
    if (ANTHROPIC_API_KEY) {
      const { data: existing } = await supabase
        .from("executive_orders")
        .select("ai_plain_english")
        .eq("id", id)
        .maybeSingle();

      if (!existing?.ai_plain_english) {
        try {
          const fullText = await fetchExecutiveOrderFullText(detail?.raw_text_url);
          const aiSummary = await generatePlainEnglishSummary({
            title: doc.title,
            fullText,
            apiKey: ANTHROPIC_API_KEY,
          });
          if (aiSummary) {
            aiSummaryFields = {
              ai_plain_english: aiSummary,
              ai_summary_generated_at: new Date().toISOString(),
            };
            log(`    generated plain-English summary for E.O. ${eoNumber}`);
          }
        } catch (err) {
          log(`    summary generation failed for E.O. ${eoNumber}: ${err.message}`);
        }
      }
    }

    rows.push({
      id,
      eo_number: eoNumber,
      title: doc.title,
      abstract: detail?.abstract ?? null,
      signing_date: detail?.signing_date ?? null,
      publication_date: publicationDate,
      document_number: doc.document_number,
      citation: detail?.citation ?? null,
      html_url: doc.html_url,
      stage_index: publicationDate ? 1 : 0,
      status_kind: status.kind,
      status_label: status.label,
      ingested_at: new Date().toISOString(),
      ...aiSummaryFields,
    });

    log(`  E.O. ${eoNumber} — ${doc.title.slice(0, 60)}`);
  }

  log(`Upserting ${rows.length} executive orders into Supabase...`);
  const { error } = await supabase
    .from("executive_orders")
    .upsert(rows, { onConflict: "id" });
  if (error) {
    throw new Error(`Upsert failed: ${error.message}`);
  }
  log("Done.");
  return { count: rows.length };
}
