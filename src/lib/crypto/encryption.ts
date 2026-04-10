import { createCipheriv, createDecipheriv, randomBytes } from "crypto";
import { z } from "zod";

// ---------------------------------------------------------------------------
// Errors
// ---------------------------------------------------------------------------

export class EncryptionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EncryptionError";
  }
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const IV_LENGTH = 12; // AES-GCM recommended IV size
const AUTH_TAG_LENGTH = 16; // AES-GCM auth tag length
const KEY_HEX_LENGTH = 64; // 32 bytes = 64 hex chars
const ALGORITHM = "aes-256-gcm" as const;

// ---------------------------------------------------------------------------
// Zod Schemas
// ---------------------------------------------------------------------------

/** Validates a 64-character hex string (32-byte encryption key). */
export const encryptionKeySchema = z
  .string()
  .length(KEY_HEX_LENGTH, `Encryption key must be exactly ${KEY_HEX_LENGTH} hex characters (32 bytes)`)
  .regex(/^[0-9a-f]+$/i, "Encryption key must be a valid hex string");

/** Validates the base64-encoded encrypted token format. */
export const encryptedTokenSchema = z
  .string()
  .min(1, "Encrypted token must not be empty")
  .refine(
    (val) => {
      try {
        const buf = Buffer.from(val, "base64");
        // Minimum: IV (12) + auth tag (16) + at least 1 byte ciphertext
        return buf.length >= IV_LENGTH + AUTH_TAG_LENGTH + 1;
      } catch {
        return false;
      }
    },
    { message: "Invalid encrypted token format" },
  );

// ---------------------------------------------------------------------------
// Key helpers
// ---------------------------------------------------------------------------

function getEncryptionKey(): Buffer {
  const keyHex = process.env.TOKEN_ENCRYPTION_KEY;
  if (!keyHex) {
    throw new EncryptionError(
      "TOKEN_ENCRYPTION_KEY environment variable is not set",
    );
  }

  const parsed = encryptionKeySchema.safeParse(keyHex);
  if (!parsed.success) {
    throw new EncryptionError(
      `Invalid TOKEN_ENCRYPTION_KEY: ${parsed.error.issues[0].message}`,
    );
  }

  return Buffer.from(keyHex, "hex");
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Encrypt a plaintext string with AES-256-GCM.
 *
 * Output format: base64( iv[12] + authTag[16] + ciphertext[...] )
 */
export function encryptToken(plaintext: string): string {
  if (!plaintext) {
    throw new EncryptionError("Cannot encrypt an empty string");
  }

  const key = getEncryptionKey();
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, key, iv);

  const encrypted = Buffer.concat([
    cipher.update(plaintext, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();

  // iv (12) + authTag (16) + ciphertext
  const combined = Buffer.concat([iv, authTag, encrypted]);
  return combined.toString("base64");
}

/**
 * Decrypt a token previously encrypted with {@link encryptToken}.
 *
 * Expects base64( iv[12] + authTag[16] + ciphertext[...] ).
 */
export function decryptToken(encrypted: string): string {
  const parsed = encryptedTokenSchema.safeParse(encrypted);
  if (!parsed.success) {
    throw new EncryptionError(
      `Invalid encrypted token: ${parsed.error.issues[0].message}`,
    );
  }

  const key = getEncryptionKey();
  const combined = Buffer.from(encrypted, "base64");

  const iv = combined.subarray(0, IV_LENGTH);
  const authTag = combined.subarray(IV_LENGTH, IV_LENGTH + AUTH_TAG_LENGTH);
  const ciphertext = combined.subarray(IV_LENGTH + AUTH_TAG_LENGTH);

  try {
    const decipher = createDecipheriv(ALGORITHM, key, iv);
    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final(),
    ]);

    return decrypted.toString("utf8");
  } catch {
    throw new EncryptionError(
      "Decryption failed: invalid ciphertext, wrong key, or tampered data",
    );
  }
}

/**
 * Generate a cryptographically secure 32-byte encryption key.
 * Returns a 64-character hex string suitable for TOKEN_ENCRYPTION_KEY.
 */
export function generateEncryptionKey(): string {
  return randomBytes(32).toString("hex");
}
