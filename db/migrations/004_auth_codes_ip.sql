-- Remember which IP asked for each code, to limit code emails per IP (protects the Gmail sending quota).
alter table auth_codes add column if not exists ip text;
create index if not exists auth_codes_ip_idx on auth_codes (ip, created_at desc);
create index if not exists auth_codes_created_idx on auth_codes (created_at desc);
