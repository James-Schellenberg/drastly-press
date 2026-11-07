-- Storefront component inventory (shared across offers and bundles)

create table if not exists public.storefront_inventory (
  sku text primary key,
  quantity_available integer not null default 0 check (quantity_available >= 0),
  quantity_reserved integer not null default 0 check (quantity_reserved >= 0),
  updated_at timestamptz not null default now(),
  constraint storefront_inventory_reserved_lte_available
    check (quantity_reserved <= quantity_available)
);

drop trigger if exists storefront_inventory_set_updated_at on public.storefront_inventory;
create trigger storefront_inventory_set_updated_at
  before update on public.storefront_inventory
  for each row execute function public.set_updated_at();

insert into public.storefront_inventory (sku, quantity_available) values
  ('book', 500),
  ('bookmark', 500),
  ('sticker', 500),
  ('matchbox', 500),
  ('pencils_3', 500),
  ('compass', 200)
on conflict (sku) do nothing;

create table if not exists public.storefront_inventory_reservations (
  id uuid primary key default gen_random_uuid(),
  stripe_checkout_session_id text not null,
  sku text not null references public.storefront_inventory (sku),
  quantity integer not null check (quantity > 0),
  status text not null default 'held'
    check (status in ('held', 'committed', 'released')),
  created_at timestamptz not null default now(),
  unique (stripe_checkout_session_id, sku)
);

create index if not exists storefront_inventory_reservations_session_idx
  on public.storefront_inventory_reservations (stripe_checkout_session_id);
