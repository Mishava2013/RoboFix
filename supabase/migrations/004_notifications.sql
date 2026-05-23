-- Stage 2.3 notifications and delivery queue

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  read_at timestamptz null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint notifications_type_check check (
    type in (
      'care_task_due',
      'scan_reminder',
      'order_created',
      'order_status_changed',
      'billing_status_changed',
      'auto_order_created',
      'account_notice'
    )
  )
);

create table if not exists public.notification_deliveries (
  id uuid primary key default gen_random_uuid(),
  notification_id uuid not null references public.notifications(id) on delete cascade,
  channel text not null,
  status text not null default 'pending',
  attempted_at timestamptz null,
  delivered_at timestamptz null,
  error_message text null,
  created_at timestamptz not null default now(),
  constraint notification_deliveries_channel_check check (channel in ('in_app', 'email')),
  constraint notification_deliveries_status_check check (status in ('pending', 'sent', 'failed', 'skipped'))
);

create index if not exists idx_notifications_user_created on public.notifications (user_id, created_at desc);
create index if not exists idx_notification_deliveries_notification on public.notification_deliveries (notification_id);

alter table if exists public.notifications enable row level security;
alter table if exists public.notification_deliveries enable row level security;

drop policy if exists "notifications_select_own" on public.notifications;
create policy "notifications_select_own"
on public.notifications
for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "notification_deliveries_select_own" on public.notification_deliveries;
create policy "notification_deliveries_select_own"
on public.notification_deliveries
for select
to authenticated
using (
  exists (
    select 1 from public.notifications n
    where n.id = notification_deliveries.notification_id
      and n.user_id = auth.uid()
  )
);

-- client write policies intentionally omitted; writes should happen via backend/service role.
