import { createHash } from "crypto";
import { z } from "zod";

// ---------------------------------------------------------------------------
// Zod Schemas
// ---------------------------------------------------------------------------

export const emailSchema = z
  .string()
  .email("Invalid email address")
  .max(320, "Email exceeds maximum length");

export const phoneSchema = z
  .string()
  .min(7, "Phone number too short")
  .max(20, "Phone number too long");

// ---------------------------------------------------------------------------
// Normalization
// ---------------------------------------------------------------------------

const GMAIL_DOMAINS = new Set(["@gmail.com", "@googlemail.com"]);

/**
 * Normalize an email for consistent hashing.
 *
 * All domains: lowercase + trim.
 * Gmail/Googlemail only: also remove dots from local part and strip
 * sub-addressing (+ suffixes). These transforms are Gmail-specific —
 * applying them to other providers would produce a different address
 * and break hash matching with ad platforms.
 */
export function normalizeEmail(email: string): string {
  const parsed = emailSchema.safeParse(email);
  if (!parsed.success) {
    throw new Error(`Invalid email: ${parsed.error.issues[0].message}`);
  }

  const trimmed = email.trim().toLowerCase();
  const atIndex = trimmed.lastIndexOf("@");
  let local = trimmed.slice(0, atIndex);
  const domain = trimmed.slice(atIndex); // includes '@'

  if (GMAIL_DOMAINS.has(domain)) {
    // Remove sub-addressing (e.g. user+tag@gmail.com -> user@gmail.com)
    const plusIndex = local.indexOf("+");
    if (plusIndex !== -1) {
      local = local.slice(0, plusIndex);
    }

    // Remove dots from local part (Gmail ignores them)
    local = local.replace(/\./g, "");
  }

  return local + domain;
}

/**
 * Normalize a phone number to approximate E.164 format.
 *
 * - Strips all non-digit characters (except leading +)
 * - Ensures the number starts with a country code digit
 * - Prepends '1' (US) if the result is exactly 10 digits
 * - Prepends '+' if not already present
 */
export function normalizePhone(phone: string): string {
  const parsed = phoneSchema.safeParse(phone);
  if (!parsed.success) {
    throw new Error(`Invalid phone: ${parsed.error.issues[0].message}`);
  }

  // Strip everything except digits
  let digits = phone.replace(/\D/g, "");

  if (digits.length === 0) {
    throw new Error("Phone number contains no digits");
  }

  // If exactly 10 digits, assume US and prepend country code
  if (digits.length === 10) {
    digits = "1" + digits;
  }

  // Basic E.164 length validation (min 7 digits, max 15 per ITU-T E.164)
  if (digits.length < 7 || digits.length > 15) {
    throw new Error(
      `Phone number has ${digits.length} digits; E.164 requires 7-15`,
    );
  }

  return "+" + digits;
}

// ---------------------------------------------------------------------------
// Hashing
// ---------------------------------------------------------------------------

/**
 * Hash a PII value with SHA-256 after normalizing (lowercase + trim).
 * Returns a lowercase hex digest.
 *
 * Use the specific `normalizeEmail` / `normalizePhone` functions BEFORE
 * calling this if you need platform-specific normalization.
 */
export function hashPII(value: string): string {
  const normalized = value.toLowerCase().trim();
  if (normalized.length === 0) {
    throw new Error("Cannot hash an empty value");
  }
  return createHash("sha256").update(normalized).digest("hex");
}
