-- Japan Trip Planner — Supabase schema
-- Paste into: Supabase Dashboard → SQL Editor → New query → Run

-- === itinerary_events ===================================================
create table if not exists itinerary_events (
  id          uuid primary key default gen_random_uuid(),
  date        date not null,
  start_time  time not null,
  end_time    time,
  title       text not null,
  location    text,
  notes       text,
  category    text not null check (category in ('Food', 'Transit', 'Sightseeing', 'Lodging')),
  created_at  timestamptz not null default now()
);

create index if not exists itinerary_events_date_idx on itinerary_events (date, start_time);

-- === packing_list ========================================================
create table if not exists packing_list (
  id          uuid primary key default gen_random_uuid(),
  category    text not null check (category in ('Toiletries', 'Electronics', 'Documents', 'Clothes')),
  label       text not null,
  packed      boolean not null default false,
  created_at  timestamptz not null default now()
);

-- === expenses =============================================================
create table if not exists expenses (
  id          uuid primary key default gen_random_uuid(),
  label       text not null,
  amount_jpy  integer not null check (amount_jpy > 0),
  paid_by     text not null,
  date        date not null,
  created_at  timestamptz not null default now()
);

-- === Row Level Security ===================================================
-- This app has no auth layer — it's meant for a small, private group who
-- share the Supabase URL/anon key like a link, not for public signup.
-- These policies allow the anon key to fully read/write all three tables.
-- Do not publish the anon key/URL outside your travel group, and don't
-- reuse this schema for anything with sensitive or multi-tenant data
-- without adding real auth + per-user policies.
alter table itinerary_events enable row level security;
alter table packing_list enable row level security;
alter table expenses enable row level security;

create policy "anon full access" on itinerary_events for all using (true) with check (true);
create policy "anon full access" on packing_list for all using (true) with check (true);
create policy "anon full access" on expenses for all using (true) with check (true);

-- === Realtime ==============================================================
-- Required for supabase-js .channel(...).on('postgres_changes', ...) to fire.
alter publication supabase_realtime add table itinerary_events;
alter publication supabase_realtime add table packing_list;
alter publication supabase_realtime add table expenses;
