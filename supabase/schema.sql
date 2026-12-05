-- ---------------------------------------------------------------------------
-- Tyhjennysapu — quote_requests table + Row Level Security
-- Run this in the Supabase SQL editor (or via `supabase db push`).
-- ---------------------------------------------------------------------------

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  city text not null,
  -- keys match `key` fields in src/data/services.js, plus 'other'
  service_type text not null check (service_type in (
    'estate-clearing', 'move-out-cleaning', 'apartment-clearing',
    'storage-clearing', 'removal-recycling', 'furniture-removal',
    'final-cleaning', 'business-services', 'other'
  )),
  -- optional; mirrors the hero quote-starter's urgency selector
  -- (src/components/HeroQuoteStarter.astro) — nullable, never required
  timeline text check (timeline in ('asap', 'weeks', 'unsure')),
  message text,
  language text not null check (language in ('fi', 'sv', 'en')),
  created_at timestamptz not null default now()
);

-- Migration for an existing table created before `timeline` was added:
-- alter table public.quote_requests
--   add column if not exists timeline text check (timeline in ('asap', 'weeks', 'unsure'));

comment on table public.quote_requests is 'Quote requests submitted through the tyhjennysapu.fi contact form.';

create index if not exists quote_requests_created_at_idx on public.quote_requests (created_at desc);

-- Row Level Security: enabled, no public policies.
-- All access happens server-side via the Astro API route using the
-- service_role key, which bypasses RLS by design. This means the anon
-- key (exposed to the browser) cannot read or write this table at all.
alter table public.quote_requests enable row level security;

-- Optional: if you later want to let the client insert directly with the
-- anon key instead of going through the API route, uncomment this policy
-- (NOT recommended — you lose server-side validation, honeypot and rate
-- limiting done in src/pages/api/quote.ts):
--
-- create policy "Allow anonymous inserts"
--   on public.quote_requests
--   for insert
--   to anon
--   with check (true);
