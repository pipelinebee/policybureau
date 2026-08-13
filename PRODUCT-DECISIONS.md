# Product decisions — Stage 1

Stage 1 is a visual prototype: no database, no accounts, no live APIs, no
search. Everything below explains the reasoning behind the brand, the
palette, the stage-rail signature, and the rules that keep sample data from
being mistaken for real government information.

## Brand rationale

The Policy Bureau positions itself as a calm, credible intermediary between
dense official text and a general reader — closer to a research desk than a
news outlet or an advocacy group. That informed three choices:

- **Name and tone.** "Bureau" signals institutional seriousness without
  claiming government affiliation (hence the required footer disclaimer on
  every page). Copy throughout stays descriptive rather than persuasive —
  "directs," "requires," "would" — to keep the nonpartisan promise
  believable at the sentence level, not just in a policy statement.
- **Wordmark.** Fraunces (a display serif) for the wordmark and headlines
  borrows the authority of print journalism and legal publishing, while IBM
  Plex Sans for body text keeps everything else feeling like software, not
  a newspaper trying too hard.
- **The mark.** A stack of three bars of increasing length reads two ways
  at once: a document's ruled margin, and a bill or rule advancing through
  stages. That double meaning is why it was promoted to the product's
  signature element (see below) rather than staying a static logo.

## Palette

Parchment/Lilac/Bureau Purple was chosen over a red/white/blue civic palette
specifically to avoid the read "this site leans political." Purple sits
outside the two-party color association in American political design, so it
lets the product signal "serious about government" without signaling
"aligned with a side."

Status color is deliberately scoped to four meanings only — comment period
open (teal), deadline approaching (amber), newly introduced or published
(blue), closed/withdrawn/failed (rose) — and never repurposed for anything
else (e.g. sponsor party, issue category). Keeping status color to a fixed,
small vocabulary is what makes color trustworthy as information rather than
decoration. Red and blue never appear together as a pair, and a fifth
neutral state ("active," styled in Lilac/Bureau Purple) covers ordinary
in-progress items that don't need urgency or novelty signaling — most bills
sitting in committee aren't "new" or "urgent," and giving them a status
color anyway would dilute the four that matter.

## The stage rail

Bills, regulations, and executive orders each move through a real,
type-specific procedural sequence, and that sequence is the most useful
single fact the product can surface — more useful than a summary, because it
tells the reader where to look next. The logo's three ascending bars became
a literal vertical rail (completed = solid Bureau Purple, current = ringed,
future = Rule-colored) so the brand mark and the core product mechanic are
the same shape. It's repeated identically on every detail page so a reader
who learns to read it once can read it anywhere on the site.

The rail is driven entirely by each fixture's `stageIndex` — there's no
independent "is this done yet" flag anywhere else, so the UI can't drift out
of sync with the data and can't accidentally mark something complete that
the underlying record doesn't support.

## Sample-data honesty rules

Because Stage 1 has no live data source, the biggest risk isn't a missing
feature — it's a visitor mistaking a fabricated bill for a real one. That
shaped several redundant (deliberately so) safeguards rather than one:

