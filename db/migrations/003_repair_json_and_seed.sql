-- The first production deploy stored jsonb values as JSON strings (postgres.js encodes jsonb parameters itself and
-- they were already strings). Turn any such values back into objects.
update auth_codes set payload = (payload #>> '{}')::jsonb where jsonb_typeof(payload) = 'string';
update submissions set analysis = (analysis #>> '{}')::jsonb where jsonb_typeof(analysis) = 'string';
update lab_results set diffs = (diffs #>> '{}')::jsonb where jsonb_typeof(diffs) = 'string';
update opportunities set figures = (figures #>> '{}')::jsonb where jsonb_typeof(figures) = 'string';
-- That deploy's demo seed failed after writing its marker; let it run again when no demo rows exist.
delete from schema_migrations where name = 'demo_seed' and not exists (select 1 from users where is_demo);
