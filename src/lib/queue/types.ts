import { z } from "zod";

// ── Conversion Events ──────────────────────────────────────────────

export const conversionEventJobSchema = z.object({
  orderId: z.string(),
  orgId: z.string(),
  storeId: z.string(),
  platform: z.enum(["google", "meta", "tiktok"]),
  orderData: z.record(z.string(), z.unknown()),
});

export type ConversionEventJob = z.infer<typeof conversionEventJobSchema>;

// ── Health Checks ──────────────────────────────────────────────────

export const healthCheckJobSchema = z.object({
  orgId: z.string(),
  tokenType: z.enum(["google", "meta", "tiktok", "shopify"]),
  tokenId: z.string(),
});

export type HealthCheckJob = z.infer<typeof healthCheckJobSchema>;

// ── Billing Resets ─────────────────────────────────────────────────

export const billingResetJobSchema = z.object({
  orgId: z.string(),
});

export type BillingResetJob = z.infer<typeof billingResetJobSchema>;

// ── Import Jobs ────────────────────────────────────────────────────

export const importJobSchema = z.object({
  orgId: z.string(),
  storeId: z.string(),
  sourceUrl: z.string(),
  rules: z.record(z.string(), z.unknown()),
});

export type ImportJob = z.infer<typeof importJobSchema>;

// ── Dead Letter ────────────────────────────────────────────────────

export const failedEventSchema = z.object({
  originalQueue: z.string(),
  jobId: z.string(),
  jobData: z.unknown(),
  error: z.string(),
  failedAt: z.string(),
  attemptsMade: z.number(),
});

export type FailedEvent = z.infer<typeof failedEventSchema>;
