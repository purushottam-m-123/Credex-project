create extension if not exists "pgcrypto";

create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists workloads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  provider text not null,
  model text not null,
  requests numeric not null check (requests >= 1),
  input_tokens numeric not null check (input_tokens >= 0),
  output_tokens numeric not null check (output_tokens >= 0),
  task_type text not null,
  quality text not null,
  repeated_prompt numeric not null default 0 check (repeated_prompt between 0 and 100),
  cacheable_input numeric not null default 0 check (cacheable_input between 0 and 100),
  batch_percentage numeric not null default 0 check (batch_percentage between 0 and 100),
  project_name text,
  team_name text,
  environment text not null default 'Production',
  tags jsonb not null default '[]'::jsonb,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists model_pricing (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  model_id text not null unique,
  display_name text not null,
  input_price_per_million numeric,
  output_price_per_million numeric,
  cached_input_price_per_million numeric,
  batch_discount numeric,
  currency text not null default 'USD',
  context_window integer,
  supported_capabilities jsonb not null default '[]'::jsonb,
  pricing_source_url text,
  verification_timestamp timestamptz,
  status text not null default 'DEMO' check (status in ('DEMO','LIVE')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists analyses (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists reports (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  analysis_id uuid references analyses(id),
  public_slug text not null unique,
  is_public boolean not null default true,
  expires_at timestamptz,
  snapshot jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  email text not null,
  name text,
  company text,
  role text,
  monthly_spend_band text,
  report_reference text,
  consent boolean not null default false,
  idempotency_key text,
  created_at timestamptz not null default now(),
  unique(workspace_id, idempotency_key)
);

create table if not exists idempotency_keys (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  key text not null,
  route text not null,
  response jsonb,
  created_at timestamptz not null default now(),
  unique(workspace_id, key, route)
);

create index if not exists workloads_workspace_idx on workloads(workspace_id);
create index if not exists workloads_provider_idx on workloads(workspace_id, provider);
create index if not exists analyses_workspace_idx on analyses(workspace_id);
create index if not exists reports_workspace_idx on reports(workspace_id);
create index if not exists leads_workspace_idx on leads(workspace_id);

alter table workspaces enable row level security;
alter table workloads enable row level security;
alter table model_pricing enable row level security;
alter table analyses enable row level security;
alter table reports enable row level security;
alter table leads enable row level security;
alter table idempotency_keys enable row level security;
