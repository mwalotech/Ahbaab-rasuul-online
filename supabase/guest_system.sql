-- Endesha mara moja kwenye Supabase SQL Editor (ni salama kurudia).
-- Inaonyesha IDADI tu ya waliojisajili kwenye Home, bila kufichua majina wala email.
create or replace function public.member_count() returns bigint language sql security definer set search_path = public stable as $$
  select count(*) from public.profiles $$;
grant execute on function public.member_count() to anon, authenticated;
