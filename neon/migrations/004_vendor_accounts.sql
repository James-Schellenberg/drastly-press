-- Vendor dashboard: retail accounts, distributor attribution, wholesale placeholders
-- Run once in Neon after 003_connector_intros.sql.

create table if not exists public.retail_accounts (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  city text,
  clerk_user_id text unique,
  contact_email text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'active', 'inactive')),
  created_at timestamptz not null default now()
);

create index if not exists retail_accounts_clerk_user_id_idx
  on public.retail_accounts (clerk_user_id)
  where clerk_user_id is not null;

create index if not exists retail_accounts_status_idx
  on public.retail_accounts (status);

create table if not exists public.retail_account_attributions (
  id uuid primary key default gen_random_uuid(),
  retail_account_id uuid not null references public.retail_accounts (id) on delete cascade,
  distributor_user_id uuid not null references public.users (id) on delete cascade,
  attributed_at timestamptz not null default now(),
  commission_rate numeric(5, 4) not null default 0.1000,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create unique index if not exists retail_account_attributions_active_unique_idx
  on public.retail_account_attributions (retail_account_id)
  where active = true;

create index if not exists retail_account_attributions_distributor_idx
  on public.retail_account_attributions (distributor_user_id);

create table if not exists public.wholesale_orders (
  id uuid primary key default gen_random_uuid(),
  retail_account_id uuid not null references public.retail_accounts (id) on delete cascade,
  order_ref text not null,
  total_cents integer not null default 0,
  ordered_at timestamptz not null default now(),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'fulfilled', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists wholesale_orders_retail_account_idx
  on public.wholesale_orders (retail_account_id);

create index if not exists wholesale_orders_ordered_at_idx
  on public.wholesale_orders (ordered_at desc);

create table if not exists public.distributor_commissions (
  id uuid primary key default gen_random_uuid(),
  distributor_user_id uuid not null references public.users (id) on delete cascade,
  retail_account_id uuid not null references public.retail_accounts (id) on delete cascade,
  wholesale_order_id uuid references public.wholesale_orders (id) on delete set null,
  period_month date not null,
  amount_cents integer not null default 0,
  status text not null default 'accrued'
    check (status in ('accrued', 'paid')),
  created_at timestamptz not null default now()
);

create index if not exists distributor_commissions_distributor_idx
  on public.distributor_commissions (distributor_user_id);

create index if not exists distributor_commissions_retail_account_idx
  on public.distributor_commissions (retail_account_id);

create index if not exists distributor_commissions_period_idx
  on public.distributor_commissions (period_month desc);

create index if not exists distributor_commissions_status_idx
  on public.distributor_commissions (status);
