create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  email text check (email is null or char_length(email) <= 254),
  phone text check (phone is null or char_length(phone) <= 40),
  service text check (service is null or char_length(service) <= 160),
  source text check (source is null or char_length(source) <= 120),
  status text not null default 'New' check (status in ('New','Contacted','Waiting for response','Interested','Recovered','Converted','Lost')),
  notes text check (notes is null or char_length(notes) <= 4000),
  created_at timestamptz not null default now(),
  last_contact_at timestamptz
);

create index if not exists leads_user_created_idx on public.leads (user_id, created_at desc);

alter table public.leads enable row level security;

create policy "Owners can view their leads" on public.leads
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owners can add their leads" on public.leads
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Owners can update their leads" on public.leads
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "Owners can delete their leads" on public.leads
  for delete to authenticated using ((select auth.uid()) = user_id);
