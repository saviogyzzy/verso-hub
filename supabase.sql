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
