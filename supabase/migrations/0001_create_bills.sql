-- Stage 2: live legislation data from Congress.gov.
-- Run this once in the Supabase SQL editor (Project → SQL Editor → New query → Run).

create table if not exists bills (
  id text primary key,
  congress integer not null,
  bill_type text not null,
  bill_number text not null,
  title text not null,
  official_summary text,
  origin_chamber text,
  introduced_date date,
  latest_action_date date,
  latest_action_text text,
  update_date timestamptz,
  sponsor_name text,
  sponsor_party text,
  sponsor_state text,
  sponsor_district integer,
  policy_area text,
  stage_index smallint not null default 0,
  status_kind text not null default 'active',
  status_label text not null default '',
  congress_gov_url text,
  ingested_at timestamptz not null default now()
);

create index if not exists bills_update_date_idx on bills (update_date desc);
create index if not exists bills_congress_idx on bills (congress);

-- The app only ever talks to this table from the server using the Supabase
-- secret key, which bypasses RLS. Enabling RLS with no policies means the
-- anon/public API key (if it ever leaks or is used client-side) gets no
-- access at all.
alter table bills enable row level security;
