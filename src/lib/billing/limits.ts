import { eq, and, sql, count } from "drizzle-orm";
import { db } from "@/lib/db";
import { organizations, shopifyStores } from "@/lib/db/schema";
import type { LimitCheckResult } from "./types";

// ---------------------------------------------------------------------------
// Order limits
// ---------------------------------------------------------------------------

/**
 * Check whether the organization can process another order.
 */
export async function checkOrderLimit(
  orgId: string,
): Promise<LimitCheckResult> {
  const rows = await db
    .select({
      ordersThisMonth: organizations.ordersThisMonth,
      ordersLimit: organizations.ordersLimit,
    })
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1);

  if (rows.length === 0) {
    return { allowed: false, current: 0, limit: 0 };
  }

  const { ordersThisMonth, ordersLimit } = rows[0];
  return {
    allowed: ordersThisMonth < ordersLimit,
    current: ordersThisMonth,
    limit: ordersLimit,
  };
}

/**
 * Increment the monthly order count for an organization by 1.
 */
export async function incrementOrderCount(orgId: string): Promise<void> {
  await db
    .update(organizations)
    .set({
      ordersThisMonth: sql`${organizations.ordersThisMonth} + 1`,
    })
    .where(eq(organizations.id, orgId));
}

/**
 * Reset `orders_this_month` to 0 for ALL organizations.
 * Returns the number of organizations that were reset.
 *
 * Called by the billing-resets cron at the start of each billing period.
 */
export async function resetOrderCounts(): Promise<number> {
  const result = await db
    .update(organizations)
    .set({ ordersThisMonth: 0 })
    .returning({ id: organizations.id });

  return result.length;
}

// ---------------------------------------------------------------------------
// Store limits
// ---------------------------------------------------------------------------

/**
 * Check whether the organization can connect another Shopify store.
 */
export async function checkStoreLimit(
  orgId: string,
): Promise<LimitCheckResult> {
  const orgRows = await db
    .select({
      storesLimit: organizations.storesLimit,
    })
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1);

  if (orgRows.length === 0) {
    return { allowed: false, current: 0, limit: 0 };
  }

  const storeCountRows = await db
    .select({ value: count() })
    .from(shopifyStores)
    .where(and(eq(shopifyStores.orgId, orgId), eq(shopifyStores.isActive, true)));

  const current = storeCountRows[0]?.value ?? 0;
  const limit = orgRows[0].storesLimit;

  return {
    allowed: current < limit,
    current,
    limit,
  };
}
