-- Drastly Studio — initial account schema
-- Run once in Neon: Dashboard → SQL Editor → paste and run.

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text not null unique,
  email text not null,
  display_name text,
  desk_tier text not null default 'free'
    check (desk_tier in ('free', 'reader', 'patron')),
  stripe_customer_id text unique,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists users_set_updated_at on public.users;
create trigger users_set_updated_at
  before update on public.users
  for each row execute function public.set_updated_at();

create table if not exists public.email_preferences (
  user_id uuid primary key references public.users (id) on delete cascade,
  desk_writing boolean not null default true,
  drop_alerts boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists email_preferences_set_updated_at on public.email_preferences;
create trigger email_preferences_set_updated_at
  before update on public.email_preferences
  for each row execute function public.set_updated_at();

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users (id) on delete set null,
  stripe_payment_intent_id text unique,
  stripe_checkout_session_id text,
  status text not null default 'pending',
  currency text not null default 'usd',
  total_cents integer not null default 0,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists orders_user_id_idx on public.orders (user_id);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  stripe_subscription_id text not null unique,
  tier text not null check (tier in ('reader', 'patron')),
  status text not null,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists subscriptions_set_updated_at on public.subscriptions;
create trigger subscriptions_set_updated_at
  before update on public.subscriptions
  for each row execute function public.set_updated_at();

create index if not exists subscriptions_user_id_idx on public.subscriptions (user_id);

create table if not exists public.desk_entitlements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  content_slug text not null,
  granted_at timestamptz not null default now(),
  unique (user_id, content_slug)
);

create index if not exists desk_entitlements_user_id_idx
  on public.desk_entitlements (user_id);
