create table if not exists public.contact_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  company text,
  website text,
  need text,
  monthly_revenue text,
  timeline text,
  message text,
  source text not null default 'landing_page',
  status text not null default 'new'
);

create index if not exists contact_leads_created_at_idx on public.contact_leads (created_at desc);
create index if not exists contact_leads_email_idx on public.contact_leads (email);
create index if not exists contact_leads_status_idx on public.contact_leads (status);

alter table public.contact_leads enable row level security;

revoke all on public.contact_leads from anon;
revoke all on public.contact_leads from authenticated;
