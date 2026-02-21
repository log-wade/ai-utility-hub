-- Scheduled calls from Cal.com / Calendly webhooks
-- RLS: only service role can read; webhook inserts via service key or anon (if configured)

create table if not exists public.scheduled_calls (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null, -- 'calcom' | 'calendly'
  external_id text,    -- Cal.com/Calendly booking/invitee ID for idempotency
  email text not null,
  name text,
  event_start timestamptz not null,
  event_end timestamptz not null,
  event_title text,
  metadata jsonb,      -- raw payload snapshot, UTM params, etc.
  lead_id uuid references public.leads(id) -- optional link to existing lead
);

create index if not exists scheduled_calls_created_at_idx on public.scheduled_calls (created_at desc);
create index if not exists scheduled_calls_source_idx on public.scheduled_calls (source);
create unique index if not exists scheduled_calls_external_id_source_idx
  on public.scheduled_calls (source, external_id) where external_id is not null;

alter table public.scheduled_calls enable row level security;

-- Webhook inserts via anon (API route uses Supabase client)
create policy "Allow anonymous insert for scheduled_calls"
  on public.scheduled_calls for insert
  to anon
  with check (true);

create policy "Service role can read scheduled_calls"
  on public.scheduled_calls for select
  to service_role
  using (true);
