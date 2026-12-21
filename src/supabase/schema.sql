-- 1. Create scans table
create table if not exists public.scans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  image_url text not null,
  title text not null,
  category text not null check (
    category in ('Recyclable', 'Compost', 'Landfill', 'Hazardous', 'E-Waste')
  ),
  description text not null,
  reusability_percentage integer not null check (
    reusability_percentage >= 0 and reusability_percentage <= 100
  ),
  disposal_instructions text not null,
  cleaning_guidance text,
  more_info jsonb not null,
  created_at timestamptz not null default now()
);

-- Index for fetching a user's recent scans in descending order
create index if not exists scans_user_created_idx
  on public.scans (user_id, created_at desc);

-- 2. Enable Row Level Security (RLS) on scans
alter table public.scans enable row level security;

create policy "Users can view their own scans"
  on public.scans
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own scans"
  on public.scans
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can delete their own scans"
  on public.scans
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- 3. Create Storage bucket for scan images
insert into storage.buckets (id, name, public)
values ('scan-images', 'scan-images', true)
on conflict (id) do nothing;

-- Storage RLS policies (each user stores files under <user_id>/<filename>)
create policy "Users can upload their own scan images"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'scan-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "Anyone can view scan images"
  on storage.objects
  for select
  to public
  using (bucket_id = 'scan-images');

create policy "Users can delete their own scan images"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'scan-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
