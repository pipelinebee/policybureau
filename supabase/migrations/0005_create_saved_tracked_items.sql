-- Stage 4: accounts. Save/Track become real, scoped to auth.users.
-- Run this once in the Supabase SQL editor.

create table if not exists saved_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_kind text not null check (item_kind in ('bill', 'regulation', 'executive-order')),
  item_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_kind, item_id)
);

create table if not exists tracked_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  item_kind text not null check (item_kind in ('bill', 'regulation', 'executive-order')),
  item_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, item_kind, item_id)
);

create index if not exists saved_items_user_id_idx on saved_items (user_id);
create index if not exists tracked_items_user_id_idx on tracked_items (user_id);

-- As with every other table, all access goes through the server using the
-- secret key (which bypasses RLS) after verifying the visitor's session —
-- never direct client access with the publishable key. RLS stays on with
-- no policies as a deny-all backstop.
alter table saved_items enable row level security;
alter table tracked_items enable row level security;
