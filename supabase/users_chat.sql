-- Endesha baada ya live_extras.sql
alter table public.profiles add column if not exists chat_blocked boolean not null default false;
create table if not exists public.favorites (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  item_id text not null, title text not null, href text not null,
  primary key (user_id, item_id)
);
alter table public.favorites enable row level security;
drop policy if exists "own favorites" on public.favorites;
create policy "own favorites" on public.favorites for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create table if not exists public.live_chat (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.live_sessions(id) on delete cascade,
  user_id uuid not null default auth.uid(),
  author text,
  body text not null check (char_length(body) between 1 and 300),
  created_at timestamptz not null default now()
);
create or replace function public.chat_before() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from public.live_chat where user_id = auth.uid() and created_at > now() - interval '3 seconds') then raise exception 'slow down'; end if;
  new.author := (select split_part(email, '@', 1) from public.profiles where id = auth.uid());
  new.created_at := now();
  return new;
end $$;
drop trigger if exists chat_before on public.live_chat;
create trigger chat_before before insert on public.live_chat for each row execute function public.chat_before();
alter table public.live_chat enable row level security;
drop policy if exists "chat read" on public.live_chat;
drop policy if exists "chat send" on public.live_chat;
drop policy if exists "chat delete" on public.live_chat;
create policy "chat read" on public.live_chat for select using (true);
create policy "chat send" on public.live_chat for insert to authenticated with check (
  user_id = auth.uid()
  and not exists (select 1 from public.profiles where id = auth.uid() and chat_blocked)
  and exists (select 1 from public.live_sessions where id = session_id and ended_at is null));
create policy "chat delete" on public.live_chat for delete to authenticated using (public.can_stream());

create or replace function public.set_chat_block(target uuid, blocked boolean) returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.can_stream() then raise exception 'not allowed'; end if;
  update public.profiles set chat_blocked = blocked where id = target and role <> 'admin';
end $$;
