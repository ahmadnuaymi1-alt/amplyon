import type { Plan, PlanId } from "./types";

// ---------------------------------------------------------------------------
// Plan definitions — prices in cents (USD)
// ---------------------------------------------------------------------------

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    ordersLimit: 100,
    storesLimit: 1,
  },
  starter: {
    id: "starter",
    name: "Starter",
    price: 3900,
    ordersLimit: 500,
    storesLimit: 2,
  },
  growth: {
    id: "growth",
    name: "Growth",
    price: 9900,
    ordersLimit: 2500,
    storesLimit: 5,
  },
  scale: {
    id: "scale",
    name: "Scale",
    price: 19900,
    ordersLimit: 8000,
    storesLimit: 10,
  },
  agency: {
    id: "agency",
    name: "Agency",
    price: 49900,
    ordersLimit: 50000,
    storesLimit: 50,
  },
} as const;

/**
 * Look up a plan by ID. Returns `undefined` for unknown plan IDs.
 */
export function getPlan(planId: string): Plan | undefined {
  return PLANS[planId as PlanId];
}
