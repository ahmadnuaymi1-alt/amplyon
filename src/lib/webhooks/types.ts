import { z } from "zod";

// ---------------------------------------------------------------------------
// Shopify — orders/paid webhook
// ---------------------------------------------------------------------------

const shopifyAddressSchema = z.object({
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
  address1: z.string().nullable(),
  address2: z.string().nullable(),
  city: z.string().nullable(),
  province: z.string().nullable(),
  province_code: z.string().nullable(),
  country: z.string().nullable(),
  country_code: z.string().nullable(),
  zip: z.string().nullable(),
  phone: z.string().nullable(),
});

const shopifyCustomerSchema = z.object({
  id: z.number(),
  email: z.string().nullable(),
  first_name: z.string().nullable(),
  last_name: z.string().nullable(),
  phone: z.string().nullable(),
  default_address: shopifyAddressSchema.nullable().optional(),
});

const shopifyLineItemSchema = z.object({
  id: z.number(),
  title: z.string(),
  quantity: z.number(),
  price: z.string(),
  sku: z.string().nullable().optional(),
  variant_id: z.number().nullable(),
  product_id: z.number().nullable(),
  variant_title: z.string().nullable().optional(),
});

const shopifyNoteAttributeSchema = z.object({
  name: z.string(),
  value: z.string().nullable(),
});

export const shopifyOrderWebhookSchema = z.object({
  id: z.number(),
  order_number: z.number(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  total_price: z.string(),
  subtotal_price: z.string(),
  currency: z.string(),
  financial_status: z.string().nullable(),
  line_items: z.array(shopifyLineItemSchema),
  customer: shopifyCustomerSchema.nullable(),
  shipping_address: shopifyAddressSchema.nullable().optional(),
  billing_address: shopifyAddressSchema.nullable().optional(),
  cart_token: z.string().nullable().optional(),
  note_attributes: z.array(shopifyNoteAttributeSchema).optional(),
  created_at: z.string(),
  updated_at: z.string(),
  cancelled_at: z.string().nullable().optional(),
  discount_codes: z
    .array(
      z.object({
        code: z.string(),
        amount: z.string(),
        type: z.string(),
      }),
    )
    .optional(),
});

export type ShopifyOrderWebhook = z.infer<typeof shopifyOrderWebhookSchema>;

// ---------------------------------------------------------------------------
// Shopify — refunds/create webhook
// ---------------------------------------------------------------------------

const shopifyRefundLineItemSchema = z.object({
  id: z.number(),
  line_item_id: z.number(),
  quantity: z.number(),
  subtotal: z.string(),
  line_item: shopifyLineItemSchema.optional(),
});

export const shopifyRefundWebhookSchema = z.object({
  id: z.number(),
  order_id: z.number(),
  created_at: z.string(),
  refund_line_items: z.array(shopifyRefundLineItemSchema),
  note: z.string().nullable().optional(),
});

export type ShopifyRefundWebhook = z.infer<typeof shopifyRefundWebhookSchema>;

// ---------------------------------------------------------------------------
// Shopify — app/uninstalled webhook
// ---------------------------------------------------------------------------

export const shopifyUninstallWebhookSchema = z.object({
  id: z.number(),
  domain: z.string(),
  name: z.string().optional(),
  email: z.string().optional(),
  myshopify_domain: z.string().optional(),
});

export type ShopifyUninstallWebhook = z.infer<
  typeof shopifyUninstallWebhookSchema
>;

// ---------------------------------------------------------------------------
// Stripe — generic webhook event wrapper
// ---------------------------------------------------------------------------

export const stripeWebhookEventSchema = z.object({
  id: z.string(),
  object: z.literal("event"),
  type: z.string(),
  created: z.number(),
  livemode: z.boolean(),
  data: z.object({
    object: z.record(z.string(), z.unknown()),
  }),
  api_version: z.string().nullable().optional(),
});

export type StripeWebhookEvent = z.infer<typeof stripeWebhookEventSchema>;

// ---------------------------------------------------------------------------
// Verification error types
// ---------------------------------------------------------------------------

export class WebhookVerificationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "WebhookVerificationError";
  }
}

export class WebhookTimestampError extends WebhookVerificationError {
  constructor(message: string) {
    super(message);
    this.name = "WebhookTimestampError";
  }
}
