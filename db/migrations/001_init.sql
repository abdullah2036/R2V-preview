-- Reject2Value schema. Applied by lib/db.ts migrate() (tracked in schema_migrations).
-- RLS is enabled on every table with NO policies: Supabase's public REST API (anon key)
-- sees nothing. The app connects server-side as the database owner, which bypasses RLS.

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  name text not null,
  org_name text not null default '',
  phone text not null default '',
  role text not null check (role in ('owner', 'partner', 'admin')),
  password_hash text,
  job_title text not null default '',
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

create table if not exists auth_codes (
  id bigserial primary key,
  email text not null,
  purpose text not null check (purpose in ('signup', 'login', 'team')),
  code_hash text not null,
  payload jsonb,
  attempts int not null default 0,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists auth_codes_email_idx on auth_codes (email, created_at desc);

create table if not exists submissions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  owner_id uuid not null references users (id) on delete cascade,
  source text not null check (source in ('excel', 'manual', 'sensor')),
  file_name text,
  row_count int not null,
  plant_type text not null default 'seawater' check (plant_type in ('seawater', 'brackish')),
  analysis jsonb not null,
  rvi int not null,
  recommended text not null check (recommended in ('minerals', 'irrigation')),
  status text not null default 'analyzed'
    check (status in ('analyzed', 'verification_requested', 'verified', 'remeasure', 'published')),
  requested_at timestamptz,
  verified_at timestamptz,
  published_at timestamptz,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists submissions_owner_idx on submissions (owner_id, created_at desc);

create table if not exists sample_rows (
  id bigserial primary key,
  submission_id uuid not null references submissions (id) on delete cascade,
  sample_id text,
  sampled_at date,
  mg double precision,
  ca double precision,
  na double precision,
  k double precision,
  cl double precision,
  so4 double precision,
  hco3 double precision,
  ec double precision,          -- reject conductivity, mS/cm
  ph double precision,
  temp_c double precision,
  feed_ec double precision,     -- mS/cm
  recovery double precision,    -- 0..1
  flow_m3d double precision,
  notes text,
  lab_name text,
  extra jsonb
);
create index if not exists sample_rows_sub_idx on sample_rows (submission_id);

create table if not exists lab_results (
  id bigserial primary key,
  submission_id uuid not null unique references submissions (id) on delete cascade,
  mg double precision,
  ca double precision,
  ec double precision,
  recovery_pct double precision,
  diffs jsonb,
  max_diff double precision,
  source text not null default 'manual' check (source in ('manual', 'excel')),
  decision text not null default 'pending' check (decision in ('pending', 'approved', 'remeasure')),
  decided_by uuid references users (id),
  decided_at timestamptz,
  created_at timestamptz not null default now()
);

create sequence if not exists opp_seq start 30;

create table if not exists opportunities (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  submission_id uuid unique references submissions (id) on delete cascade,
  owner_id uuid not null references users (id) on delete cascade,
  product text not null check (product in ('mg', 'ca', 'nacl', 'irrigation')),
  title text not null,
  region text not null,
  rvi int not null,
  confidence text not null default 'high',
  figures jsonb not null,
  recovery_pct double precision,
  verified boolean not null default true,
  views int not null default 0,
  published_at timestamptz not null default now(),
  is_demo boolean not null default false
);

create table if not exists interests (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references opportunities (id) on delete cascade,
  partner_id uuid not null references users (id) on delete cascade,
  message text not null default '',
  stage text not null default 'interest'
    check (stage in ('interest', 'approved', 'nda_signed', 'deal', 'declined')),
  match_score int,
  approved_at timestamptz,
  declined_at timestamptz,
  nda_signed_at timestamptz,
  nda_signer_name text,
  owner_confirmed_at timestamptz,
  partner_confirmed_at timestamptz,
  deal_at timestamptz,
  deal_value numeric,
  commission numeric,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (opportunity_id, partner_id)
);

create table if not exists match_sends (
  opportunity_id uuid not null references opportunities (id) on delete cascade,
  partner_id uuid not null references users (id) on delete cascade,
  sent_at timestamptz not null default now(),
  primary key (opportunity_id, partner_id)
);

create table if not exists faq_questions (
  id bigserial primary key,
  question text not null,
  created_at timestamptz not null default now()
);

create table if not exists device_state (
  owner_id uuid primary key references users (id) on delete cascade,
  calibrated_at timestamptz
);

alter table users enable row level security;
alter table auth_codes enable row level security;
alter table submissions enable row level security;
alter table sample_rows enable row level security;
alter table lab_results enable row level security;
alter table opportunities enable row level security;
alter table interests enable row level security;
alter table match_sends enable row level security;
alter table faq_questions enable row level security;
alter table device_state enable row level security;
