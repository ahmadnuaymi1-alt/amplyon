import Stripe from "stripe";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { organizations } from "@/lib/db/schema";
import { PLANS } from "./plans";
import type { PlanId, SubscriptionInfo } from "./types";

// ---------------------------------------------------------------------------
// Stripe client (lazy init — key may not exist yet)
// ---------------------------------------------------------------------------

let _stripe: Stripe | null = null;

function getStripe(): Stripe {
  if (_stripe) return _stripe;

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Complete Stripe account setup before using billing features.",
    );
  }

  _stripe = new Stripe(key, { apiVersion: "2026-03-25.dahlia" });
  return _stripe;
}

// ---------------------------------------------------------------------------
// Price ID mapping — fill in after creating Stripe products
// ---------------------------------------------------------------------------

/** Maps Stripe price IDs to internal plan IDs. */
const PRICE_TO_PLAN: Record<string, PlanId> = {
  // Fill these in after creating products in Stripe Dashboard:
  // "price_xxx": "starter",
  // "price_yyy": "growth",
  // "price_zzz": "scale",
  // "price_aaa": "agency",
};

/** Maps internal plan IDs to Stripe price IDs. */
const PLAN_TO_PRICE: Record<string, string> = {
  // Fill these in after creating products in Stripe Dashboard:
  // starter: "price_xxx",
  // growth: "price_yyy",
  // scale: "price_zzz",
  // agency: "price_aaa",
};

/**
 * Look up the internal plan ID for a Stripe price ID.
 */
export function planIdFromPriceId(priceId: string): PlanId | undefined {
  return PRICE_TO_PLAN[priceId];
}

/**
 * Look up the Stripe price ID for an internal plan ID.
 */
export function priceIdFromPlanId(planId: string): string | undefined {
  return PLAN_TO_PRICE[planId];
}

// ---------------------------------------------------------------------------
// Stripe customer management
// ---------------------------------------------------------------------------

/**
 * Get or create a Stripe customer for the given organization.
 */
async function getOrCreateCustomer(
  orgId: string,
  email: string,
): Promise<string> {
  const [org] = await db
    .select({
      stripeCustomerId: organizations.stripeCustomerId,
      name: organizations.name,
    })
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1);

  if (!org) {
    throw new Error(`Organization ${orgId} not found`);
  }

  if (org.stripeCustomerId) {
    return org.stripeCustomerId;
  }

  const stripe = getStripe();
  const customer = await stripe.customers.create({
    email,
    name: org.name,
    metadata: { orgId },
  });

  await db
    .update(organizations)
    .set({ stripeCustomerId: customer.id })
    .where(eq(organizations.id, orgId));

  return customer.id;
}

// ---------------------------------------------------------------------------
// Checkout
// ---------------------------------------------------------------------------

/**
 * Create a Stripe Checkout session for upgrading to a paid plan.
 * Returns the checkout URL.
 */
export async function createCheckoutSession(
  orgId: string,
  email: string,
  planId: string,
  successUrl: string,
  cancelUrl: string,
): Promise<string> {
  const priceId = priceIdFromPlanId(planId);
  if (!priceId) {
    throw new Error(
      `No Stripe price ID configured for plan "${planId}". Stripe products must be created first.`,
    );
  }

  const customerId = await getOrCreateCustomer(orgId, email);
  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { orgId, planId },
  });

  if (!session.url) {
    throw new Error("Stripe did not return a checkout URL");
  }

  return session.url;
}

// ---------------------------------------------------------------------------
// Customer portal
// ---------------------------------------------------------------------------

/**
 * Create a Stripe Customer Portal session for self-service billing management.
 * Returns the portal URL.
 */
export async function createCustomerPortalSession(
  orgId: string,
  returnUrl: string,
): Promise<string> {
  const [org] = await db
    .select({ stripeCustomerId: organizations.stripeCustomerId })
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1);

  if (!org?.stripeCustomerId) {
    throw new Error("No Stripe customer exists for this organization");
  }

  const stripe = getStripe();
  const session = await stripe.billingPortal.sessions.create({
    customer: org.stripeCustomerId,
    return_url: returnUrl,
  });

  return session.url;
}

// ---------------------------------------------------------------------------
// Subscription queries
// ---------------------------------------------------------------------------

/**
 * Get the current subscription info for an organization from the database.
 */
