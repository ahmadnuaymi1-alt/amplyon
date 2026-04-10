import { z } from "zod";

// ---------------------------------------------------------------------------
// Plan
// ---------------------------------------------------------------------------

export const planIdSchema = z.enum([
  "free",
  "starter",
  "growth",
  "scale",
  "agency",
]);

export type PlanId = z.infer<typeof planIdSchema>;

export interface Plan {
  id: PlanId;
  name: string;
  /** Monthly price in cents (USD). */
  price: number;
  /** Maximum orders tracked per billing period. */
  ordersLimit: number;
  /** Maximum connected Shopify stores. */
  storesLimit: number;
}

// ---------------------------------------------------------------------------
// Billing status
// ---------------------------------------------------------------------------

export const billingStatusSchema = z.enum([
  "active",
  "trialing",
  "past_due",
  "canceled",
  "unpaid",
]);

export type BillingStatus = z.infer<typeof billingStatusSchema>;

// ---------------------------------------------------------------------------
// Subscription info
// ---------------------------------------------------------------------------

export const subscriptionInfoSchema = z.object({
  planId: planIdSchema,
  status: billingStatusSchema,
  currentPeriodStart: z.date(),
  currentPeriodEnd: z.date(),
  cancelAtPeriodEnd: z.boolean(),
});

export type SubscriptionInfo = z.infer<typeof subscriptionInfoSchema>;

// ---------------------------------------------------------------------------
// Usage info
// ---------------------------------------------------------------------------

export const usageInfoSchema = z.object({
  ordersUsed: z.number().int().nonnegative(),
  ordersLimit: z.number().int().positive(),
  storesUsed: z.number().int().nonnegative(),
  storesLimit: z.number().int().positive(),
  /** Orders used as a percentage of limit (0–100). */
  percentUsed: z.number().nonnegative(),
});

export type UsageInfo = z.infer<typeof usageInfoSchema>;

// ---------------------------------------------------------------------------
// Limit check result
// ---------------------------------------------------------------------------

export interface LimitCheckResult {
  allowed: boolean;
  current: number;
  limit: number;
}
