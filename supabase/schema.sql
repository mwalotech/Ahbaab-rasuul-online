-- Ahbaab Rasuul Online: database schema. Run once in Supabase: SQL Editor > New query > paste > Run.
-- Security model: Row Level Security (RLS) is the authority. The browser only holds the public anon key.

-- 1. Profiles (role per user) -------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- Security definer avoids recursive RLS when policies check the caller's role.
create or replace function public.is_admin()
returns boolean language sql security definer set search_path = public stable as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email) values (new.id, new.email) on conflict do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Users can read their own profile; admins can read all. Nobody can change roles from the client.
drop policy if exists "profiles read own or admin" on public.profiles;
create policy "profiles read own or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());

-- 2. Content (videos, archive, library, audio tracks, updates, faqs) -----------
create table if not exists public.content_items (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('videos','archive','library','audioTracks','updates','faqs')),
  data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists content_items_kind_idx on public.content_items (kind, created_at);
alter table public.content_items enable row level security;

drop policy if exists "content public read" on public.content_items;
drop policy if exists "content admin insert" on public.content_items;
drop policy if exists "content admin update" on public.content_items;
drop policy if exists "content admin delete" on public.content_items;
create policy "content public read" on public.content_items for select using (true);
create policy "content admin insert" on public.content_items for insert to authenticated with check (public.is_admin());
create policy "content admin update" on public.content_items for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "content admin delete" on public.content_items for delete to authenticated using (public.is_admin());

-- 3. Contact messages and feedback (anyone can submit, only admins can read) ----
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  subject text not null check (char_length(subject) between 1 and 200),
  message text not null check (char_length(message) between 10 and 5000),
  created_at timestamptz not null default now()
);
create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('idea','problem','praise')),
  message text not null check (char_length(message) between 10 and 5000),
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
alter table public.feedback enable row level security;

drop policy if exists "contact insert" on public.contact_messages;
drop policy if exists "contact admin read" on public.contact_messages;
drop policy if exists "feedback insert" on public.feedback;
drop policy if exists "feedback admin read" on public.feedback;
create policy "contact insert" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "contact admin read" on public.contact_messages for select to authenticated using (public.is_admin());
create policy "feedback insert" on public.feedback for insert to anon, authenticated with check (true);
create policy "feedback admin read" on public.feedback for select to authenticated using (public.is_admin());

-- 4. Storage bucket for uploaded media (public read, admin write) --------------
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', true, 52428800)
on conflict (id) do update set public = true, file_size_limit = 52428800;

drop policy if exists "media public read" on storage.objects;
drop policy if exists "media admin insert" on storage.objects;
drop policy if exists "media admin update" on storage.objects;
drop policy if exists "media admin delete" on storage.objects;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media' and public.is_admin());
create policy "media admin update" on storage.objects for update to authenticated using (bucket_id = 'media' and public.is_admin());
create policy "media admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media' and public.is_admin());
