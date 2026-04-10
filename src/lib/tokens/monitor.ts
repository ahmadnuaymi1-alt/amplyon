import { eq, and } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  shopifyStores,
  googleAuthTokens,
  metaAuthTokens,
  tiktokAuthTokens,
} from "@/lib/db/schema";
import {
  checkShopifyToken,
  checkGoogleToken,
  checkMetaToken,
  checkTikTokToken,
} from "./health-checker";
import type { TokenHealthReport, TokenHealthStatus } from "./types";

// ---------------------------------------------------------------------------
// Logging
// ---------------------------------------------------------------------------

function log(
  level: "info" | "warn" | "error",
  message: string,
  meta?: Record<string, unknown>,
): void {
  const entry = {
    timestamp: new Date().toISOString(),
    level,
    service: "token-health-monitor",
    message,
    ...meta,
  };
  console.log(JSON.stringify(entry));
}

// ---------------------------------------------------------------------------
// Single-token check (called by BullMQ processor)
// ---------------------------------------------------------------------------

/**
 * Run a health check for a single token identified by type and ID.
 * Updates the corresponding DB table with the result.
 */
export async function checkSingleToken(
  tokenType: "shopify" | "google" | "meta" | "tiktok",
  tokenId: string,
  orgId: string,
): Promise<TokenHealthReport> {
  log("info", "Checking token health", { tokenType, tokenId, orgId });

  let result: TokenHealthReport["result"];

  switch (tokenType) {
    case "shopify": {
      const rows = await db
        .select({
          shopDomain: shopifyStores.shopDomain,
          accessTokenEncrypted: shopifyStores.accessTokenEncrypted,
        })
        .from(shopifyStores)
        .where(and(eq(shopifyStores.id, tokenId), eq(shopifyStores.orgId, orgId)))
        .limit(1);

      if (rows.length === 0) {
        result = {
          status: "error",
          message: "Shopify store not found",
          checkedAt: new Date(),
        };
        break;
      }

      const store = rows[0];
      result = await checkShopifyToken(
        store.shopDomain,
        store.accessTokenEncrypted,
      );

      // Shopify stores use isActive flag instead of healthStatus enum
      await db
        .update(shopifyStores)
        .set({ isActive: result.status === "ok" })
        .where(and(eq(shopifyStores.id, tokenId), eq(shopifyStores.orgId, orgId)));
      break;
    }

    case "google": {
      const rows = await db
        .select({
          accessTokenEncrypted: googleAuthTokens.accessTokenEncrypted,
        })
        .from(googleAuthTokens)
        .where(and(eq(googleAuthTokens.id, tokenId), eq(googleAuthTokens.orgId, orgId)))
        .limit(1);

      if (rows.length === 0) {
        result = {
          status: "error",
          message: "Google auth token not found",
          checkedAt: new Date(),
        };
        break;
      }

      const token = rows[0];
      if (!token.accessTokenEncrypted) {
        result = {
          status: "error",
          message: "Google access token is null — OAuth not completed",
          checkedAt: new Date(),
        };
      } else {
        result = await checkGoogleToken(token.accessTokenEncrypted);
      }

      await db
        .update(googleAuthTokens)
        .set({ healthStatus: result.status as TokenHealthStatus })
        .where(and(eq(googleAuthTokens.id, tokenId), eq(googleAuthTokens.orgId, orgId)));
      break;
    }

    case "meta": {
      const rows = await db
        .select({
          capiAccessTokenEncrypted: metaAuthTokens.capiAccessTokenEncrypted,
        })
        .from(metaAuthTokens)
        .where(and(eq(metaAuthTokens.id, tokenId), eq(metaAuthTokens.orgId, orgId)))
        .limit(1);

      if (rows.length === 0) {
        result = {
          status: "error",
          message: "Meta auth token not found",
          checkedAt: new Date(),
        };
        break;
      }

      const token = rows[0];
      if (!token.capiAccessTokenEncrypted) {
        result = {
          status: "error",
          message: "Meta CAPI access token is null — OAuth not completed",
          checkedAt: new Date(),
        };
      } else {
        result = await checkMetaToken(token.capiAccessTokenEncrypted);
      }

      await db
        .update(metaAuthTokens)
        .set({ healthStatus: result.status as TokenHealthStatus })
        .where(and(eq(metaAuthTokens.id, tokenId), eq(metaAuthTokens.orgId, orgId)));
      break;
    }

    case "tiktok": {
      const rows = await db
        .select({
          accessTokenEncrypted: tiktokAuthTokens.accessTokenEncrypted,
        })
        .from(tiktokAuthTokens)
        .where(and(eq(tiktokAuthTokens.id, tokenId), eq(tiktokAuthTokens.orgId, orgId)))
        .limit(1);

      if (rows.length === 0) {
        result = {
          status: "error",
          message: "TikTok auth token not found",
          checkedAt: new Date(),
        };
        break;
      }

      const token = rows[0];
      if (!token.accessTokenEncrypted) {
        result = {
          status: "error",
          message: "TikTok access token is null — OAuth not completed",
          checkedAt: new Date(),
        };
      } else {
        result = await checkTikTokToken(token.accessTokenEncrypted);
      }

      await db
        .update(tiktokAuthTokens)
        .set({ healthStatus: result.status as TokenHealthStatus })
        .where(and(eq(tiktokAuthTokens.id, tokenId), eq(tiktokAuthTokens.orgId, orgId)));
      break;
    }
  }

  const report: TokenHealthReport = { orgId, tokenType, tokenId, result };

  log(result.status === "ok" ? "info" : "warn", "Token health check complete", {
    tokenType,
    tokenId,
    orgId,
    status: result.status,
    message: result.message,
  });

  return report;
}

