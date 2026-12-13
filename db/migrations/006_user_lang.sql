-- Interface language each account last used, so emails can be sent in the same language.
alter table users add column if not exists lang text not null default 'ar';
alter table users drop constraint if exists users_lang_check;
alter table users add constraint users_lang_check check (lang in ('ar', 'en'));
alter table team_requests add column if not exists lang text not null default 'ar';
