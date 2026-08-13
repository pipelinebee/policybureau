// Shared ingestion logic for pulling 119th Congress bills from the
// Congress.gov API and upserting them into the Supabase `bills` table.
// Used by both scripts/ingest-bills.mjs (manual/local runs) and
// src/app/api/cron/ingest-bills/route.ts (scheduled runs).
import { createClient } from "@supabase/supabase-js";
import { fetchBillFullText } from "./full-text.mjs";
import { generatePlainEnglishSummary } from "./summarize.mjs";

const CONGRESS = 119;

const BILL_TYPE_LABELS = {
  HR: "H.R.",
  S: "S.",
  HRES: "H.Res.",
  SRES: "S.Res.",
  HJRES: "H.J.Res.",
  SJRES: "S.J.Res.",
  HCONRES: "H.Con.Res.",
  SCONRES: "S.Con.Res.",
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function stripHtml(html) {
  if (!html) return null;
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function daysAgo(dateString) {
  if (!dateString) return Infinity;
  const diffMs = Date.now() - new Date(`${dateString}T00:00:00Z`).getTime();
  return diffMs / (1000 * 60 * 60 * 24);
}

function classifyStage(latestActionText) {
  const text = latestActionText ?? "";
  if (/became public law/i.test(text)) return 5;
  if (/presented to president|signed by president/i.test(text)) return 4;
  if (/passed (the )?(house|senate)|received in the (house|senate)/i.test(text))
    return 3;
  if (/committee/i.test(text)) return 1;
  return 0;
}

function classifyStatus(latestActionText, introducedDate, stageIndex) {
  const text = latestActionText ?? "";
  if (/vetoed/i.test(text)) return { kind: "closed", label: "Vetoed" };
  if (/failed/i.test(text)) return { kind: "closed", label: "Failed" };
  if (/withdrawn/i.test(text)) return { kind: "closed", label: "Withdrawn" };
  if (stageIndex === 5) return { kind: "active", label: "Became law" };
  if (daysAgo(introducedDate) <= 14)
    return { kind: "new", label: "Newly introduced" };
  const stageLabels = [
    "Introduced",
    "In committee",
    "Passed one chamber",
    "In other chamber",
    "Sent to President",
    "Became law",
  ];
  return { kind: "active", label: stageLabels[stageIndex] ?? "In progress" };
}

function makeCongressFetch(apiKey) {
  return async function congressFetch(path) {
    const separator = path.includes("?") ? "&" : "?";
    const url = `https://api.congress.gov${path}${separator}api_key=${apiKey}&format=json`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Congress.gov ${path} → ${res.status}`);
    }
    return res.json();
  };
}

/**
 * Fetch recently updated bills from Congress.gov and upsert them into Supabase.
 * @param {{ limit?: number, log?: (msg: string) => void }} [options]
 * @returns {Promise<{ count: number }>}
 */
export async function ingestBills({ limit = 40, log = console.log } = {}) {
  const CONGRESS_API_KEY = process.env.CONGRESS_API_KEY;
  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
  const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

  if (!CONGRESS_API_KEY || !SUPABASE_URL || !SUPABASE_SECRET_KEY) {
    throw new Error(
      "Missing CONGRESS_API_KEY, SUPABASE_URL, or SUPABASE_SECRET_KEY."
    );
  }
  if (!ANTHROPIC_API_KEY) {
    log("Warning: ANTHROPIC_API_KEY not set — skipping plain-English summary generation.");
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
    auth: { persistSession: false },
  });
  const congressFetch = makeCongressFetch(CONGRESS_API_KEY);

  log(`Fetching ${limit} recently updated bills from Congress ${CONGRESS}...`);
  const list = await congressFetch(
    `/v3/bill/${CONGRESS}?limit=${limit}&sort=updateDate+desc`
  );
  const bills = list.bills ?? [];
  log(`Got ${bills.length} bills. Enriching each with sponsor + summary...`);

  const rows = [];
  for (const item of bills) {
    const { congress, type, number, title, originChamber, introducedDate } = item;
    const latestActionText = item.latestAction?.text ?? null;
    const latestActionDate = item.latestAction?.actionDate ?? null;

    let detail = null;
    try {
      const data = await congressFetch(
        `/v3/bill/${congress}/${type.toLowerCase()}/${number}`
      );
      detail = data.bill;
    } catch (err) {
      log(`  skip detail for ${type} ${number}: ${err.message}`);
    }
    await sleep(120);

    let summary = null;
    try {
      const data = await congressFetch(
        `/v3/bill/${congress}/${type.toLowerCase()}/${number}/summaries`
      );
      const summaries = data.summaries ?? [];
      if (summaries.length > 0) {
        summary = stripHtml(summaries[summaries.length - 1].text);
      }
    } catch {
      summary = null;
    }
    await sleep(120);

    const stageIndex = classifyStage(latestActionText);
    const status = classifyStatus(latestActionText, introducedDate, stageIndex);
    const sponsor = detail?.sponsors?.[0];
    const typeLabel = BILL_TYPE_LABELS[type] ?? type;
    const id = `${type.toLowerCase()}-${number}`;

    let aiSummaryFields = {};
    if (ANTHROPIC_API_KEY) {
      const { data: existing } = await supabase
        .from("bills")
        .select("ai_plain_english")
        .eq("id", id)
        .maybeSingle();

      if (!existing?.ai_plain_english) {
        try {
          const fullText = await fetchBillFullText(CONGRESS_API_KEY, congress, type, number);
          const aiSummary = await generatePlainEnglishSummary({
            title,
            fullText,
            apiKey: ANTHROPIC_API_KEY,
          });
          if (aiSummary) {
            aiSummaryFields = {
              ai_plain_english: aiSummary,
              ai_summary_generated_at: new Date().toISOString(),
            };
            log(`    generated plain-English summary for ${typeLabel} ${number}`);
          }
        } catch (err) {
          log(`    summary generation failed for ${typeLabel} ${number}: ${err.message}`);
        }
      }
    }

    rows.push({
      id,
      congress,
      bill_type: type,
      bill_number: `${typeLabel} ${number}`,
      title,
      official_summary: summary,
      origin_chamber: originChamber ?? null,
      introduced_date: introducedDate ?? null,
      latest_action_date: latestActionDate,
      latest_action_text: latestActionText,
      update_date: item.updateDate ?? null,
      sponsor_name: sponsor
        ? `${sponsor.firstName ?? ""} ${sponsor.lastName ?? ""}`.trim()
        : null,
      sponsor_party: sponsor?.party ?? null,
      sponsor_state: sponsor?.state ?? null,
      sponsor_district: sponsor?.district ?? null,
      policy_area: detail?.policyArea?.name ?? null,
      stage_index: stageIndex,
      status_kind: status.kind,
      status_label: status.label,
      congress_gov_url:
        detail?.legislationUrl ??
        `https://www.congress.gov/bill/${congress}th-congress/${
          originChamber === "Senate" ? "senate" : "house"
        }-bill/${number}`,
      ingested_at: new Date().toISOString(),
      ...aiSummaryFields,
    });

    log(`  ${typeLabel} ${number} — ${title.slice(0, 60)}`);
  }

  log(`Upserting ${rows.length} bills into Supabase...`);
  const { error } = await supabase.from("bills").upsert(rows, { onConflict: "id" });
  if (error) {
    throw new Error(`Upsert failed: ${error.message}`);
  }
  log("Done.");
  return { count: rows.length };
}