// ---------------------------------------------------------------------------
// Full sweep (called by cron / orchestrator)
// ---------------------------------------------------------------------------

/**
 * Run health checks for ALL active tokens across all platforms.
 *
 * Returns an array of reports. Each token is checked sequentially to avoid
 * hammering external APIs. In production, prefer enqueueing individual
 * health-check jobs via BullMQ for rate limiting and retry.
 */
export async function runHealthChecks(): Promise<TokenHealthReport[]> {
  log("info", "Starting full token health check sweep");
  const reports: TokenHealthReport[] = [];

  // ── Shopify stores ──────────────────────────────────────────────
  const stores = await db
    .select({ id: shopifyStores.id, orgId: shopifyStores.orgId })
    .from(shopifyStores)
    .where(eq(shopifyStores.isActive, true));

  for (const store of stores) {
    const report = await checkSingleToken("shopify", store.id, store.orgId);
    reports.push(report);
  }

  // ── Google tokens ───────────────────────────────────────────────
  const googleTokens = await db
    .select({ id: googleAuthTokens.id, orgId: googleAuthTokens.orgId })
    .from(googleAuthTokens);

  for (const token of googleTokens) {
    const report = await checkSingleToken("google", token.id, token.orgId);
    reports.push(report);
  }

  // ── Meta tokens ─────────────────────────────────────────────────
  const metaTokens = await db
    .select({ id: metaAuthTokens.id, orgId: metaAuthTokens.orgId })
    .from(metaAuthTokens);

  for (const token of metaTokens) {
    const report = await checkSingleToken("meta", token.id, token.orgId);
    reports.push(report);
  }

  // ── TikTok tokens ───────────────────────────────────────────────
  const tiktokTokens = await db
    .select({ id: tiktokAuthTokens.id, orgId: tiktokAuthTokens.orgId })
    .from(tiktokAuthTokens);

  for (const token of tiktokTokens) {
    const report = await checkSingleToken("tiktok", token.id, token.orgId);
    reports.push(report);
  }

  const summary = {
    total: reports.length,
    ok: reports.filter((r) => r.result.status === "ok").length,
    expired: reports.filter((r) => r.result.status === "expired").length,
    revoked: reports.filter((r) => r.result.status === "revoked").length,
    error: reports.filter((r) => r.result.status === "error").length,
  };

  log("info", "Full token health check sweep complete", summary);

  return reports;
}