export async function getSubscription(
  orgId: string,
): Promise<SubscriptionInfo | null> {
  const [org] = await db
    .select({
      planId: organizations.planId,
      subscriptionStatus: organizations.subscriptionStatus,
      stripeSubscriptionId: organizations.stripeSubscriptionId,
    })
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1);

  if (!org || !org.subscriptionStatus || org.planId === "free") {
    return null;
  }

  // For detailed period info, query Stripe directly
  if (org.stripeSubscriptionId) {
    try {
      const stripe = getStripe();
      const sub = await stripe.subscriptions.retrieve(
        org.stripeSubscriptionId,
      );

      // In recent Stripe API versions, period is on subscription items
      const firstItem = sub.items?.data?.[0];
      const periodStart = firstItem?.current_period_start;
      const periodEnd = firstItem?.current_period_end;

      return {
        planId: org.planId,
        status: mapStripeStatus(sub.status),
        currentPeriodStart: periodStart ? new Date(periodStart * 1000) : new Date(),
        currentPeriodEnd: periodEnd ? new Date(periodEnd * 1000) : new Date(),
        cancelAtPeriodEnd: sub.cancel_at_period_end,
      };
    } catch {
      // Stripe unavailable — return what we have from DB
    }
  }

  return {
    planId: org.planId,
    status: mapStripeStatus(org.subscriptionStatus),
    currentPeriodStart: new Date(),
    currentPeriodEnd: new Date(),
    cancelAtPeriodEnd: false,
  };
}

// ---------------------------------------------------------------------------
// Cancel
// ---------------------------------------------------------------------------

/**
 * Cancel the organization's subscription at the end of the current period.
 */
export async function cancelSubscription(orgId: string): Promise<void> {
  const [org] = await db
    .select({ stripeSubscriptionId: organizations.stripeSubscriptionId })
    .from(organizations)
    .where(eq(organizations.id, orgId))
    .limit(1);

  if (!org?.stripeSubscriptionId) {
    throw new Error("No active subscription found for this organization");
  }

  const stripe = getStripe();
  await stripe.subscriptions.update(org.stripeSubscriptionId, {
    cancel_at_period_end: true,
  });
}

// ---------------------------------------------------------------------------
// Webhook event processing
// ---------------------------------------------------------------------------

/**
 * Process a Stripe subscription event and update the organization.
 */
export async function handleSubscriptionEvent(
  subscription: Stripe.Subscription,
): Promise<void> {
  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer.id;

  // Find org by Stripe customer ID
  const [org] = await db
    .select({ id: organizations.id })
    .from(organizations)
    .where(eq(organizations.stripeCustomerId, customerId))
    .limit(1);

  if (!org) {
    console.error(
      `[stripe] No organization found for Stripe customer ${customerId}`,
    );
    return;
  }

  // Determine plan from price ID
  const priceId = subscription.items.data[0]?.price?.id;
  const planId = priceId ? planIdFromPriceId(priceId) : undefined;
  const plan = planId ? PLANS[planId] : undefined;

  const status = mapStripeStatus(subscription.status);

  await db
    .update(organizations)
    .set({
      stripeSubscriptionId: subscription.id,
      subscriptionStatus: subscription.status as typeof organizations.subscriptionStatus.enumValues[number],
      ...(plan && {
        planId: plan.id,
        ordersLimit: plan.ordersLimit,
        storesLimit: plan.storesLimit,
      }),
      updatedAt: new Date(),
    })
    .where(eq(organizations.id, org.id));
}

/**
 * Handle subscription deletion — downgrade to free plan.
 */
export async function handleSubscriptionDeleted(
  subscription: Stripe.Subscription,
): Promise<void> {
  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : subscription.customer.id;

  const [org] = await db
    .select({ id: organizations.id })
    .from(organizations)
    .where(eq(organizations.stripeCustomerId, customerId))
    .limit(1);

  if (!org) return;

  const freePlan = PLANS.free;

  await db
    .update(organizations)
    .set({
      planId: "free",
      subscriptionStatus: "canceled",
      stripeSubscriptionId: null,
      ordersLimit: freePlan.ordersLimit,
      storesLimit: freePlan.storesLimit,
      updatedAt: new Date(),
    })
    .where(eq(organizations.id, org.id));
}

/**
 * Handle payment failure — mark subscription as past_due.
 */
export async function handlePaymentFailed(
  invoice: Stripe.Invoice,
): Promise<void> {
  const customerId =
    typeof invoice.customer === "string"
      ? invoice.customer
      : invoice.customer?.id;

  if (!customerId) return;

  const [org] = await db
    .select({ id: organizations.id })
    .from(organizations)
    .where(eq(organizations.stripeCustomerId, customerId))
    .limit(1);

  if (!org) return;

  await db
    .update(organizations)
    .set({
      subscriptionStatus: "past_due",
      updatedAt: new Date(),
    })
    .where(eq(organizations.id, org.id));
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function mapStripeStatus(
  status: string | null,
): SubscriptionInfo["status"] {
  switch (status) {
    case "active":
      return "active";
    case "trialing":
      return "trialing";
    case "past_due":
      return "past_due";
    case "canceled":
    case "incomplete_expired":
      return "canceled";
    case "unpaid":
    case "incomplete":
    case "paused":
      return "unpaid";
    default:
      return "unpaid";
  }
}
