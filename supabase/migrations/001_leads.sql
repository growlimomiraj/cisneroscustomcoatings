-- Leads table for the commercial flooring landing page.
create table if not exists public.leads (
  id            bigint generated always as identity primary key,
  name          text not null,
  company       text,
  phone         text not null,
  email         text not null,
  facility_type text,
  service       text,
  sqft          text,
  service_line  text not null default 'commercial',
  gclid         text,
  utm_source    text,
  utm_medium    text,
  utm_campaign  text,
  created_at    timestamptz not null default now()
);

-- Only the server (service role key) writes; no public access.
alter table public.leads enable row level security;
