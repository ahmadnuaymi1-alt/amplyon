import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";
import { createCheckoutSession } from "@/lib/billing/stripe";
import { planIdSchema } from "@/lib/billing/types";

const checkoutRequestSchema = z.object({
  planId: planIdSchema.refine((v) => v !== "free", {
    message: "Cannot checkout for the free plan",
  }),
  successUrl: z.string().url(),
  cancelUrl: z.string().url(),
});

export async function POST(request: Request) {
  const authUser = await getAuthenticatedUser();
  if (!authUser) {
    return unauthorizedResponse();
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  const parsed = checkoutRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    const url = await createCheckoutSession(
      authUser.orgId,
      authUser.email,
      parsed.data.planId,
      parsed.data.successUrl,
      parsed.data.cancelUrl,
    );

    return NextResponse.json({ url });
  } catch (err) {
    console.error(
      "[billing/checkout] Error:",
      err instanceof Error ? err.message : err,
    );
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create checkout session" },
      { status: 500 },
    );
  }
}
