import {
  pgTable,
  pgEnum,
  uuid,
  text,
  integer,
  boolean,
  numeric,
  jsonb,
  timestamp,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations, type InferSelectModel, type InferInsertModel } from "drizzle-orm";

// ─── Enums ───────────────────────────────────────────────

export const planEnum = pgEnum("plan", [
  "free",
  "starter",
  "growth",
  "scale",
  "agency",
]);

export const userRoleEnum = pgEnum("user_role", [
  "owner",
  "admin",
  "viewer",
]);

export const platformEnum = pgEnum("platform", [
  "google",
  "meta",
  "tiktok",
]);

export const conversionStatusEnum = pgEnum("conversion_status", [
  "sent",
  "retracted",
  "failed",
  "deduplicated",
]);

export const tokenHealthEnum = pgEnum("token_health", [
  "ok",
  "expired",
  "revoked",
  "error",
]);

export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "active",
  "past_due",
  "canceled",
  "trialing",
  "incomplete",
  "incomplete_expired",
  "paused",
  "unpaid",
]);

// ─── Organizations ───────────────────────────────────────

export const organizations = pgTable(
  "organizations",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").unique().notNull(),
    planId: planEnum("plan_id").notNull().default("free"),
    stripeCustomerId: text("stripe_customer_id"),
    stripeSubscriptionId: text("stripe_subscription_id"),
    subscriptionStatus: subscriptionStatusEnum("subscription_status"),
    ordersThisMonth: integer("orders_this_month").notNull().default(0),
    ordersLimit: integer("orders_limit").notNull().default(100),
    storesLimit: integer("stores_limit").notNull().default(1),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("organizations_slug_idx").on(table.slug),
  ]
);

// ─── Users ───────────────────────────────────────────────

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey(), // references auth.users — set at insert time
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    role: userRoleEnum("role").notNull().default("owner"),
    fullName: text("full_name"),
    email: text("email").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("users_org_id_idx").on(table.orgId),
  ]
);

// ─── Shopify Stores ──────────────────────────────────────

export const shopifyStores = pgTable(
  "shopify_stores",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    shopDomain: text("shop_domain").unique().notNull(),
    accessTokenEncrypted: text("access_token_encrypted").notNull(),
    scopes: text("scopes"),
    installedAt: timestamp("installed_at", { withTimezone: true }).notNull().defaultNow(),
    lastSyncAt: timestamp("last_sync_at", { withTimezone: true }),
    isActive: boolean("is_active").notNull().default(true),
  },
  (table) => [
    index("shopify_stores_org_id_idx").on(table.orgId),
    uniqueIndex("shopify_stores_shop_domain_idx").on(table.shopDomain),
  ]
);

// ─── Google Auth Tokens ──────────────────────────────────

export const googleAuthTokens = pgTable(
  "google_auth_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    storeId: uuid("store_id").references(() => shopifyStores.id, {
      onDelete: "set null",
    }),
    accessTokenEncrypted: text("access_token_encrypted"),
    refreshTokenEncrypted: text("refresh_token_encrypted"),
    tokenType: text("token_type"),
    scope: text("scope"),
    expiryDate: timestamp("expiry_date", { withTimezone: true }),
    googleAdsCustomerId: text("google_ads_customer_id"),
    gmcMerchantId: text("gmc_merchant_id"),
    lastRefreshedAt: timestamp("last_refreshed_at", { withTimezone: true }),
    healthStatus: tokenHealthEnum("health_status").notNull().default("ok"),
  },
  (table) => [
    index("google_auth_tokens_org_id_idx").on(table.orgId),
    index("google_auth_tokens_store_id_idx").on(table.storeId),
  ]
);

// ─── Meta Auth Tokens ────────────────────────────────────

export const metaAuthTokens = pgTable(
  "meta_auth_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    storeId: uuid("store_id").references(() => shopifyStores.id, {
      onDelete: "set null",
    }),
    pixelId: text("pixel_id"),
    capiAccessTokenEncrypted: text("capi_access_token_encrypted"),
    adsAccessTokenEncrypted: text("ads_access_token_encrypted"),
    tokenType: text("token_type"),
    expiryDate: timestamp("expiry_date", { withTimezone: true }),
    healthStatus: tokenHealthEnum("health_status").notNull().default("ok"),
  },
  (table) => [
    index("meta_auth_tokens_org_id_idx").on(table.orgId),
    index("meta_auth_tokens_store_id_idx").on(table.storeId),
  ]
);

