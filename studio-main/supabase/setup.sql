-- Run this script in the Supabase SQL editor.
-- It creates the messages table, RLS policies, realtime publication, and uploads bucket.

create extension if not exists pgcrypto;

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

drop policy if exists "Allow anon insert messages" on public.messages;
create policy "Allow anon insert messages"
on public.messages
for insert
to anon
with check (true);

drop policy if exists "Allow anon select messages" on public.messages;
create policy "Allow anon select messages"
on public.messages
for select
to anon
using (true);

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'messages'
  ) then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;

insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read uploads" on storage.objects;
create policy "Public read uploads"
on storage.objects
for select
to public
using (bucket_id = 'uploads');

drop policy if exists "Public upload uploads" on storage.objects;
create policy "Public upload uploads"
on storage.objects
for insert
to public
with check (bucket_id = 'uploads');
