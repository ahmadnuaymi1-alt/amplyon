import { NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/lib/db";
import { shopifyStores } from "@/lib/db/schema";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";

export async function GET() {
  const authUser = await getAuthenticatedUser();
  if (!authUser) {
    return unauthorizedResponse();
  }

  const stores = await db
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
        eq(shopifyStores.orgId, authUser.orgId),
        eq(shopifyStores.isActive, true)
      )
    );

  return NextResponse.json({ stores });
}
