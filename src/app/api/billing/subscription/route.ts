import { NextResponse } from "next/server";
import { eq, and, count } from "drizzle-orm";
import { db } from "@/lib/db";
import { organizations, shopifyStores } from "@/lib/db/schema";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";
import { getSubscription } from "@/lib/billing/stripe";
import { PLANS } from "@/lib/billing/plans";
import type { PlanId } from "@/lib/billing/types";

export async function GET() {
  const authUser = await getAuthenticatedUser();
  if (!authUser) {
    return unauthorizedResponse();
  }

  // Get org details
  const [org] = await db
    .select({
      planId: organizations.planId,
      ordersThisMonth: organizations.ordersThisMonth,
      ordersLimit: organizations.ordersLimit,
      storesLimit: organizations.storesLimit,
    })
    .from(organizations)
    .where(eq(organizations.id, authUser.orgId))
    .limit(1);

  if (!org) {
    return NextResponse.json(
      { error: "Organization not found" },
      { status: 404 },
    );
  }

  // Count active stores
  const storeCountRows = await db
    .select({ value: count() })
    .from(shopifyStores)
    .where(
      and(
        eq(shopifyStores.orgId, authUser.orgId),
        eq(shopifyStores.isActive, true)
      )
    );

  const storesUsed = storeCountRows[0]?.value ?? 0;

  // Get subscription details from Stripe (or DB fallback)
  const subscription = await getSubscription(authUser.orgId);

  // Get plan info
  const plan = PLANS[org.planId as PlanId] ?? PLANS.free;

  const percentUsed =
    org.ordersLimit > 0
      ? Math.round((org.ordersThisMonth / org.ordersLimit) * 100)
      : 0;

  return NextResponse.json({
    plan: {
      id: plan.id,
      name: plan.name,
      price: plan.price,
    },
    subscription,
    usage: {
      ordersUsed: org.ordersThisMonth,
      ordersLimit: org.ordersLimit,
      storesUsed,
      storesLimit: org.storesLimit,
      percentUsed,
    },
  });
}
