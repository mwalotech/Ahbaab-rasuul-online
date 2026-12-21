-- Endesha MARA BAADA ya schema.sql (SQL Editor > Run). Ni salama kurudia.
alter table public.profiles add column if not exists can_stream boolean not null default false;

create or replace function public.can_stream() returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and (can_stream or role = 'admin')) $$;

create or replace function public.set_stream_access(target uuid, allowed boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.profiles set can_stream = allowed where id = target;
  if not allowed then update public.live_sessions set ended_at = now() where started_by = target and ended_at is null; end if;
end $$;

create table if not exists public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  youtube_id text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'),
  started_by uuid not null default auth.uid(),
  started_at timestamptz not null default now(),
  ended_at timestamptz
);
create unique index if not exists one_active_live on public.live_sessions ((true)) where ended_at is null;
alter table public.live_sessions enable row level security;
drop policy if exists "live read" on public.live_sessions;
drop policy if exists "live start" on public.live_sessions;
drop policy if exists "live end" on public.live_sessions;
create policy "live read" on public.live_sessions for select using (true);
create policy "live start" on public.live_sessions for insert to authenticated with check (public.can_stream() and started_by = auth.uid());
create policy "live end" on public.live_sessions for update to authenticated
  using (public.is_admin() or (started_by = auth.uid() and public.can_stream()))
  with check (public.is_admin() or started_by = auth.uid());

create table if not exists public.audit_logs (
  id bigint generated always as identity primary key,
  actor text, action text, target text, record_id text,
  created_at timestamptz not null default now()
);
alter table public.audit_logs enable row level security;
drop policy if exists "logs admin read" on public.audit_logs;
create policy "logs admin read" on public.audit_logs for select to authenticated using (public.is_admin());

create or replace function public.write_log() returns trigger language plpgsql security definer set search_path = public as $$
declare r jsonb := to_jsonb(case when tg_op = 'DELETE' then old else new end);
begin
  insert into public.audit_logs (actor, action, target, record_id)
  values (coalesce((select email from public.profiles where id = auth.uid()), 'system'), tg_op, tg_table_name, r->>'id');
  return null;
end $$;
do $$ declare t text; begin
  foreach t in array array['content_items','live_sessions','profiles','contact_messages','feedback'] loop
    execute format('drop trigger if exists audit on public.%I', t);
    execute format('create trigger audit after insert or update or delete on public.%I for each row execute function public.write_log()', t);
  end loop;
end $$;

drop policy if exists "contact admin delete" on public.contact_messages;
drop policy if exists "feedback admin delete" on public.feedback;
create policy "contact admin delete" on public.contact_messages for delete to authenticated using (public.is_admin());
create policy "feedback admin delete" on public.feedback for delete to authenticated using (public.is_admin());