// ─── TikTok Auth Tokens ──────────────────────────────────

export const tiktokAuthTokens = pgTable(
  "tiktok_auth_tokens",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    storeId: uuid("store_id").references(() => shopifyStores.id, {
      onDelete: "set null",
    }),
    pixelCode: text("pixel_code"),
    accessTokenEncrypted: text("access_token_encrypted"),
    advertiserId: text("advertiser_id"),
    healthStatus: tokenHealthEnum("health_status").notNull().default("ok"),
  },
  (table) => [
    index("tiktok_auth_tokens_org_id_idx").on(table.orgId),
    index("tiktok_auth_tokens_store_id_idx").on(table.storeId),
  ]
);

// ─── Conversion Events ──────────────────────────────────

export const conversionEvents = pgTable(
  "conversion_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    storeId: uuid("store_id")
      .notNull()
      .references(() => shopifyStores.id, { onDelete: "cascade" }),
    orderId: text("order_id").notNull(),
    platform: platformEnum("platform").notNull(),
    clickIdType: text("click_id_type"),
    clickIdValue: text("click_id_value"),
    customerEmailHash: text("customer_email_hash"),
    customerPhoneHash: text("customer_phone_hash"),
    orderValue: numeric("order_value"),
    currency: text("currency"),
    status: conversionStatusEnum("status").notNull().default("sent"),
    matchQuality: numeric("match_quality"),
    platformResponse: jsonb("platform_response"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("conversion_events_org_id_idx").on(table.orgId),
    index("conversion_events_store_id_idx").on(table.storeId),
    index("conversion_events_order_id_idx").on(table.orderId),
  ]
);

// ─── Click Events ────────────────────────────────────────

export const clickEvents = pgTable(
  "click_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    storeId: uuid("store_id")
      .notNull()
      .references(() => shopifyStores.id, { onDelete: "cascade" }),
    visitorId: text("visitor_id").notNull(),
    sessionId: text("session_id"),
    clickIdType: text("click_id_type").notNull(),
    clickIdValue: text("click_id_value").notNull(),
    ipAddressHash: text("ip_address_hash"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("click_events_org_id_idx").on(table.orgId),
    index("click_events_store_id_idx").on(table.storeId),
  ]
);

// ─── Webhook Subscriptions ───────────────────────────────

export const webhookSubscriptions = pgTable(
  "webhook_subscriptions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    storeId: uuid("store_id")
      .notNull()
      .references(() => shopifyStores.id, { onDelete: "cascade" }),
    topic: text("topic").notNull(),
    webhookId: text("webhook_id"),
    lastReceivedAt: timestamp("last_received_at", { withTimezone: true }),
    failureCount: integer("failure_count").notNull().default(0),
  },
  (table) => [
    index("webhook_subscriptions_org_id_idx").on(table.orgId),
    index("webhook_subscriptions_store_id_idx").on(table.storeId),
  ]
);

// ─── Stripe Events ──────────────────────────────────────

export const stripeEvents = pgTable(
  "stripe_events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id, { onDelete: "cascade" }),
    stripeEventId: text("stripe_event_id").unique().notNull(),
    eventType: text("event_type").notNull(),
    eventData: jsonb("event_data"),
    processedAt: timestamp("processed_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    index("stripe_events_org_id_idx").on(table.orgId),
    uniqueIndex("stripe_events_stripe_event_id_idx").on(table.stripeEventId),
  ]
);

// ─── Relations ──────────────────────────────────────────

export const organizationsRelations = relations(organizations, ({ many }) => ({
  users: many(users),
  shopifyStores: many(shopifyStores),
  googleAuthTokens: many(googleAuthTokens),
  metaAuthTokens: many(metaAuthTokens),
  tiktokAuthTokens: many(tiktokAuthTokens),
  conversionEvents: many(conversionEvents),
  clickEvents: many(clickEvents),
  webhookSubscriptions: many(webhookSubscriptions),
  stripeEvents: many(stripeEvents),
}));

export const usersRelations = relations(users, ({ one }) => ({
  organization: one(organizations, {
    fields: [users.orgId],
    references: [organizations.id],
  }),
}));