- A dismissible site-wide banner ("Demonstration data — not live government
  information") on every page.
- A **Sample** chip next to every identifier, on cards and on detail pages,
  so the label travels with the content even if it's screenshotted or
  shared out of context.
- `IS_SAMPLE_DATA` is exported from a single place in `src/data/sample`,
  making it a real code-level switch to flip later rather than a UI string
  someone could forget to update.
- Every plain-English block carries its own "generated from the official
  text, not legal advice" note, separated visually from verified facts
  (status, dates, identifiers) so summarization and source data are never
  presented as the same kind of claim.
- No fabricated vote tally, deadline, or sponsor appears without the Sample
  chip in view — there's no card or detail layout that omits it.
- Outbound "official source" links point to the real Congress.gov /
  Regulations.gov / FederalRegister.gov domains rather than a fabricated
  deep link, since a fake bill has no real record to link to.

## Stage 2 — live legislation data

Legislation moved from sample fixtures to real data pulled from the
Congress.gov API into Supabase (`scripts/ingest-bills.mjs`, run manually via
`npm run ingest:bills`). Regulations and executive orders are still sample
data — this was a deliberate choice to finish one vertical for real rather
than make all three "a little bit real." A few decisions worth recording:

- **No fabricated analysis on real data.** Sample bills get a hand-written
  four-part plain-English breakdown (what it does / why it matters / who's
  affected / what happens next). Real bills don't get an invented version of
  that — they show Congress.gov's own official summary when one has been
  published, and an honest "not yet published" note when it hasn't, rather
  than a confident-sounding analysis with no real basis. See
  `OfficialSummaryBlock`.
- **Stage/status is inferred, not authoritative.** Congress.gov doesn't
  expose a clean "current stage" field, so `scripts/ingest-bills.mjs`
  pattern-matches the bill's latest action text against keywords
  ("Became Public Law," "Committee," etc.) to place it on the same six-stage
  rail as sample bills. This is explicitly disclosed in each live bill's
  "sources and methodology" note, since it's a heuristic that can be wrong
  at the edges, not a real status flag from the API.
- **Sponsor party is shown as plain fact, not colored.** Real sponsor data
  includes party affiliation. It's displayed as neutral text (e.g. "D · VA ·
  District 7"), never color-coded — the palette's "never use red/blue as a
  decorative pair" rule extends to party as much as it did to the original
  palette choice.
- **A distinct "Live · Congress.gov" chip**, styled as a solid Bureau Purple
  pill (vs. the sample chip's lilac outline), replaces the Sample chip
  wherever real bills appear — including inside the shared homepage
  sections that mix live legislation with sample regulations/executive
  orders. The site banner's copy was updated to state plainly which parts
  are live and which aren't, rather than a single blanket "demonstration
  data" notice that would now be inaccurate for part of the page.
- Cross-links from sample regulations/executive orders to the old sample
  bill fixtures were dropped (`resolveRelatedItem` now returns nothing for
  bill-kind related items) rather than left pointing at IDs that no longer
  resolve to a real page.

## Stage 3 — scheduled refresh, and regulations/executive orders go live

All three trackers are now live. Regulations come from the Regulations.gov
API, executive orders from the Federal Register API (no API key needed for
that one), following the same shape Stage 2 established for legislation.
Legislation refresh is also no longer a manual-only step.

- **Scheduled refresh is a signed HTTP endpoint, not a session-tied cron.**
  Each ingestion's core logic lives once in `src/lib/ingest/*.mjs`, called
  by both a CLI script (`npm run ingest:*`, for local/manual runs) and an
  authenticated route handler (`/api/cron/ingest-*`, checked against
  `CRON_SECRET`). `vercel.json` schedules those routes every 6 hours. This
  only actually fires once the project is deployed to Vercel — locally it's
  just an endpoint anyone with the secret can hit manually.
- **The chip went from "Live · Congress.gov" to just "Live."** Once the
  same chip had to sit on regulations (Regulations.gov) and executive orders
  (Federal Register) too, naming one specific source in it would have been
  wrong on two-thirds of the pages that show it. Genericizing it was the fix
  rather than adding a source-name prop everywhere — the type label right
  next to it ("REGULATION," "EXECUTIVE ORDER") already gives that context.
- **The demonstration-data banner became a live-data banner.** With nothing
  left to demonstrate, the "Demonstration data — not live government
  information" framing would have been actively wrong. It's now
  `DataSourceBanner`: "All data is live... Stage and status are inferred
  from official records and may lag by a few hours" — the caveat shifted
  from "this might be fake" to "this is real but heuristically classified,"
  which is the honest residual risk once the data itself is genuine.
- **"Trending issues" became "Trending regulation topics."** The curated
  issue-area taxonomy from Stage 1 (`healthcare`, `technology-privacy`,
  etc.) has no live counterpart — none of the three APIs tag documents
  against it. Rather than fake a mapping, the homepage section now tallies
  Regulations.gov's own `topics` field, which only regulations carry, and
  says so explicitly instead of implying coverage across all three types.
- **No fabricated "agencies directed" for live executive orders.** The
  Federal Register API doesn't expose which agencies an order actually
  directs — only the nominal issuing entity (always "Executive Office of
  the President"), which isn't useful information. Rather than reuse Stage
  1's fabricated agency list, the live executive order sidebar shows the
  Federal Register citation and document number instead — what's actually
  available, not an invented substitute for what isn't.
- **The `OfficialSummaryBlock` empty-state bug.** It shipped in Stage 2
  hardcoded to "Congress.gov" / "bill" and got reused as-is for regulations
  and executive orders, so a regulation page briefly told readers no
  summary had been published "for this bill" "on Congress.gov" — wrong
  source, wrong noun. Fixed by threading `sourceName` and `itemLabel`
  through from each page instead of hardcoding either.
