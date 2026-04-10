import { z } from "zod";

// ---------------------------------------------------------------------------
// Environment variable schema
// ---------------------------------------------------------------------------

const envSchema = z.object({
  // ── Supabase (required) ──────────────────────────────────────────────
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .url("NEXT_PUBLIC_SUPABASE_URL must be a valid URL"),

  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(1, "NEXT_PUBLIC_SUPABASE_ANON_KEY is required"),

  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(1, "SUPABASE_SERVICE_ROLE_KEY is required"),

  SUPABASE_DB_URL: z
    .string()
    .min(1, "SUPABASE_DB_URL is required"),

  // ── Redis / Upstash (required) ───────────────────────────────────────
  UPSTASH_REDIS_REST_URL: z
    .string()
    .url("UPSTASH_REDIS_REST_URL must be a valid URL"),

  UPSTASH_REDIS_REST_TOKEN: z
    .string()
    .min(1, "UPSTASH_REDIS_REST_TOKEN is required"),

  REDIS_URL: z
    .string()
    .min(1, "REDIS_URL is required"),

  // ── Encryption (required) ────────────────────────────────────────────
  TOKEN_ENCRYPTION_KEY: z
    .string()
    .length(64, "TOKEN_ENCRYPTION_KEY must be exactly 64 hex characters (32 bytes)")
    .regex(/^[0-9a-f]+$/i, "TOKEN_ENCRYPTION_KEY must be a valid hex string"),

  // ── Stripe (optional — not available until operator completes setup) ─
  STRIPE_SECRET_KEY: z
    .string()
    .startsWith("sk_", "STRIPE_SECRET_KEY must start with sk_")
    .optional(),

  STRIPE_PUBLISHABLE_KEY: z
    .string()
    .startsWith("pk_", "STRIPE_PUBLISHABLE_KEY must start with pk_")
    .optional(),

  STRIPE_WEBHOOK_SECRET: z
    .string()
    .startsWith("whsec_", "STRIPE_WEBHOOK_SECRET must start with whsec_")
    .optional(),

  // ── Shopify (optional — not available until app is approved) ─────────
  SHOPIFY_API_KEY: z.string().optional(),
  SHOPIFY_API_SECRET: z.string().optional(),

  // ── App ──────────────────────────────────────────────────────────────
  NEXT_PUBLIC_APP_URL: z
    .string()
    .url("NEXT_PUBLIC_APP_URL must be a valid URL")
    .optional(),

  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
});

// ---------------------------------------------------------------------------
// Exported type
// ---------------------------------------------------------------------------

export type Env = z.infer<typeof envSchema>;

// ---------------------------------------------------------------------------
// Validated env singleton
// ---------------------------------------------------------------------------

let _env: Env | undefined;

/**
 * Parse and validate all environment variables.
 *
 * Call this once at app startup (e.g. in `instrumentation.ts` or a top-level
 * layout). Throws with a detailed error listing every missing/invalid var.
 *
 * Subsequent calls return the cached result.
 */
export function validateEnv(): Env {
  if (_env) return _env;

  const result = envSchema.safeParse(process.env);

  if (!result.success) {
    const errors = result.error.issues
      .map((issue) => `  ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");

    throw new Error(
      `Environment validation failed:\n${errors}\n\nCheck your .env file against .env.example.`,
    );
  }

  _env = result.data;
  return _env;
}

/**
 * Access the validated environment.
 *
 * Throws if {@link validateEnv} has not been called yet.
 */
export function env(): Env {
  if (!_env) {
    return validateEnv();
  }
  return _env;
}
