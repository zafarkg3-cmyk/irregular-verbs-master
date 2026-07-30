-- ============================================================
-- IRREGULAR VERBS MASTER — Supabase (Postgres) cloud schema
-- Run this once in your Supabase project's SQL Editor:
-- https://app.supabase.com/project/_/sql
-- ============================================================

-- 1) PLAYERS ("Users" table from the spec)
-- One row per registration. Each player gets a unique uuid, so two people
-- with the same name/surname never collide.
create table if not exists players (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  surname      text not null,
  created_date timestamptz not null default now()
);

-- 2) SCORES
-- One row per finished game. name/surname are duplicated here (in addition
-- to player_id) so the leaderboard can be read in a single query.
create table if not exists scores (
  id               uuid primary key default gen_random_uuid(),
  player_id        uuid references players(id) on delete cascade,
  name             text not null,
  surname          text not null,
  score            integer not null default 0,
  coins            integer not null default 0,
  correct_answers  integer not null default 0,
  wrong_answers    integer not null default 0,
  date             timestamptz not null default now(),
  created_at       timestamptz not null default now()
);

-- Speeds up "ORDER BY score DESC" on the leaderboard page.
create index if not exists scores_score_idx on scores (score desc);

-- 3) LEADERBOARD VIEW ("Leaderboard" table from the spec)
-- A read-only view over `scores`, always sorted by highest score first —
-- exactly what the app's leaderboard page queries.
create or replace view leaderboard as
select
  id,
  name,
  surname,
  score,
  coins,
  correct_answers,
  wrong_answers,
  date
from scores
order by score desc, created_at asc;

-- ============================================================
-- ROW LEVEL SECURITY
-- The app uses Supabase's public "anon" key directly from the browser, so
-- RLS policies — not a secret key — are what keep the database safe.
-- Everyone may read the leaderboard and everyone may register/save a score,
-- but nobody can edit or delete another player's data from the client.
-- ============================================================

alter table players enable row level security;
alter table scores enable row level security;

create policy "Anyone can create a player profile"
  on players for insert
  with check (true);

create policy "Anyone can read player profiles"
  on players for select
  using (true);

create policy "Anyone can save a game score"
  on scores for insert
  with check (true);

create policy "Anyone can read all scores (public leaderboard)"
  on scores for select
  using (true);

-- ============================================================
-- REALTIME
-- Enables the app's live leaderboard: every browser subscribed to `scores`
-- gets pushed the new row the instant any player finishes a game.
-- ============================================================
alter publication supabase_realtime add table scores;
