import { z } from "zod";

// ── API Version ────────────────────────────────────────────────────

export const SHOPIFY_API_VERSION = "2025-01";

// ── Request Schemas ────────────────────────────────────────────────

export const connectStoreSchema = z.object({
  shopDomain: z
    .string()
    .min(1, "Shop domain is required")
    .regex(
      /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/,
      "Shop domain must be a valid *.myshopify.com domain"
    )
    .transform((v) => v.toLowerCase()),
  accessToken: z
    .string()
    .min(1, "Access token is required")
    .startsWith("shpat_", "Access token must start with 'shpat_'"),
});

export type ConnectStoreInput = z.infer<typeof connectStoreSchema>;

export const disconnectStoreSchema = z.object({
  storeId: z.string().uuid("Store ID must be a valid UUID"),
});

export type DisconnectStoreInput = z.infer<typeof disconnectStoreSchema>;

export const verifyStoreSchema = z.object({
  storeId: z.string().uuid("Store ID must be a valid UUID"),
});

export type VerifyStoreInput = z.infer<typeof verifyStoreSchema>;

// ── Shopify API Response Schemas ───────────────────────────────────

export const shopifyShopSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string(),
  domain: z.string(),
  myshopify_domain: z.string(),
  plan_name: z.string().optional(),
  currency: z.string(),
  timezone: z.string(),
  country_name: z.string().optional(),
  created_at: z.string(),
});

export type ShopifyShop = z.infer<typeof shopifyShopSchema>;

export const shopifyShopResponseSchema = z.object({
  shop: shopifyShopSchema,
});

export const shopifyWebhookSchema = z.object({
  // Shopify webhook IDs are numeric but can exceed Number.MAX_SAFE_INTEGER.
  // Stored as text in DB. Convert via String() before persisting.
  id: z.number(),
  address: z.string(),
  topic: z.string(),
  format: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type ShopifyWebhook = z.infer<typeof shopifyWebhookSchema>;

export const shopifyWebhookResponseSchema = z.object({
  webhook: shopifyWebhookSchema,
});

export const shopifyWebhookListResponseSchema = z.object({
  webhooks: z.array(shopifyWebhookSchema),
});

// ── Error Types ────────────────────────────────────────────────────

export class ShopifyApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly shopDomain: string
  ) {
    super(message);
    this.name = "ShopifyApiError";
  }
}
