-- Stage 2.1 billing and subscription sync schema

alter table if exists public.user_plans
  add column if not exists stripe_customer_id text,
  add column if not exists stripe_subscription_id text,
  add column if not exists stripe_price_id text,
  add column if not exists current_period_end timestamptz,
  add column if not exists cancel_at_period_end boolean not null default false,
  add column if not exists billing_status text not null default 'none';

alter table if exists public.user_plans
  drop constraint if exists user_plans_billing_status_check;

alter table if exists public.user_plans
  add constraint user_plans_billing_status_check
  check (billing_status in ('none', 'active', 'trialing', 'past_due', 'canceled', 'incomplete', 'unpaid'));

create index if not exists idx_user_plans_stripe_customer_id on public.user_plans (stripe_customer_id);
create index if not exists idx_user_plans_stripe_subscription_id on public.user_plans (stripe_subscription_id);
create index if not exists idx_user_plans_billing_status on public.user_plans (billing_status);

create table if not exists public.subscription_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid null references public.profiles(id) on delete set null,
  stripe_customer_id text null,
  stripe_subscription_id text null,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_subscription_events_user_id on public.subscription_events (user_id);
create index if not exists idx_subscription_events_event_type on public.subscription_events (event_type);

alter table if exists public.user_plans enable row level security;
alter table if exists public.subscription_events enable row level security;

drop policy if exists "user_plans_select_own" on public.user_plans;
create policy "user_plans_select_own"
on public.user_plans
for select
using (auth.uid() = user_id);

drop policy if exists "subscription_events_select_own" on public.subscription_events;
create policy "subscription_events_select_own"
on public.subscription_events
for select
using (auth.uid() = user_id);

-- no client-side update/insert policy is added for billing fields;
-- billing writes should be service-role only via backend webhook/service code.
