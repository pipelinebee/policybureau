// Generates a real plain-English summary from official full text using
// Claude. This replaces the Stage 1 approach (a human wrote fabricated
// summaries for fake bills) with the honest live-data equivalent: a
// disclosed AI summary generated from the actual official text.

const MAX_CHARS = 12000;
const MODEL = "claude-haiku-4-5-20251001";

const SYSTEM_PROMPT = `You are a legislative analyst producing a neutral, factual, plain-English summary of official U.S. government text for a nonpartisan public tracking site. Do not editorialize, speculate, or take a political position — describe only what the text says. Base the summary strictly on the provided text; do not add outside knowledge or invented details.

Respond with ONLY a single JSON object, no markdown fences, no commentary, matching exactly this shape:
{"whatItDoes": string[], "whyItMatters": string[], "whoIsAffected": string[], "whatHappensNext": string}

- whatItDoes: 2-4 short, concrete bullet points describing the substantive provisions.
- whyItMatters: 1-3 bullet points on the stated rationale or likely real-world significance, grounded in the text.
- whoIsAffected: 1-3 bullet points naming the people, industries, or entities the text applies to.
- whatHappensNext: one sentence on the procedural next step, if inferable from the text; otherwise a neutral statement that this reflects the text as currently written.`;

/**
 * @param {{ title: string, fullText: string, apiKey: string }} input
 * @returns {Promise<{whatItDoes: string[], whyItMatters: string[], whoIsAffected: string[], whatHappensNext: string} | null>}
 */
export async function generatePlainEnglishSummary({ title, fullText, apiKey }) {
  if (!fullText || fullText.trim().length < 50) return null;

  const truncated =
    fullText.length > MAX_CHARS ? `${fullText.slice(0, MAX_CHARS)}\n[...text truncated...]` : fullText;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: `Title: ${title}\n\nOfficial text:\n${truncated}`,
        },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Anthropic API → ${res.status}: ${await res.text()}`);
  }

  const data = await res.json();
  const raw = data.content?.[0]?.text;
  if (!raw) return null;

  let parsed;
  try {
    const jsonText = raw.trim().replace(/^```(?:json)?\s*/, "").replace(/```\s*$/, "");
    parsed = JSON.parse(jsonText);
  } catch {
    return null;
  }

  if (
    !Array.isArray(parsed.whatItDoes) ||
    !Array.isArray(parsed.whyItMatters) ||
    !Array.isArray(parsed.whoIsAffected) ||
    typeof parsed.whatHappensNext !== "string"
  ) {
    return null;
  }

  return parsed;
}
