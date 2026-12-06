-- Read-only security checks plus temporary test rows. Everything is rolled back.
BEGIN;
INSERT INTO public.nurys_fan_passes(id,code_hash,alias,active) VALUES
 ('f5a00000-0000-4000-8000-000000000001',encode(sha256(convert_to(repeat('a',64),'UTF8')),'hex'),'Temporary verification',true),
 ('f5a00000-0000-4000-8000-000000000002',encode(sha256(convert_to(repeat('b',64),'UTF8')),'hex'),'Temporary revoked verification',false);
INSERT INTO public.nurys_fan_posts(id,title,body,published,published_at) VALUES
 ('f5a00000-0000-4000-8000-000000000003','Temporary public-to-members check','Temporary check',true,now()),
 ('f5a00000-0000-4000-8000-000000000004','Temporary private draft check','Temporary check',false,NULL);
SET LOCAL ROLE anon;
SELECT NOT has_table_privilege('public.nurys_fan_posts','SELECT') AS anonymous_table_blocked,
 public.nurys_fan_read(repeat('c',64)) IS NULL AS invalid_code_blocked,
 public.nurys_fan_read(repeat('b',64)) IS NULL AS revoked_code_blocked,
 public.nurys_fan_read(repeat('a',64))->>'alias'='Temporary verification' AS valid_code_works,
 EXISTS(SELECT 1 FROM jsonb_array_elements(public.nurys_fan_read(repeat('a',64))->'posts') x WHERE x->>'id'='f5a00000-0000-4000-8000-000000000003') AS published_post_visible,
 NOT EXISTS(SELECT 1 FROM jsonb_array_elements(public.nurys_fan_read(repeat('a',64))->'posts') x WHERE x->>'id'='f5a00000-0000-4000-8000-000000000004') AS draft_hidden;
RESET ROLE;
SET LOCAL ROLE authenticated;
SELECT set_config('request.jwt.claims','{"sub":"00000000-0000-0000-0000-000000000000","role":"authenticated"}',true);
SELECT NOT public.nurys_is_admin() AS non_admin,
 (SELECT count(*) FROM public.nurys_fan_passes)=0 AS passes_hidden,
 (SELECT count(*) FROM public.nurys_fan_posts)=0 AS posts_hidden,
 (SELECT count(*) FROM public.nurys_site_settings WHERE slot='draft')=0 AS settings_draft_hidden,
 (SELECT count(*) FROM public.nurys_site_settings_history)=0 AS settings_history_hidden;
ROLLBACK;
