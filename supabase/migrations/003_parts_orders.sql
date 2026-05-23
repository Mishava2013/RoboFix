-- Stage 2.2 parts catalog and order flow (robot_vacuum only)

create table if not exists public.parts_catalog (
  id uuid primary key default gen_random_uuid(),
  robot_type text not null default 'robot_vacuum',
  part_type text not null,
  name text not null,
  description text not null,
  compatible_brands text[] null,
  compatible_models text[] null,
  difficulty text not null,
  approved boolean not null default true,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint parts_catalog_robot_type_check check (robot_type = 'robot_vacuum'),
  constraint parts_catalog_part_type_check check (part_type in ('filter', 'side_brush', 'main_brush', 'battery', 'wheel', 'sensor_cleaning_kit')),
  constraint parts_catalog_difficulty_check check (difficulty in ('easy', 'medium', 'hard'))
);

create table if not exists public.supplier_products (
  id uuid primary key default gen_random_uuid(),
  part_id uuid not null references public.parts_catalog(id) on delete cascade,
  supplier_name text not null,
  supplier_sku text null,
  price_cents integer not null check (price_cents >= 0),
  currency text not null default 'USD',
  in_stock boolean not null default true,
  purchase_url text null,
  approved_supplier boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'draft',
  source text not null,
  total_cents integer not null default 0 check (total_cents >= 0),
  currency text not null default 'USD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_status_check check (status in ('draft', 'submitted', 'confirmed', 'shipped', 'delivered', 'canceled', 'failed')),
  constraint orders_source_check check (source in ('manual', 'auto_order'))
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  part_id uuid not null references public.parts_catalog(id),
  supplier_product_id uuid not null references public.supplier_products(id),
  quantity integer not null default 1 check (quantity > 0),
  unit_price_cents integer not null check (unit_price_cents >= 0),
  created_at timestamptz not null default now()
);

create index if not exists idx_parts_catalog_active_approved on public.parts_catalog (active, approved);
create index if not exists idx_supplier_products_part on public.supplier_products (part_id, approved_supplier, in_stock);
create index if not exists idx_orders_user_id on public.orders (user_id);
create index if not exists idx_order_items_order_id on public.order_items (order_id);

alter table if exists public.parts_catalog enable row level security;
alter table if exists public.supplier_products enable row level security;
alter table if exists public.orders enable row level security;
alter table if exists public.order_items enable row level security;

-- catalog read-only for authenticated users when active + approved.
drop policy if exists "parts_catalog_read_active_approved" on public.parts_catalog;
create policy "parts_catalog_read_active_approved"
on public.parts_catalog
for select
to authenticated
using (active = true and approved = true);

drop policy if exists "supplier_products_read_active_approved" on public.supplier_products;
create policy "supplier_products_read_active_approved"
on public.supplier_products
for select
to authenticated
using (
  approved_supplier = true
  and exists (
    select 1 from public.parts_catalog pc
    where pc.id = supplier_products.part_id
      and pc.active = true
      and pc.approved = true
  )
);

-- users can read their own orders and items.
drop policy if exists "orders_select_own" on public.orders;
create policy "orders_select_own"
on public.orders
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "order_items_select_own" on public.order_items;
create policy "order_items_select_own"
on public.order_items
for select
to authenticated
using (
  exists (
    select 1 from public.orders o
    where o.id = order_items.order_id
      and o.user_id = auth.uid()
  )
);

-- authenticated users can create manual orders for themselves.
drop policy if exists "orders_insert_manual_own" on public.orders;
create policy "orders_insert_manual_own"
on public.orders
for insert
to authenticated
with check (auth.uid() = user_id and source = 'manual');

drop policy if exists "order_items_insert_own_order" on public.order_items;
create policy "order_items_insert_own_order"
on public.order_items
for insert
to authenticated
with check (
  exists (
    select 1 from public.orders o
    where o.id = order_items.order_id
      and o.user_id = auth.uid()
      and o.source in ('manual', 'auto_order')
  )
);

-- no update/delete policies are created for catalog or supplier data (read-only from clients).
