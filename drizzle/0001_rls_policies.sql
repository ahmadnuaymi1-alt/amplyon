-- Row Level Security policies for multi-tenant isolation
-- All tables with org_id get tenant-scoped RLS
-- Service role bypasses RLS for worker/admin operations

-- ═══════════════════════════════════════════════════
-- Enable RLS on all tables
-- ═══════════════════════════════════════════════════

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopify_stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE google_auth_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE meta_auth_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE tiktok_auth_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversion_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE click_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE webhook_subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE stripe_events ENABLE ROW LEVEL SECURITY;

-- ═══════════════════════════════════════════════════
-- Tenant isolation policies (authenticated users)
-- JWT claim: auth.jwt() ->> 'org_id'
-- ═══════════════════════════════════════════════════

-- organizations: users can only see their own org
CREATE POLICY "org_isolation_select" ON organizations
  FOR SELECT TO authenticated
  USING (id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "org_isolation_update" ON organizations
  FOR UPDATE TO authenticated
  USING (id = (auth.jwt() ->> 'org_id')::uuid);

-- users: scoped to org
CREATE POLICY "users_org_isolation_select" ON users
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "users_org_isolation_insert" ON users
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "users_org_isolation_update" ON users
  FOR UPDATE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- shopify_stores
CREATE POLICY "shopify_stores_org_select" ON shopify_stores
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "shopify_stores_org_insert" ON shopify_stores
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "shopify_stores_org_update" ON shopify_stores
  FOR UPDATE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "shopify_stores_org_delete" ON shopify_stores
  FOR DELETE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- google_auth_tokens
CREATE POLICY "google_auth_tokens_org_select" ON google_auth_tokens
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "google_auth_tokens_org_insert" ON google_auth_tokens
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "google_auth_tokens_org_update" ON google_auth_tokens
  FOR UPDATE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "google_auth_tokens_org_delete" ON google_auth_tokens
  FOR DELETE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- meta_auth_tokens
CREATE POLICY "meta_auth_tokens_org_select" ON meta_auth_tokens
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "meta_auth_tokens_org_insert" ON meta_auth_tokens
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "meta_auth_tokens_org_update" ON meta_auth_tokens
  FOR UPDATE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "meta_auth_tokens_org_delete" ON meta_auth_tokens
  FOR DELETE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- tiktok_auth_tokens
CREATE POLICY "tiktok_auth_tokens_org_select" ON tiktok_auth_tokens
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "tiktok_auth_tokens_org_insert" ON tiktok_auth_tokens
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "tiktok_auth_tokens_org_update" ON tiktok_auth_tokens
  FOR UPDATE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "tiktok_auth_tokens_org_delete" ON tiktok_auth_tokens
  FOR DELETE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- conversion_events
CREATE POLICY "conversion_events_org_select" ON conversion_events
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "conversion_events_org_insert" ON conversion_events
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- click_events
CREATE POLICY "click_events_org_select" ON click_events
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "click_events_org_insert" ON click_events
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- webhook_subscriptions
CREATE POLICY "webhook_subscriptions_org_select" ON webhook_subscriptions
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "webhook_subscriptions_org_insert" ON webhook_subscriptions
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "webhook_subscriptions_org_update" ON webhook_subscriptions
  FOR UPDATE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "webhook_subscriptions_org_delete" ON webhook_subscriptions
  FOR DELETE TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- stripe_events
CREATE POLICY "stripe_events_org_select" ON stripe_events
  FOR SELECT TO authenticated
  USING (org_id = (auth.jwt() ->> 'org_id')::uuid);

CREATE POLICY "stripe_events_org_insert" ON stripe_events
  FOR INSERT TO authenticated
  WITH CHECK (org_id = (auth.jwt() ->> 'org_id')::uuid);

-- ═══════════════════════════════════════════════════
-- Service role bypass policies
-- The service_role bypasses RLS by default in Supabase,
-- but we add explicit policies for clarity and safety.
-- ═══════════════════════════════════════════════════

CREATE POLICY "service_role_all_organizations" ON organizations
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_users" ON users
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_shopify_stores" ON shopify_stores
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_google_auth_tokens" ON google_auth_tokens
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_meta_auth_tokens" ON meta_auth_tokens
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_tiktok_auth_tokens" ON tiktok_auth_tokens
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_conversion_events" ON conversion_events
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_click_events" ON click_events
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_webhook_subscriptions" ON webhook_subscriptions
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "service_role_all_stripe_events" ON stripe_events
  FOR ALL TO service_role USING (true) WITH CHECK (true);
