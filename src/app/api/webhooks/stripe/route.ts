import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { stripeEvents } from "@/lib/db/schema";
import { getRawBody } from "@/lib/webhooks/raw-body";
import { verifyStripeWebhook } from "@/lib/webhooks/verify";
import {
  handleSubscriptionEvent,
  handleSubscriptionDeleted,
  handlePaymentFailed,
} from "@/lib/billing/stripe";

// ---------------------------------------------------------------------------
// Stripe webhook endpoint — NOT auth-protected (Stripe calls this directly)
// ---------------------------------------------------------------------------

export async function POST(request: Request) {
  // ── Read raw body for HMAC verification ──────────────────────────
  let rawBody: Buffer;
  try {
    rawBody = await getRawBody(request);
  } catch {
    return NextResponse.json(
      { error: "Failed to read request body" },
      { status: 400 },
    );
  }

  // ── Verify webhook signature ─────────────────────────────────────
  const signatureHeader = request.headers.get("stripe-signature");
  if (!signatureHeader) {
    return NextResponse.json(
      { error: "Missing Stripe-Signature header" },
      { status: 400 },
    );
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("[stripe-webhook] STRIPE_WEBHOOK_SECRET is not configured");
    return NextResponse.json(
      { error: "Webhook not configured" },
      { status: 500 },
    );
  }

  try {
    verifyStripeWebhook(rawBody, signatureHeader, webhookSecret);
  } catch (err) {
    console.error(
      "[stripe-webhook] Signature verification failed:",
      err instanceof Error ? err.message : err,
    );
    return NextResponse.json(
      { error: "Invalid webhook signature" },
      { status: 401 },
    );
  }

  // ── Parse event ──────────────────────────────────────────────────
  let event: { id: string; type: string; data: { object: Record<string, unknown> } };
  try {
    event = JSON.parse(rawBody.toString("utf8")) as typeof event;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload" },
      { status: 400 },
    );
  }

  // ── Deduplicate — check if we've already processed this event ───
  const [existing] = await db
    .select({ id: stripeEvents.id })
    .from(stripeEvents)
    .where(eq(stripeEvents.stripeEventId, event.id))
    .limit(1);

  if (existing) {
    // Already processed — return 200 to prevent Stripe retries
    return NextResponse.json({ received: true, deduplicated: true });
  }

  // ── Process event ────────────────────────────────────────────────
  try {
    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as unknown as Stripe.Subscription;
        await handleSubscriptionEvent(subscription);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as unknown as Stripe.Subscription;
        await handleSubscriptionDeleted(subscription);
        break;
      }

      case "invoice.payment_succeeded": {
        // Payment succeeded — subscription handlers already set status to active
        // Log for auditing, no additional action needed
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as unknown as Stripe.Invoice;
        await handlePaymentFailed(invoice);
        break;
      }

      default:
        // Unhandled event type — acknowledge but don't process
        break;
    }

    // ── Record event to prevent reprocessing ───────────────────────
    // Find org ID from the customer in the event data
    const customerField = event.data.object.customer;
    const customerId =
      typeof customerField === "string"
        ? customerField
        : (customerField as { id?: string } | null)?.id;

    let orgId: string | undefined;
    if (customerId) {
      const { organizations } = await import("@/lib/db/schema");
      const [org] = await db
        .select({ id: organizations.id })
        .from(organizations)
        .where(eq(organizations.stripeCustomerId, customerId as string))
        .limit(1);
      orgId = org?.id;
    }

    if (orgId) {
      await db.insert(stripeEvents).values({
        orgId,
        stripeEventId: event.id,
        eventType: event.type,
        eventData: event.data.object,
      });
    } else {
      console.warn(
        `[stripe-webhook] No org found for customer ${customerId ?? "unknown"} on event ${event.type} (${event.id}). Event not recorded for dedup.`
      );
    }
  } catch (err) {
    console.error(
      `[stripe-webhook] Error processing ${event.type}:`,
      err instanceof Error ? err.message : err,
    );
    // Return 500 so Stripe retries
    return NextResponse.json(
      { error: "Internal processing error" },
      { status: 500 },
    );
  }

  return NextResponse.json({ received: true });
}
