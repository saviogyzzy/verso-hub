-- Execute uma vez em um projeto Supabase dedicado ao Verso.
create table public.packs (
 id uuid primary key,
 owner uuid not null default auth.uid() references auth.users on delete cascade,
 title text not null check (char_length(trim(title)) between 1 and 64),
 artist text not null check (char_length(trim(artist)) between 1 and 48),
 tracks integer not null check (tracks between 1 and 100),
 object_name text unique not null check (object_name=owner::text||'/'||id::text||'.zip'),
 created_at timestamptz not null default now()
);
alter table public.packs enable row level security;
revoke all on public.packs from anon, authenticated;
grant select on public.packs to anon,authenticated;
grant insert(id,owner,title,artist,tracks,object_name),delete on public.packs to authenticated;
create policy browse on public.packs for select using (true);
create policy own_post on public.packs for insert to authenticated with check (owner=auth.uid());
create policy remove_post on public.packs for delete to authenticated using (owner=auth.uid());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('verso-packs','verso-packs',false,52428800,array['application/zip']);
create policy pack_write on storage.objects for insert to authenticated with check (bucket_id='verso-packs' and (storage.foldername(name))[1]=auth.uid()::text and storage.extension(name)='zip');
create policy pack_read on storage.objects for select using (bucket_id='verso-packs' and ((storage.foldername(name))[1]=auth.uid()::text or exists(select 1 from public.packs p where p.object_name=storage.objects.name)));
create policy pack_remove on storage.objects for delete to authenticated using (bucket_id='verso-packs' and (storage.foldername(name))[1]=auth.uid()::text);

create table public.lyrics (
 song_key text primary key check (char_length(song_key) between 3 and 260),
 owner uuid not null default auth.uid() references auth.users on delete cascade,
 title text not null check (char_length(trim(title)) between 1 and 120),
 artist text not null check (char_length(trim(artist)) between 1 and 120),
 lrc text not null check (octet_length(lrc) between 8 and 100000 and lrc ~ '\[[0-9]+:[0-9]+'),
 look jsonb not null check (jsonb_typeof(look)='object' and octet_length(look::text)<8192),
 created_at timestamptz not null default now()
);
alter table public.lyrics enable row level security;
revoke all on public.lyrics from anon,authenticated;
grant select on public.lyrics to anon,authenticated;
grant insert(song_key,title,artist,lrc,look),delete on public.lyrics to authenticated;
create policy read_lyrics on public.lyrics for select using(true);
create policy post_lyrics on public.lyrics for insert to authenticated with check(owner=auth.uid());
create policy remove_lyrics on public.lyrics for delete to authenticated using(owner=auth.uid());

begin;
create schema if not exists verso_private;
revoke all on schema verso_private from public;
grant usage on schema verso_private to authenticated;
create or replace function verso_private.allowed_write() returns boolean language sql stable security definer set search_path = '' as $$
select (select auth.uid()) is not null and (coalesce(auth.jwt()->>'aal','')='aal2' or not exists(select 1 from auth.mfa_factors where user_id=auth.uid() and status='verified'));
$$;
revoke all on function verso_private.allowed_write() from public,anon;
grant execute on function verso_private.allowed_write() to authenticated;
create policy mfa_insert on public.packs as restrictive for insert to authenticated with check ((select verso_private.allowed_write()));
create policy mfa_delete on public.packs as restrictive for delete to authenticated using ((select verso_private.allowed_write()));
create policy mfa_insert on public.lyrics as restrictive for insert to authenticated with check ((select verso_private.allowed_write()));
create policy mfa_delete on public.lyrics as restrictive for delete to authenticated using ((select verso_private.allowed_write()));
create policy mfa_insert on storage.objects as restrictive for insert to authenticated with check ((select verso_private.allowed_write()));
create policy mfa_delete on storage.objects as restrictive for delete to authenticated using ((select verso_private.allowed_write()));
commit;

begin;
create table public.verso_profiles (
 owner uuid primary key default auth.uid() references auth.users on delete cascade,
 display_name text not null check (char_length(trim(display_name)) between 1 and 28),
 avatar text check(avatar is null or (octet_length(avatar) <= 65536 and avatar ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'))
);
alter table public.verso_profiles enable row level security;
revoke all on public.verso_profiles from anon,authenticated;
grant select, insert, update(display_name,avatar,owner), delete on public.verso_profiles to authenticated;
create policy private_profile on public.verso_profiles for all to authenticated using (owner=(select auth.uid()) and (select verso_private.allowed_write())) with check (owner=(select auth.uid()) and (select verso_private.allowed_write()));
commit;
