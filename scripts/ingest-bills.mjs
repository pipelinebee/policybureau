// Pulls recently updated 119th Congress bills from the Congress.gov API and
// upserts them into the Supabase `bills` table.
//
// Usage: npm run ingest:bills
// Requires CONGRESS_API_KEY, SUPABASE_URL, SUPABASE_SECRET_KEY (see .env.local).

import { createClient } from "@supabase/supabase-js";

const CONGRESS_API_KEY = process.env.CONGRESS_API_KEY;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;
const CONGRESS = 119;
const BILL_LIMIT = Number(process.env.INGEST_BILL_LIMIT ?? 40);

if (!CONGRESS_API_KEY || !SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  console.error(
    "Missing CONGRESS_API_KEY, SUPABASE_URL, or SUPABASE_SECRET_KEY. Run with: node --env-file=.env.local scripts/ingest-bills.mjs"
  );
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});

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

async function congressFetch(path) {
  const separator = path.includes("?") ? "&" : "?";
  const url = `https://api.congress.gov${path}${separator}api_key=${CONGRESS_API_KEY}&format=json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Congress.gov ${path} → ${res.status}`);
  }
  return res.json();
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

async function fetchBillDetail(congress, type, number) {
  const data = await congressFetch(
    `/v3/bill/${congress}/${type.toLowerCase()}/${number}`
  );
  return data.bill;
}

async function fetchLatestSummary(congress, type, number) {
  try {
    const data = await congressFetch(
      `/v3/bill/${congress}/${type.toLowerCase()}/${number}/summaries`
    );
    const summaries = data.summaries ?? [];
    if (summaries.length === 0) return null;
    return stripHtml(summaries[summaries.length - 1].text);
  } catch {
    return null;
  }
}

async function main() {
  console.log(`Fetching ${BILL_LIMIT} recently updated bills from Congress ${CONGRESS}...`);
  const list = await congressFetch(
    `/v3/bill/${CONGRESS}?limit=${BILL_LIMIT}&sort=updateDate+desc`
  );
  const bills = list.bills ?? [];
  console.log(`Got ${bills.length} bills. Enriching each with sponsor + summary...`);

  const rows = [];
  for (const item of bills) {
    const { congress, type, number, title, originChamber, introducedDate } = item;
    const latestActionText = item.latestAction?.text ?? null;
    const latestActionDate = item.latestAction?.actionDate ?? null;

    let detail = null;
    try {
      detail = await fetchBillDetail(congress, type, number);
    } catch (err) {
      console.warn(`  skip detail for ${type} ${number}: ${err.message}`);
    }
    await sleep(120);

    const summary = await fetchLatestSummary(congress, type, number);
    await sleep(120);

    const stageIndex = classifyStage(latestActionText);
    const status = classifyStatus(latestActionText, introducedDate, stageIndex);
    const sponsor = detail?.sponsors?.[0];
    const typeLabel = BILL_TYPE_LABELS[type] ?? type;

    rows.push({
      id: `${type.toLowerCase()}-${number}`,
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
    });

    console.log(`  ${typeLabel} ${number} — ${title.slice(0, 60)}`);
  }

  console.log(`Upserting ${rows.length} bills into Supabase...`);
  const { error } = await supabase.from("bills").upsert(rows, { onConflict: "id" });
  if (error) {
    console.error("Upsert failed:", error.message);
    process.exit(1);
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
