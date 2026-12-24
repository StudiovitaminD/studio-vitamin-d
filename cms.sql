create table public.studio_editors (id uuid primary key references auth.users on delete cascade);
alter table public.studio_editors enable row level security;
create function public.studio_editor() returns boolean language sql stable security definer set search_path='' as $$
  select exists(select 1 from public.studio_editors where id=auth.uid())
$$;
create table public.studio_entries (
 id uuid primary key,
 title text not null check(length(trim(title))>0),
 slug text not null check(slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
 kind text not null check(kind in ('Blog','Work')),
 template text not null,
 status text not null check(status in ('Draft','In review','Published','Archived')),
 content jsonb not null,
 updated timestamptz not null default now(),
 unique(kind,slug)
);
alter table public.studio_entries enable row level security;
grant select on public.studio_entries to anon,authenticated;
grant insert,update on public.studio_entries to authenticated;
create policy published on public.studio_entries for select using(status='Published');
create policy editors on public.studio_entries for all to authenticated using(public.studio_editor()) with check(public.studio_editor());
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('studio-media','studio-media',true,5000000,array['image/jpeg','image/webp','image/png','image/avif']);
create policy studio_upload on storage.objects for insert to authenticated with check(bucket_id='studio-media' and public.studio_editor());
