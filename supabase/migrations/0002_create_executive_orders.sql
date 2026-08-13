-- Stage 3: live executive orders from the Federal Register API (no API key required).
-- Run this once in the Supabase SQL editor.

create table if not exists executive_orders (
  id text primary key,
  eo_number text not null,
  title text not null,
  abstract text,
  signing_date date,
  publication_date date,
  document_number text,
  citation text,
  html_url text,
  stage_index smallint not null default 0,
  status_kind text not null default 'active',
  status_label text not null default '',
  ingested_at timestamptz not null default now()
);

create index if not exists executive_orders_publication_date_idx
  on executive_orders (publication_date desc);

alter table executive_orders enable row level security;
