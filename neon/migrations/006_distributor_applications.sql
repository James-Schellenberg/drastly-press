-- Distributor applications use contact_inquiries (topic = 'distributor')
-- with pipeline_status from 005. No schema change required; this file
-- documents the topic for migrations run in order.

-- Ensure pipeline_status exists on older installs that skipped 005 partial runs:
alter table public.contact_inquiries
  add column if not exists pipeline_status text not null default 'open'
    check (pipeline_status in ('open', 'approved', 'declined'));
