// Fetches the official full text of a bill, regulation, or executive order
// so it can be summarized for real, instead of inventing an explanation.

const BROWSER_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

function stripToText(html) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export async function fetchBillFullText(congressApiKey, congress, type, number) {
  const res = await fetch(
    `https://api.congress.gov/v3/bill/${congress}/${type.toLowerCase()}/${number}/text?api_key=${congressApiKey}&format=json`
  );
  if (!res.ok) return null;
  const data = await res.json();
  const versions = data.textVersions ?? [];
  if (versions.length === 0) return null;
  const latest = versions[0];
  const formatted = latest.formats?.find((f) => f.type === "Formatted Text");
  if (!formatted) return null;

  const textRes = await fetch(formatted.url, { headers: BROWSER_HEADERS });
  if (!textRes.ok) return null;
  return stripToText(await textRes.text());
}

export async function fetchRegulationFullText(fileFormats) {
  const htmlFormat = (fileFormats ?? []).find((f) => f.format === "html");
  if (!htmlFormat) return null;
  const res = await fetch(htmlFormat.fileUrl, {
    headers: { ...BROWSER_HEADERS, Referer: "https://www.regulations.gov/" },
  });
  if (!res.ok) return null;
  return stripToText(await res.text());
}

export async function fetchExecutiveOrderFullText(rawTextUrl) {
  if (!rawTextUrl) return null;
  const res = await fetch(rawTextUrl, { headers: BROWSER_HEADERS });
  if (!res.ok) return null;
  return (await res.text()).trim();
}
