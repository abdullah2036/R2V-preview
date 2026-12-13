-- Team accounts by request: a person asks to join with a verified email, and an existing team member approves.
create table if not exists team_requests (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text not null,
  password_hash text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  decided_by uuid references users(id) on delete set null
);
create unique index if not exists team_requests_pending_email on team_requests (email) where status = 'pending';
create index if not exists team_requests_created_idx on team_requests (created_at desc);
alter table team_requests enable row level security;

alter table auth_codes drop constraint if exists auth_codes_purpose_check;
alter table auth_codes add constraint auth_codes_purpose_check check (purpose in ('signup', 'login', 'team', 'team_signup'));
