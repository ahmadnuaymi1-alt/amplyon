import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/lib/db";
import { shopifyStores, webhookSubscriptions } from "@/lib/db/schema";
import { decryptToken } from "@/lib/crypto/encryption";
import { createShopifyClient } from "@/lib/shopify/client";
import { disconnectStoreSchema } from "@/lib/shopify/types";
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

  const parsed = disconnectStoreSchema.safeParse(body);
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
      { error: "Store is already disconnected" },
      { status: 400 }
    );
  }

  // ── Unregister webhooks ────────────────────────────────────────
  const webhooks = await db
    .select({ id: webhookSubscriptions.id, webhookId: webhookSubscriptions.webhookId })
    .from(webhookSubscriptions)
    .where(eq(webhookSubscriptions.storeId, storeId));

  if (webhooks.length > 0) {
    try {
      const accessToken = decryptToken(store.accessTokenEncrypted);
      const client = createShopifyClient({
        shopDomain: store.shopDomain,
        accessToken,
      });

      for (const webhook of webhooks) {
        if (webhook.webhookId) {
          try {
            await client.unregisterWebhook(webhook.webhookId);
          } catch {
            // Best effort — token may already be revoked
          }
        }
      }
    } catch {
      // If decryption fails, skip webhook unregistration — token may be invalid
    }

    // Clean up webhook records regardless
    await db
      .delete(webhookSubscriptions)
      .where(eq(webhookSubscriptions.storeId, storeId));
  }

  // ── Deactivate store ───────────────────────────────────────────
  await db
    .update(shopifyStores)
    .set({ isActive: false })
    .where(eq(shopifyStores.id, storeId));

  return NextResponse.json({ success: true, storeId });
}
