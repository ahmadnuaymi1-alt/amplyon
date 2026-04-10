import { NextRequest, NextResponse } from "next/server";
import { eq, and } from "drizzle-orm";
import { db } from "@/lib/db";
import { shopifyStores, webhookSubscriptions, organizations } from "@/lib/db/schema";
import { encryptToken } from "@/lib/crypto/encryption";
import { createShopifyClient } from "@/lib/shopify/client";
import { connectStoreSchema, ShopifyApiError } from "@/lib/shopify/types";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";

const WEBHOOK_TOPICS = [
  "orders/paid",
  "refunds/create",
  "app/uninstalled",
] as const;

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

  const parsed = connectStoreSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 }
    );
  }

  const { shopDomain, accessToken } = parsed.data;

  // ── Check if store is actively connected by any org ─────────────
  const [activeAnywhere] = await db
    .select({ id: shopifyStores.id })
    .from(shopifyStores)
    .where(
      and(
        eq(shopifyStores.shopDomain, shopDomain),
        eq(shopifyStores.isActive, true)
      )
    )
    .limit(1);

  if (activeAnywhere) {
    return NextResponse.json(
      { error: "This store is already connected" },
      { status: 409 }
    );
  }

  // ── Check if this org previously connected this domain (for reactivation)
  const [existingInOrg] = await db
    .select({ id: shopifyStores.id })
    .from(shopifyStores)
    .where(
      and(
        eq(shopifyStores.shopDomain, shopDomain),
        eq(shopifyStores.orgId, authUser.orgId)
      )
    )
    .limit(1);

  // ── Check store limit ──────────────────────────────────────────
  const [org] = await db
    .select({ storesLimit: organizations.storesLimit })
    .from(organizations)
    .where(eq(organizations.id, authUser.orgId))
    .limit(1);

  if (org) {
    const activeStores = await db
      .select({ id: shopifyStores.id })
      .from(shopifyStores)
      .where(
        and(
          eq(shopifyStores.orgId, authUser.orgId),
          eq(shopifyStores.isActive, true)
        )
      );

    if (activeStores.length >= org.storesLimit) {
      return NextResponse.json(
        {
          error: `Store limit reached. Your plan allows ${org.storesLimit} store(s).`,
        },
        { status: 403 }
      );
    }
  }

  // ── Verify token with Shopify API ──────────────────────────────
  const client = createShopifyClient({ shopDomain, accessToken });

  let shop;
  try {
    shop = await client.getShop();
  } catch (err) {
    if (err instanceof ShopifyApiError) {
      if (err.statusCode === 401) {
        return NextResponse.json(
          { error: "Invalid access token. Please check your Custom App credentials." },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: `Shopify API error: ${err.message}` },
        { status: 502 }
      );
    }
    return NextResponse.json(
      { error: "Failed to connect to Shopify" },
      { status: 502 }
    );
  }

  // ── Encrypt token and store ────────────────────────────────────
  const encryptedToken = encryptToken(accessToken);

  let storeId: string;

  if (existingInOrg) {
    // Reactivate this org's previously disconnected store
    const [updated] = await db
      .update(shopifyStores)
      .set({
        accessTokenEncrypted: encryptedToken,
        isActive: true,
        installedAt: new Date(),
        lastSyncAt: null,
      })
      .where(
        and(
          eq(shopifyStores.id, existingInOrg.id),
          eq(shopifyStores.orgId, authUser.orgId)
        )
      )
      .returning({ id: shopifyStores.id });
    storeId = updated.id;
  } else {
    // New connection — always insert a new row scoped to this org
    const [inserted] = await db
      .insert(shopifyStores)
      .values({
        orgId: authUser.orgId,
        shopDomain,
        accessTokenEncrypted: encryptedToken,
        isActive: true,
      })
      .returning({ id: shopifyStores.id });
    storeId = inserted.id;
  }

  // ── Register webhooks ──────────────────────────────────────────
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  if (!appUrl) {
    return NextResponse.json(
      { error: "Server configuration error" },
      { status: 500 }
    );
  }
  const registeredWebhooks: Array<{ topic: string; webhookId: string }> = [];

  for (const topic of WEBHOOK_TOPICS) {
    const webhookAddress = `${appUrl}/api/webhooks/shopify`;
    try {
      const webhook = await client.registerWebhook({
        topic,
        address: webhookAddress,
      });

      await db.insert(webhookSubscriptions).values({
        orgId: authUser.orgId,
        storeId,
        topic,
        webhookId: String(webhook.id),
      });

      registeredWebhooks.push({
        topic,
        webhookId: String(webhook.id),
      });
    } catch (err) {
      // Log but don't fail the entire connection if webhook registration fails.
      // Webhooks can be re-registered later via health checks.
      const errMsg = err instanceof Error ? err.message : String(err);
      console.error(
        `Failed to register webhook ${topic} for ${shopDomain}: ${errMsg}`
      );
    }
  }

  return NextResponse.json(
    {
      store: {
        id: storeId,
        shopDomain,
        shopName: shop.name,
        currency: shop.currency,
        timezone: shop.timezone,
      },
      webhooks: registeredWebhooks,
    },
    { status: 201 }
  );
}
