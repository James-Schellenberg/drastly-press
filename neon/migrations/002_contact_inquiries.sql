-- Contact form submissions
-- Run once in Neon after 001_initial.sql.

create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  name text not null,
  email text not null,
  organization text,
  message text not null,
  source_path text,
  created_at timestamptz not null default now()
);

create index if not exists contact_inquiries_created_at_idx
  on public.contact_inquiries (created_at desc);

create index if not exists contact_inquiries_topic_idx
  on public.contact_inquiries (topic);
