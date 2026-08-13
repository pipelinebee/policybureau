// Shared ingestion logic for pulling proposed and final rules from the
// Regulations.gov API and upserting them into Supabase.
import { createClient } from "@supabase/supabase-js";
import { fetchRegulationFullText } from "./full-text.mjs";
import { generatePlainEnglishSummary } from "./summarize.mjs";

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function daysAgo(dateString) {
  if (!dateString) return Infinity;
  const diffMs = Date.now() - new Date(dateString).getTime();
  return diffMs / (1000 * 60 * 60 * 24);
}

function daysUntil(dateString) {
  if (!dateString) return -Infinity;
  const diffMs = new Date(dateString).getTime() - Date.now();
  return diffMs / (1000 * 60 * 60 * 24);
}

function classifyProposedRule(attrs) {
  const stageIndex = attrs.commentStartDate ? 1 : 0;
  if (attrs.openForComment) {
    if (daysUntil(attrs.commentEndDate) <= 7) {
      return { stageIndex, kind: "deadline", label: "Comment period closing soon" };
    }
    return { stageIndex, kind: "open", label: "Comment period open" };
  }
  if (daysAgo(attrs.postedDate) <= 14) {
    return { stageIndex, kind: "new", label: "Newly proposed" };
  }
  return { stageIndex, kind: "active", label: "Proposed rule" };
}

function classifyFinalRule(attrs, effectiveDate) {
  const isEffective = effectiveDate && daysAgo(effectiveDate) >= 0;
  const stageIndex = isEffective ? 3 : 2;
  if (daysAgo(attrs.postedDate) <= 14) {
    return { stageIndex, kind: "new", label: "Newly finalized" };
  }
  return {
    stageIndex,
    kind: "active",
    label: isEffective ? "In effect" : "Final rule issued",
  };
}

/**
 * @param {{ limitPerType?: number, log?: (msg: string) => void }} [options]
 * @returns {Promise<{ count: number }>}
 */
export async function ingestRegulations({ limitPerType = 15, log = console.log } = {}) {
  const API_KEY = process.env.REGULATIONS_GOV_API_KEY;
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

  if (!API_KEY || !SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    throw new Error(
      "Missing REGULATIONS_GOV_API_KEY, SUPABASE_URL, or SUPABASE_SECRET_KEY."
    );
  }
  if (!ANTHROPIC_API_KEY) {
    log("Warning: ANTHROPIC_API_KEY not set — skipping plain-English summary generation.");
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: { persistSession: false },
  });

  async function regsFetch(path) {
    const res = await fetch(`https://api.regulations.gov/v4${path}`, {
      headers: { "X-Api-Key": API_KEY },
    });
    if (!res.ok) {
      throw new Error(`Regulations.gov ${path} → ${res.status}`);
    }
    return res.json();
  }

  const rows = [];

  for (const documentType of ["Proposed Rule", "Rule"]) {
    log(`Fetching ${limitPerType} "${documentType}" documents...`);
    const list = await regsFetch(
      `/documents?filter%5BdocumentType%5D=${encodeURIComponent(documentType)}` +
        `&page%5Bsize%5D=${limitPerType}&sort=-postedDate`
    );
    const docs = list.data ?? [];

    for (const doc of docs) {
      let attrs = doc.attributes;
      try {
        const detail = await regsFetch(`/documents/${doc.id}`);
        attrs = { ...attrs, ...detail.data.attributes };
      } catch (err) {
        log(`  skip detail for ${doc.id}: ${err.message}`);
      }
      await sleep(100);

      const classification =
        documentType === "Proposed Rule"
          ? classifyProposedRule(attrs)
          : classifyFinalRule(attrs, attrs.effectiveDate);

      let aiSummaryFields = {};
      if (ANTHROPIC_API_KEY) {
        const { data: existing } = await supabase
          .from("regulations")
          .select("ai_plain_english")
          .eq("id", doc.id)
          .maybeSingle();

        if (!existing?.ai_plain_english) {
          try {
            const fullText = await fetchRegulationFullText(attrs.fileFormats);
            const aiSummary = await generatePlainEnglishSummary({
              title: attrs.title,
              fullText,
              apiKey: ANTHROPIC_API_KEY,
            });
            if (aiSummary) {
              aiSummaryFields = {
                ai_plain_english: aiSummary,
                ai_summary_generated_at: new Date().toISOString(),
              };
              log(`    generated plain-English summary for ${doc.id}`);
            }
          } catch (err) {
            log(`    summary generation failed for ${doc.id}: ${err.message}`);
          }
        }
      }

      rows.push({
        id: doc.id,
        docket_id: attrs.docketId ?? null,
        agency_id: attrs.agencyId ?? null,
        document_type: documentType,
        title: attrs.title,
        abstract: attrs.docAbstract ?? null,
        posted_date: attrs.postedDate ?? null,
        comment_start_date: attrs.commentStartDate ?? null,
        comment_end_date: attrs.commentEndDate ?? null,
        open_for_comment: Boolean(attrs.openForComment),
        effective_date: attrs.effectiveDate ?? null,
        fr_doc_num: attrs.frDocNum ?? null,
        citation: attrs.frVolNum ?? null,
        topics: attrs.topics ?? null,
        stage_index: classification.stageIndex,
        status_kind: classification.kind,
        status_label: classification.label,
        regulations_gov_url: `https://www.regulations.gov/document/${doc.id}`,
        ingested_at: new Date().toISOString(),
        ...aiSummaryFields,
      });

      log(`  ${doc.id} — ${(attrs.title ?? "").slice(0, 60)}`);
    }
  }

  log(`Upserting ${rows.length} regulations into Supabase...`);
  const { error } = await supabase
    .from("regulations")
    .upsert(rows, { onConflict: "id" });
  if (error) {
    throw new Error(`Upsert failed: ${error.message}`);
  }
  log("Done.");
  return { count: rows.length };
}
