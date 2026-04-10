import { decryptToken } from "@/lib/crypto/encryption";
import { SHOPIFY_API_VERSION } from "@/lib/shopify/types";
import type { TokenHealthResult } from "./types";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function now(): Date {
  return new Date();
}

function ok(message?: string): TokenHealthResult {
  return { status: "ok", message, checkedAt: now() };
}

function expired(message: string): TokenHealthResult {
  return { status: "expired", message, checkedAt: now() };
}

function revoked(message: string): TokenHealthResult {
  return { status: "revoked", message, checkedAt: now() };
}

function error(message: string): TokenHealthResult {
  return { status: "error", message, checkedAt: now() };
}

// ---------------------------------------------------------------------------
// Shopify
// ---------------------------------------------------------------------------

/**
 * Validate a Shopify access token by calling the Shop API.
 *
 * A 200 response means the token is valid. A 401 means revoked/invalid.
 * Other errors are treated as transient.
 */
export async function checkShopifyToken(
  shopDomain: string,
  accessTokenEncrypted: string,
): Promise<TokenHealthResult> {
  let accessToken: string;
  try {
    accessToken = decryptToken(accessTokenEncrypted);
  } catch {
    return error("Failed to decrypt Shopify access token");
  }

  try {
    const res = await fetch(
      `https://${shopDomain}/admin/api/${SHOPIFY_API_VERSION}/shop.json`,
      {
        method: "GET",
        headers: {
          "X-Shopify-Access-Token": accessToken,
          "Content-Type": "application/json",
        },
      },
    );

    if (res.ok) return ok();
    if (res.status === 401 || res.status === 403) {
      return revoked(`Shopify returned ${res.status}: token is invalid or app was uninstalled`);
    }
    if (res.status === 429) {
      return error("Shopify rate limit hit — will retry later");
    }
    return error(`Shopify returned unexpected status ${res.status}`);
  } catch (err) {
    return error(
      `Network error checking Shopify token: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

// ---------------------------------------------------------------------------
// Google
// ---------------------------------------------------------------------------

/**
 * Validate a Google OAuth access token via the tokeninfo endpoint.
 *
 * Note: Google access tokens are short-lived (1 hour). A health check on
 * an access token will almost always show "expired". In practice, we store
 * and check the refresh token's validity. However, the tokeninfo endpoint
 * only works with access tokens. If the token is expired, we report it as
 * expired (the refresh flow should handle renewal).
 */
export async function checkGoogleToken(
  accessTokenEncrypted: string,
): Promise<TokenHealthResult> {
  let accessToken: string;
  try {
    accessToken = decryptToken(accessTokenEncrypted);
  } catch {
    return error("Failed to decrypt Google access token");
  }

  try {
    const res = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`,
    );

    if (res.ok) return ok();

    const body = await res.text();

    if (res.status === 400 && body.includes("invalid_token")) {
      // Could be expired or revoked — Google uses 400 for both
      if (body.includes("expired")) {
        return expired("Google access token has expired — refresh required");
      }
      return revoked("Google access token is invalid or revoked");
    }
    if (res.status === 429) {
      return error("Google rate limit hit — will retry later");
    }
    return error(`Google tokeninfo returned status ${res.status}`);
  } catch (err) {
    return error(
      `Network error checking Google token: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

// ---------------------------------------------------------------------------
// Meta
// ---------------------------------------------------------------------------

/**
 * Validate a Meta access token by calling the /me endpoint.
 *
 * A 200 response means the token is valid. Error code 190 = expired/invalid.
 */
export async function checkMetaToken(
  accessTokenEncrypted: string,
): Promise<TokenHealthResult> {
  let accessToken: string;
  try {
    accessToken = decryptToken(accessTokenEncrypted);
  } catch {
    return error("Failed to decrypt Meta access token");
  }

  try {
    const res = await fetch(
      `https://graph.facebook.com/me?access_token=${encodeURIComponent(accessToken)}`,
    );

    if (res.ok) return ok();

    // Meta returns JSON errors with error.code
    try {
      const body = (await res.json()) as {
        error?: { code?: number; message?: string; error_subcode?: number };
      };

      if (body.error?.code === 190) {
        // Subcode 458 = app removed, 463 = expired, 467 = invalid
        const subcode = body.error.error_subcode;
        if (subcode === 463) {
          return expired("Meta access token has expired");
        }
        return revoked(
          body.error.message ?? "Meta access token is invalid or revoked",
        );
      }
    } catch {
      // JSON parse failed — fall through to generic error
    }

    if (res.status === 429) {
      return error("Meta rate limit hit — will retry later");
    }
    return error(`Meta API returned status ${res.status}`);
  } catch (err) {
    return error(
      `Network error checking Meta token: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}

// ---------------------------------------------------------------------------
// TikTok
// ---------------------------------------------------------------------------

/**
 * Validate a TikTok access token by calling the user info endpoint.
 *
 * TikTok Business API uses Authorization: Bearer header.
 */
export async function checkTikTokToken(
  accessTokenEncrypted: string,
): Promise<TokenHealthResult> {
  let accessToken: string;
  try {
    accessToken = decryptToken(accessTokenEncrypted);
  } catch {
    return error("Failed to decrypt TikTok access token");
  }

  try {
    const res = await fetch(
      "https://business-api.tiktok.com/open_api/v1.3/user/info/",
      {
        method: "GET",
        headers: {
          "Access-Token": accessToken,
          "Content-Type": "application/json",
        },
      },
    );

    if (res.ok) {
      const body = (await res.json()) as { code?: number; message?: string };
      // TikTok returns 200 with error codes in the body
      if (body.code === 0) return ok();
      if (body.code === 40105 || body.code === 40100) {
        return revoked(body.message ?? "TikTok access token is invalid or revoked");
      }
      if (body.code === 40001) {
        return expired("TikTok access token has expired");
      }
      return error(`TikTok API error code ${body.code}: ${body.message ?? "unknown"}`);
    }

    if (res.status === 401) {
      return revoked("TikTok returned 401: token is invalid");
    }
    if (res.status === 429) {
      return error("TikTok rate limit hit — will retry later");
    }
    return error(`TikTok API returned status ${res.status}`);
  } catch (err) {
    return error(
      `Network error checking TikTok token: ${err instanceof Error ? err.message : String(err)}`,
    );
  }
}
