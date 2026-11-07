-- Unified fulfillment queue: retail consumer orders + wholesale trade orders
-- Run once in Neon after 006_distributor_applications.sql.

-- Retail consumer orders: shipping + fulfillment tracking
alter table public.orders
  add column if not exists order_ref text,
  add column if not exists shipping_address jsonb,
  add column if not exists fulfillment_status text not null default 'pending'
    check (fulfillment_status in ('pending', 'shipped', 'cancelled')),
  add column if not exists packing_profile text
    check (packing_profile is null or packing_profile in ('retail', 'wholesale')),
  add column if not exists packing_instructions_id uuid,
  add column if not exists shipped_at timestamptz;

create index if not exists orders_fulfillment_status_idx
  on public.orders (fulfillment_status)
  where fulfillment_status = 'pending';

-- Wholesale trade orders: line items + shipping for warehouse partners
alter table public.wholesale_orders
  add column if not exists line_items jsonb not null default '[]'::jsonb,
  add column if not exists shipping_address jsonb,
  add column if not exists fulfillment_status text not null default 'pending'
    check (fulfillment_status in ('pending', 'shipped', 'cancelled')),
  add column if not exists packing_profile text
    check (packing_profile is null or packing_profile in ('retail', 'wholesale')),
  add column if not exists packing_instructions_id uuid,
  add column if not exists shipped_at timestamptz;

create index if not exists wholesale_orders_fulfillment_status_idx
  on public.wholesale_orders (fulfillment_status)
  where fulfillment_status = 'pending';

-- Backfill wholesale rows created before this migration
update public.wholesale_orders
set fulfillment_status = 'shipped', shipped_at = coalesce(shipped_at, ordered_at)
where status = 'fulfilled' and fulfillment_status = 'pending';

update public.wholesale_orders
set packing_profile = 'wholesale'
where packing_profile is null;

update public.orders
set packing_profile = 'retail'
where packing_profile is null;

-- Unified read model for the fulfillment dashboard
create or replace view public.fulfillment_queue as
select
  o.id,
  'retail'::text as channel,
  coalesce(o.order_ref, 'R-' || left(o.id::text, 8)) as order_ref,
  o.total_cents,
  o.items as line_items,
  o.shipping_address,
  coalesce(o.packing_profile, 'retail') as packing_profile,
  o.packing_instructions_id,
  o.fulfillment_status,
  o.shipped_at,
  o.created_at as ordered_at
from public.orders o
where o.fulfillment_status != 'cancelled'
  and o.status not in ('cancelled')

union all

select
  wo.id,
  'wholesale'::text as channel,
  wo.order_ref,
  wo.total_cents,
  wo.line_items,
  wo.shipping_address,
  coalesce(wo.packing_profile, 'wholesale') as packing_profile,
  wo.packing_instructions_id,
  wo.fulfillment_status,
  wo.shipped_at,
  wo.ordered_at
from public.wholesale_orders wo
where wo.fulfillment_status != 'cancelled'
  and wo.status in ('confirmed', 'fulfilled');
