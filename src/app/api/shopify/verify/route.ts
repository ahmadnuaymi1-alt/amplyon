import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/lib/db";
import { shopifyStores } from "@/lib/db/schema";
import { decryptToken } from "@/lib/crypto/encryption";
import { createShopifyClient } from "@/lib/shopify/client";
import { verifyStoreSchema, ShopifyApiError } from "@/lib/shopify/types";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  // ── Auth ────────────────────────────────────────────────────────
  const authUser = await getAuthenticatedUser();
  if (!authUser) {
    return unauthorizedResponse();
  }

  // ── Parse + validate body ──────────────────────────────────────
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = verifyStoreSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 }
    );
  }

  const { storeId } = parsed.data;

  // ── Look up store (must belong to user's org) ──────────────────
  const [store] = await db
    .select({
      id: shopifyStores.id,
      shopDomain: shopifyStores.shopDomain,
      accessTokenEncrypted: shopifyStores.accessTokenEncrypted,
      isActive: shopifyStores.isActive,
    })
    .from(shopifyStores)
    .where(
      and(
        eq(shopifyStores.id, storeId),
        eq(shopifyStores.orgId, authUser.orgId)
      )
    )
    .limit(1);

  if (!store) {
    return NextResponse.json(
      { error: "Store not found" },
      { status: 404 }
    );
  }

  if (!store.isActive) {
    return NextResponse.json(
      { error: "Store is disconnected", status: "disconnected" },
      { status: 400 }
    );
  }

  // ── Decrypt token and verify with Shopify ──────────────────────
  let accessToken: string;
  try {
    accessToken = decryptToken(store.accessTokenEncrypted);
  } catch {
    await db
      .update(shopifyStores)
      .set({ isActive: false })
      .where(eq(shopifyStores.id, storeId));

    return NextResponse.json({
      storeId,
      status: "error",
      message: "Failed to decrypt stored token. Store has been deactivated.",
    });
  }

  const client = createShopifyClient({
    shopDomain: store.shopDomain,
    accessToken,
  });

  try {
    const isValid = await client.verifyToken();

    if (isValid) {
      await db
        .update(shopifyStores)
        .set({ lastSyncAt: new Date() })
        .where(eq(shopifyStores.id, storeId));

      return NextResponse.json({
        storeId,
        status: "ok",
        message: "Token is valid",
      });
    }

    // Token is invalid (401)
    await db
      .update(shopifyStores)
      .set({ isActive: false })
      .where(eq(shopifyStores.id, storeId));

    return NextResponse.json({
      storeId,
      status: "expired",
      message: "Access token is no longer valid. Store has been deactivated.",
    });
  } catch (err) {
    if (err instanceof ShopifyApiError && err.statusCode === 429) {
      return NextResponse.json(
        { error: "Shopify API rate limit reached. Try again later." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      {
        storeId,
        status: "error",
        message: "Failed to verify token with Shopify API",
      },
      { status: 502 }
    );
  }
}
