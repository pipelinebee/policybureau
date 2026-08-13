-- Stage 3: live regulations from the Regulations.gov API.
-- Run this once in the Supabase SQL editor.

create table if not exists regulations (
  id text primary key,
  docket_id text,
  agency_id text,
  document_type text not null,
  title text not null,
  abstract text,
  posted_date date,
  comment_start_date date,
  comment_end_date date,
  open_for_comment boolean not null default false,
  effective_date date,
  fr_doc_num text,
  citation text,
  topics text[],
  stage_index smallint not null default 0,
  status_kind text not null default 'active',
  status_label text not null default '',
  regulations_gov_url text,
  ingested_at timestamptz not null default now()
);

create index if not exists regulations_posted_date_idx on regulations (posted_date desc);

alter table regulations enable row level security;