export const shopifyStoresRelations = relations(shopifyStores, ({ one, many }) => ({
  organization: one(organizations, {
    fields: [shopifyStores.orgId],
    references: [organizations.id],
  }),
  webhookSubscriptions: many(webhookSubscriptions),
  googleAuthTokens: many(googleAuthTokens),
  metaAuthTokens: many(metaAuthTokens),
  tiktokAuthTokens: many(tiktokAuthTokens),
  conversionEvents: many(conversionEvents),
  clickEvents: many(clickEvents),
}));

export const googleAuthTokensRelations = relations(googleAuthTokens, ({ one }) => ({
  organization: one(organizations, {
    fields: [googleAuthTokens.orgId],
    references: [organizations.id],
  }),
  store: one(shopifyStores, {
    fields: [googleAuthTokens.storeId],
    references: [shopifyStores.id],
  }),
}));

export const metaAuthTokensRelations = relations(metaAuthTokens, ({ one }) => ({
  organization: one(organizations, {
    fields: [metaAuthTokens.orgId],
    references: [organizations.id],
  }),
  store: one(shopifyStores, {
    fields: [metaAuthTokens.storeId],
    references: [shopifyStores.id],
  }),
}));

export const tiktokAuthTokensRelations = relations(tiktokAuthTokens, ({ one }) => ({
  organization: one(organizations, {
    fields: [tiktokAuthTokens.orgId],
    references: [organizations.id],
  }),
  store: one(shopifyStores, {
    fields: [tiktokAuthTokens.storeId],
    references: [shopifyStores.id],
  }),
}));

export const conversionEventsRelations = relations(conversionEvents, ({ one }) => ({
  organization: one(organizations, {
    fields: [conversionEvents.orgId],
    references: [organizations.id],
  }),
  store: one(shopifyStores, {
    fields: [conversionEvents.storeId],
    references: [shopifyStores.id],
  }),
}));

export const clickEventsRelations = relations(clickEvents, ({ one }) => ({
  organization: one(organizations, {
    fields: [clickEvents.orgId],
    references: [organizations.id],
  }),
  store: one(shopifyStores, {
    fields: [clickEvents.storeId],
    references: [shopifyStores.id],
  }),
}));

export const webhookSubscriptionsRelations = relations(webhookSubscriptions, ({ one }) => ({
  organization: one(organizations, {
    fields: [webhookSubscriptions.orgId],
    references: [organizations.id],
  }),
  store: one(shopifyStores, {
    fields: [webhookSubscriptions.storeId],
    references: [shopifyStores.id],
  }),
}));

export const stripeEventsRelations = relations(stripeEvents, ({ one }) => ({
  organization: one(organizations, {
    fields: [stripeEvents.orgId],
    references: [organizations.id],
  }),
}));

// ─── Type Exports ────────────────────────────────────────

export type Organization = InferSelectModel<typeof organizations>;
export type NewOrganization = InferInsertModel<typeof organizations>;

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;

export type ShopifyStore = InferSelectModel<typeof shopifyStores>;
export type NewShopifyStore = InferInsertModel<typeof shopifyStores>;

export type GoogleAuthToken = InferSelectModel<typeof googleAuthTokens>;
export type NewGoogleAuthToken = InferInsertModel<typeof googleAuthTokens>;

export type MetaAuthToken = InferSelectModel<typeof metaAuthTokens>;
export type NewMetaAuthToken = InferInsertModel<typeof metaAuthTokens>;

export type TiktokAuthToken = InferSelectModel<typeof tiktokAuthTokens>;
export type NewTiktokAuthToken = InferInsertModel<typeof tiktokAuthTokens>;

export type ConversionEvent = InferSelectModel<typeof conversionEvents>;
export type NewConversionEvent = InferInsertModel<typeof conversionEvents>;

export type ClickEvent = InferSelectModel<typeof clickEvents>;
export type NewClickEvent = InferInsertModel<typeof clickEvents>;

export type WebhookSubscription = InferSelectModel<typeof webhookSubscriptions>;
export type NewWebhookSubscription = InferInsertModel<typeof webhookSubscriptions>;

export type StripeEvent = InferSelectModel<typeof stripeEvents>;
export type NewStripeEvent = InferInsertModel<typeof stripeEvents>;
