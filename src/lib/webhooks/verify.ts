import { createHmac, timingSafeEqual } from "crypto";
import { WebhookTimestampError, WebhookVerificationError } from "./types";

/** Maximum age (in seconds) for a Stripe webhook timestamp. */
const STRIPE_TIMESTAMP_TOLERANCE_SECONDS = 300; // 5 minutes

// ---------------------------------------------------------------------------
// Shopify webhook verification
// ---------------------------------------------------------------------------

/**
 * Verify a Shopify webhook by computing HMAC-SHA256 of the raw body
 * and comparing against the `X-Shopify-Hmac-Sha256` header value.
 *
 * @param rawBody - The raw request body as a Buffer (NOT parsed JSON)
 * @param hmacHeader - The value of the `X-Shopify-Hmac-Sha256` header
 * @param secret - The Shopify webhook signing secret
 * @returns `true` if the signature is valid
 * @throws {WebhookVerificationError} if verification fails
 */
export function verifyShopifyWebhook(
  rawBody: Buffer,
  hmacHeader: string,
  secret: string,
): boolean {
  if (!rawBody || rawBody.length === 0) {
    throw new WebhookVerificationError("Raw body is empty");
  }
  if (!hmacHeader) {
    throw new WebhookVerificationError("HMAC header is missing");
  }
  if (!secret) {
    throw new WebhookVerificationError("Webhook secret is missing");
  }

  const computed = createHmac("sha256", secret).update(rawBody).digest("base64");

  // Both values are base64 strings — convert to Buffers for constant-time comparison
  const computedBuf = Buffer.from(computed, "base64");
  const headerBuf = Buffer.from(hmacHeader, "base64");

  if (computedBuf.length !== headerBuf.length) {
    throw new WebhookVerificationError("Shopify webhook signature mismatch");
  }

  if (!timingSafeEqual(computedBuf, headerBuf)) {
    throw new WebhookVerificationError("Shopify webhook signature mismatch");
  }

  return true;
}

// ---------------------------------------------------------------------------
// Stripe webhook verification
// ---------------------------------------------------------------------------

/**
 * Verify a Stripe webhook by computing HMAC-SHA256 of `${timestamp}.${rawBody}`
 * and comparing against the `v1` signature in the `Stripe-Signature` header.
 *
 * Also validates that the timestamp is within the tolerance window to prevent
 * replay attacks.
 *
 * @param rawBody - The raw request body as a Buffer (NOT parsed JSON)
 * @param signatureHeader - The value of the `Stripe-Signature` header
 * @param secret - The Stripe webhook endpoint secret (`whsec_...`)
 * @returns `true` if the signature is valid and timestamp is fresh
 * @throws {WebhookVerificationError} if signature verification fails
 * @throws {WebhookTimestampError} if the timestamp is too old or missing
 */
export function verifyStripeWebhook(
  rawBody: Buffer,
  signatureHeader: string,
  secret: string,
): boolean {
  if (!rawBody || rawBody.length === 0) {
    throw new WebhookVerificationError("Raw body is empty");
  }
  if (!signatureHeader) {
    throw new WebhookVerificationError("Stripe signature header is missing");
  }
  if (!secret) {
    throw new WebhookVerificationError("Webhook secret is missing");
  }

  // Parse the Stripe-Signature header: "t=1234567890,v1=abc123,v1=def456"
  const parts = signatureHeader.split(",");
  let timestamp: string | undefined;
  const signatures: string[] = [];

  for (const part of parts) {
    const [key, value] = part.split("=", 2);
    if (key === "t") {
      timestamp = value;
    } else if (key === "v1" && value) {
      signatures.push(value);
    }
  }

  if (!timestamp) {
    throw new WebhookTimestampError(
      "Stripe signature header is missing timestamp (t=...)",
    );
  }

  if (signatures.length === 0) {
    throw new WebhookVerificationError(
      "Stripe signature header contains no v1 signatures",
    );
  }

  // Check timestamp tolerance (prevent replay attacks)
  const webhookTimestamp = parseInt(timestamp, 10);
  if (Number.isNaN(webhookTimestamp)) {
    throw new WebhookTimestampError("Invalid timestamp in Stripe signature header");
  }

  const now = Math.floor(Date.now() / 1000);
  const age = Math.abs(now - webhookTimestamp);

  if (age > STRIPE_TIMESTAMP_TOLERANCE_SECONDS) {
    throw new WebhookTimestampError(
      `Stripe webhook timestamp is ${age}s old (tolerance: ${STRIPE_TIMESTAMP_TOLERANCE_SECONDS}s)`,
    );
  }

  // Compute expected signature: HMAC-SHA256 of "${timestamp}.${rawBody}"
  const payload = `${timestamp}.${rawBody.toString("utf8")}`;
  const expected = createHmac("sha256", secret)
    .update(payload, "utf8")
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "hex");

  // Check against all v1 signatures (Stripe may include multiple during key rotation)
  const matched = signatures.some((sig) => {
    const sigBuf = Buffer.from(sig, "hex");
    if (sigBuf.length !== expectedBuf.length) {
      return false;
    }
    return timingSafeEqual(expectedBuf, sigBuf);
  });

  if (!matched) {
    throw new WebhookVerificationError("Stripe webhook signature mismatch");
  }

  return true;
}
