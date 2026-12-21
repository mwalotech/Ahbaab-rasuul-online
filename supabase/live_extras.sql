-- Endesha baada ya admin_upgrade.sql
create table if not exists public.live_events (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  starts_at timestamptz not null
);
alter table public.live_events enable row level security;
drop policy if exists "events read" on public.live_events;
drop policy if exists "events manage" on public.live_events;
create policy "events read" on public.live_events for select using (true);
create policy "events manage" on public.live_events for all to authenticated using (public.can_stream()) with check (public.can_stream());
drop trigger if exists audit on public.live_events;
create trigger audit after insert or update or delete on public.live_events for each row execute function public.write_log();
