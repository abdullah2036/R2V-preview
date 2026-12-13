-- Removing a team member must not be blocked by the lab decisions they made.
alter table lab_results drop constraint if exists lab_results_decided_by_fkey;
alter table lab_results add constraint lab_results_decided_by_fkey
  foreign key (decided_by) references users (id) on delete set null;
