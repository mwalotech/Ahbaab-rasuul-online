-- Endesha baada ya users_chat.sql
create table if not exists public.site_settings (id int primary key check (id = 1), data jsonb not null);
alter table public.site_settings enable row level security;
drop policy if exists "settings read" on public.site_settings;
drop policy if exists "settings admin" on public.site_settings;
create policy "settings read" on public.site_settings for select using (true);
create policy "settings admin" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop trigger if exists audit on public.site_settings;
create trigger audit after insert or update on public.site_settings for each row execute function public.write_log();
-- Futa content za mfano (kama seed.sql iliwahi kuendeshwa)
delete from public.content_items where data->>'isSample' = 'true';
