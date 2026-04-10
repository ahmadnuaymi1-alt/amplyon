import { NextResponse } from "next/server";
import { z } from "zod";
import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/lib/auth";
import { createCustomerPortalSession } from "@/lib/billing/stripe";

const portalRequestSchema = z.object({
  returnUrl: z.string().url(),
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

  const parsed = portalRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.issues },
      { status: 400 },
    );
  }

  try {
    const url = await createCustomerPortalSession(
      authUser.orgId,
      parsed.data.returnUrl,
    );

    return NextResponse.json({ url });
  } catch (err) {
    console.error(
      "[billing/portal] Error:",
      err instanceof Error ? err.message : err,
    );
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create portal session" },
      { status: 500 },
    );
  }
}
