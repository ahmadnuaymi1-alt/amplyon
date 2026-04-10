import { z } from "zod";

// ---------------------------------------------------------------------------
// Token health status
// ---------------------------------------------------------------------------

export const tokenHealthStatusSchema = z.enum([
  "ok",
  "expired",
  "revoked",
  "error",
]);

export type TokenHealthStatus = z.infer<typeof tokenHealthStatusSchema>;

// ---------------------------------------------------------------------------
// Health check result (single token)
// ---------------------------------------------------------------------------

export const tokenHealthResultSchema = z.object({
  status: tokenHealthStatusSchema,
  message: z.string().optional(),
  checkedAt: z.date(),
});

export type TokenHealthResult = z.infer<typeof tokenHealthResultSchema>;

// ---------------------------------------------------------------------------
// Health check report (used by orchestrator + queue)
// ---------------------------------------------------------------------------

export const tokenHealthReportSchema = z.object({
  orgId: z.string(),
  tokenType: z.enum(["shopify", "google", "meta", "tiktok"]),
  tokenId: z.string(),
  result: tokenHealthResultSchema,
});

export type TokenHealthReport = z.infer<typeof tokenHealthReportSchema>;
