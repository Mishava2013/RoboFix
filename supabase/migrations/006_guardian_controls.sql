-- Stage 2.5 guardian controls and approval workflow

create table if not exists public.guardian_links (
  id uuid primary key default gen_random_uuid(),
  child_user_id uuid not null references public.profiles(id) on delete cascade,
  guardian_email text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint guardian_links_status_check check (status in ('pending', 'active', 'revoked'))
);

create table if not exists public.approval_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  status text not null default 'pending',
  requested_payload jsonb not null default '{}'::jsonb,
  approved_by_email text null,
  resolved_at timestamptz null,
  created_at timestamptz not null default now(),
  constraint approval_requests_type_check check (type in ('manual_order', 'auto_order_enable', 'plan_change')),
  constraint approval_requests_status_check check (status in ('pending', 'approved', 'denied', 'expired'))
);

create index if not exists idx_guardian_links_child_user_id on public.guardian_links (child_user_id);
create index if not exists idx_approval_requests_user_id on public.approval_requests (user_id);
create index if not exists idx_approval_requests_status on public.approval_requests (status);
