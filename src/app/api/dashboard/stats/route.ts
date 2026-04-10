import { NextResponse } from "next/server";
import { eq, and, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  shopifyStores,
  organizations,
  googleAuthTokens,
  metaAuthTokens,
  tiktokAuthTokens,
} from "@/lib/db/schema";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";

export async function GET() {
  const authUser = await getAuthenticatedUser();
  if (!authUser) {
    return unauthorizedResponse();
  }

  const orgId = authUser.orgId;

  // Run queries in parallel
  const [
    activeStoresResult,
    orgResult,
    googleTokensResult,
    metaTokensResult,
    tiktokTokensResult,
  ] = await Promise.all([
    // Active stores
    db
      .select({
        id: shopifyStores.id,
        shopDomain: shopifyStores.shopDomain,
        isActive: shopifyStores.isActive,
        installedAt: shopifyStores.installedAt,
        lastSyncAt: shopifyStores.lastSyncAt,
      })
      .from(shopifyStores)
      .where(
        and(
          eq(shopifyStores.orgId, orgId),
          eq(shopifyStores.isActive, true)
        )
      ),

    // Organization plan info
    db
      .select({
        planId: organizations.planId,
        ordersThisMonth: organizations.ordersThisMonth,
        ordersLimit: organizations.ordersLimit,
        storesLimit: organizations.storesLimit,
        subscriptionStatus: organizations.subscriptionStatus,
      })
      .from(organizations)
      .where(eq(organizations.id, orgId))
      .limit(1),

    // Google tokens count
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(googleAuthTokens)
      .where(eq(googleAuthTokens.orgId, orgId)),

    // Meta tokens count
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(metaAuthTokens)
      .where(eq(metaAuthTokens.orgId, orgId)),

    // TikTok tokens count
    db
      .select({ count: sql<number>`count(*)::int` })
      .from(tiktokAuthTokens)
      .where(eq(tiktokAuthTokens.orgId, orgId)),
  ]);

  const org = orgResult[0];
  const storesCount = activeStoresResult.length;
  const googleCount = googleTokensResult[0]?.count ?? 0;
  const metaCount = metaTokensResult[0]?.count ?? 0;
  const tiktokCount = tiktokTokensResult[0]?.count ?? 0;
  const adConnectionsCount = googleCount + metaCount + tiktokCount;

  // Checklist state
  const hasStore = storesCount > 0;
  const hasPlan = org?.planId !== "free";
  const hasAdConnections = adConnectionsCount > 0;

  return NextResponse.json({
    stores: {
      count: storesCount,
      limit: org?.storesLimit ?? 1,
      list: activeStoresResult,
    },
    plan: {
      id: org?.planId ?? "free",
      ordersUsed: org?.ordersThisMonth ?? 0,
      ordersLimit: org?.ordersLimit ?? 100,
      status: org?.subscriptionStatus ?? null,
    },
    adConnections: {
      total: adConnectionsCount,
      google: googleCount,
      meta: metaCount,
      tiktok: tiktokCount,
    },
    checklist: {
      storeConnected: hasStore,
      planChosen: hasPlan,
      adPlatformsConnected: hasAdConnections,
    },
  });
}
