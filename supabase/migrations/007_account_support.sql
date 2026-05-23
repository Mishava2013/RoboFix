-- Stage 2.6 account management and support requests

create table if not exists public.support_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  category text not null,
  subject text not null,
  message text not null,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint support_requests_category_check check (category in ('bug', 'billing', 'order', 'account', 'other')),
  constraint support_requests_status_check check (status in ('open', 'in_review', 'resolved', 'closed'))
);

create index if not exists idx_support_requests_user_id on public.support_requests (user_id);
create index if not exists idx_support_requests_status on public.support_requests (status);
