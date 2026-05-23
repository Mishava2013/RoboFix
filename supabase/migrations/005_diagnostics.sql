-- Stage 2.4 deterministic diagnostics storage

create table if not exists public.scan_inputs (
  id uuid primary key default gen_random_uuid(),
  scan_id uuid not null references public.scans(id) on delete cascade,
  symptoms jsonb not null default '{}'::jsonb,
  usage_context jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.scan_score_breakdowns (
  id uuid primary key default gen_random_uuid(),
  scan_id uuid not null references public.scans(id) on delete cascade,
  battery_score integer null,
  brush_score integer null,
  filter_score integer null,
  wheel_score integer null,
  sensor_score integer null,
  created_at timestamptz not null default now()
);

alter table if exists public.scan_issues
  add column if not exists confidence_score integer null;

create index if not exists idx_scan_inputs_scan_id on public.scan_inputs (scan_id);
create index if not exists idx_scan_score_breakdowns_scan_id on public.scan_score_breakdowns (scan_id);
