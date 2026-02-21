-- Leads table for contact form submissions and AI conversation capture
-- RLS: anonymous inserts allowed; selects require service role

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null default 'contact_form', -- 'contact_form' | 'ai_conversation'
  email text not null,
  name text,
  company text,
  phone text,
  project_size text,       -- e.g. '1-2MW', '2-5MW'
  timeline text,
  location text,
  budget_range text,
  message text,
  qualification_score int, -- 0-100, for AI-qualified leads
  transcript jsonb,       -- for AI conversation logs
  metadata jsonb          -- extra fields (e.g. Cal.com booking link)
);

-- Index for listing/filtering
create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_source_idx on public.leads (source);

-- RLS: allow anonymous insert (for contact form)
alter table public.leads enable row level security;

create policy "Allow anonymous insert for leads"
  on public.leads for insert
  to anon
  with check (true);

-- Only service role can read (no anon/authenticated reads)
create policy "Service role can read leads"
  on public.leads for select
  to service_role
  using (true);
