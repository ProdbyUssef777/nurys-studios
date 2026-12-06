-- NURYS V3 Fan Pass. Separate tables, no Auth signup or existing CMS changes.
BEGIN;
CREATE TABLE IF NOT EXISTS public.nurys_fan_passes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 code_hash text UNIQUE NOT NULL CHECK (code_hash ~ '^[a-f0-9]{64}$'),
 alias text NOT NULL CHECK (char_length(alias) BETWEEN 1 AND 60),
 active boolean NOT NULL DEFAULT true,
 alerts boolean NOT NULL DEFAULT false,
 last_seen timestamptz NOT NULL DEFAULT now(),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS public.nurys_fan_posts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 160),
 body text NOT NULL CHECK (char_length(body) BETWEEN 1 AND 8000),
 published boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now(),
 published_at timestamptz
);
ALTER TABLE public.nurys_fan_passes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nurys_fan_posts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.nurys_fan_passes, public.nurys_fan_posts FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.nurys_fan_passes, public.nurys_fan_posts TO authenticated;
DROP POLICY IF EXISTS nurys_fan_pass_admin ON public.nurys_fan_passes;
CREATE POLICY nurys_fan_pass_admin ON public.nurys_fan_passes FOR ALL TO authenticated USING (public.nurys_is_admin()) WITH CHECK (public.nurys_is_admin());
DROP POLICY IF EXISTS nurys_fan_post_admin ON public.nurys_fan_posts;
CREATE POLICY nurys_fan_post_admin ON public.nurys_fan_posts FOR ALL TO authenticated USING (public.nurys_is_admin()) WITH CHECK (public.nurys_is_admin());
CREATE OR REPLACE FUNCTION public.nurys_fan_read(p_code text)
RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE m public.nurys_fan_passes%ROWTYPE; result jsonb;
BEGIN
 IF p_code IS NULL OR p_code !~ '^[a-f0-9]{64}$' THEN RETURN NULL; END IF;
 SELECT * INTO m FROM public.nurys_fan_passes WHERE code_hash=pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_code,'UTF8')),'hex') AND active;
 IF NOT FOUND THEN RETURN NULL; END IF;
 SELECT coalesce(pg_catalog.jsonb_agg(pg_catalog.to_jsonb(p) ORDER BY p.published_at DESC),'[]'::jsonb) INTO result FROM (SELECT id,title,body,published_at FROM public.nurys_fan_posts WHERE published AND published_at<=now() ORDER BY published_at DESC LIMIT 50) p;
 RETURN pg_catalog.jsonb_build_object('id',m.id,'alias',m.alias,'alerts',m.alerts,'last_seen',m.last_seen,'posts',result);
END; $$;
CREATE OR REPLACE FUNCTION public.nurys_fan_preference(p_code text,p_alerts boolean,p_seen boolean)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
 IF p_code IS NULL OR p_code !~ '^[a-f0-9]{64}$' THEN RETURN false; END IF;
 UPDATE public.nurys_fan_passes SET alerts=coalesce(p_alerts,alerts),last_seen=CASE WHEN p_seen THEN now() ELSE last_seen END WHERE code_hash=pg_catalog.encode(pg_catalog.sha256(pg_catalog.convert_to(p_code,'UTF8')),'hex') AND active;
 RETURN FOUND;
END; $$;
REVOKE ALL ON FUNCTION public.nurys_fan_read(text),public.nurys_fan_preference(text,boolean,boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.nurys_fan_read(text),public.nurys_fan_preference(text,boolean,boolean) TO anon, authenticated;
COMMIT;
