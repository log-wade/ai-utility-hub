-- Lock down client request pipeline tables to service-role-only access.
-- Assumes the following tables already exist in the hosted Supabase project:
--   - public.clients
--   - public.client_requests
--   - public.client_request_events
--
-- The application accesses these tables exclusively via the service role
-- (see apps/web/src/lib/supabaseAdmin.ts and related API routes).
-- There are currently no direct client-side reads or writes.

-- Enable Row Level Security and service-role-only access for core client pipeline tables.
-- All operations are wrapped in a DO block and guarded by table-existence checks so this
-- migration is safe even if some or all of the tables do not yet exist.

do
$$
begin
  -- Clients
  if to_regclass('public.clients') is not null then
    alter table public.clients enable row level security;

    -- Optional: explicitly revoke all privileges from anon/authenticated roles
    revoke all on table public.clients from anon, authenticated;

    -- For documentation clarity, define explicit policies for service_role.
    create policy "Service role can read clients"
      on public.clients
      for select
      to service_role
      using (true);

    create policy "Service role can write clients"
      on public.clients
      for all
      to service_role
      using (true)
      with check (true);
  end if;

  -- Client requests
  if to_regclass('public.client_requests') is not null then
    alter table public.client_requests enable row level security;
    revoke all on table public.client_requests from anon, authenticated;

    create policy "Service role can read client_requests"
      on public.client_requests
      for select
      to service_role
      using (true);

    create policy "Service role can write client_requests"
      on public.client_requests
      for all
      to service_role
      using (true)
      with check (true);
  end if;

  -- Client request events
  if to_regclass('public.client_request_events') is not null then
    alter table public.client_request_events enable row level security;
    revoke all on table public.client_request_events from anon, authenticated;

    create policy "Service role can read client_request_events"
      on public.client_request_events
      for select
      to service_role
      using (true);

    create policy "Service role can write client_request_events"
      on public.client_request_events
      for all
      to service_role
      using (true)
      with check (true);
  end if;
end;
$$;

