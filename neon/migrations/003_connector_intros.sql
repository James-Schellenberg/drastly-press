-- Connector intro submissions (vendor dashboard)
-- Run once in Neon after 002_contact_inquiries.sql.

create table if not exists public.connector_intros (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  shop_name text not null,
  city text not null,
  contact_name text,
  contact_email text,
  notes text,
  status text not null default 'submitted'
    check (status in ('submitted', 'in_conversation', 'activated')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists connector_intros_set_updated_at on public.connector_intros;
create trigger connector_intros_set_updated_at
  before update on public.connector_intros
  for each row execute function public.set_updated_at();

create index if not exists connector_intros_user_id_idx
  on public.connector_intros (user_id);

create index if not exists connector_intros_created_at_idx
  on public.connector_intros (created_at desc);
