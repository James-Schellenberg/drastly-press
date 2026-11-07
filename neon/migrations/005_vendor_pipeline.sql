-- Vendor trade pipeline: link inquiries, intros, accounts, payouts
-- Run once in Neon after 004_vendor_accounts.sql.

alter table public.contact_inquiries
  add column if not exists pipeline_status text not null default 'open'
    check (pipeline_status in ('open', 'approved', 'declined')),
  add column if not exists retail_account_id uuid references public.retail_accounts (id) on delete set null,
  add column if not exists reviewed_at timestamptz;

create index if not exists contact_inquiries_pipeline_status_idx
  on public.contact_inquiries (pipeline_status)
  where topic = 'retail';

alter table public.connector_intros
  add column if not exists retail_account_id uuid references public.retail_accounts (id) on delete set null;

create index if not exists connector_intros_retail_account_idx
  on public.connector_intros (retail_account_id)
  where retail_account_id is not null;

alter table public.retail_accounts
  add column if not exists contact_inquiry_id uuid references public.contact_inquiries (id) on delete set null,
  add column if not exists source_intro_id uuid references public.connector_intros (id) on delete set null;

alter table public.distributor_commissions
  add column if not exists payout_batch_id uuid;

create table if not exists public.payout_batches (
  id uuid primary key default gen_random_uuid(),
  period_month date not null,
  total_cents integer not null default 0,
  commission_count integer not null default 0,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.distributor_commissions
  drop constraint if exists distributor_commissions_payout_batch_id_fkey;

alter table public.distributor_commissions
  add constraint distributor_commissions_payout_batch_id_fkey
  foreign key (payout_batch_id) references public.payout_batches (id) on delete set null;

create index if not exists payout_batches_period_idx
  on public.payout_batches (period_month desc);
