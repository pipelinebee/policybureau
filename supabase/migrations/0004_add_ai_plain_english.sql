-- Stage 4: real AI-generated plain-English summaries, replacing the
-- "no summary published" dead end for live items. Generated once per item
-- from the official full text (not fabricated), cached here.
-- Run this once in the Supabase SQL editor.

alter table bills
  add column if not exists ai_plain_english jsonb,
  add column if not exists ai_summary_generated_at timestamptz;

alter table regulations
  add column if not exists ai_plain_english jsonb,
  add column if not exists ai_summary_generated_at timestamptz;

alter table executive_orders
  add column if not exists ai_plain_english jsonb,
  add column if not exists ai_summary_generated_at timestamptz;
