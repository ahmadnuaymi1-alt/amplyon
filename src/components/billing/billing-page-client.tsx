"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import {
  CreditCard,
  Loader2,
  ArrowUpRight,
  Zap,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { UsageMeter } from "./usage-meter";
import { PlanSelector } from "./plan-selector";
import { PLANS } from "@/lib/billing/plans";
import type { PlanId } from "@/lib/billing/types";

interface SubscriptionData {
  planId: PlanId;
  planName: string;
  status: string;
  ordersUsed: number;
  ordersLimit: number;
  storesUsed: number;
  storesLimit: number;
  price: number;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

async function fetchSubscription(): Promise<SubscriptionData> {
  const res = await fetch("/api/billing/subscription");
  if (!res.ok) {
    throw new Error("Failed to fetch subscription");
  }
  return res.json();
}

function formatPrice(cents: number): string {
  if (cents === 0) return "Free";
  return `$${Math.round(cents / 100)}/mo`;
}

function getStatusBadge(status: string): { className: string; label: string } {
  switch (status) {
    case "active":
      return { className: "fv-badge fv-badge-healthy", label: "Active" };
    case "trialing":
      return { className: "fv-badge fv-badge-healthy", label: "Trial" };
    case "past_due":
      return { className: "fv-badge fv-badge-warning", label: "Past Due" };
    case "canceled":
      return { className: "fv-badge fv-badge-critical", label: "Canceled" };
    case "unpaid":
      return { className: "fv-badge fv-badge-critical", label: "Unpaid" };
    default:
      return { className: "fv-badge fv-badge-healthy", label: "Free" };
  }
}

export function BillingPageClient() {
  const [showPlans, setShowPlans] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);
  const queryClient = useQueryClient();

  const { data: subscription, isLoading, error } = useQuery({
    queryKey: ["billing-subscription"],
    queryFn: fetchSubscription,
  });

  async function handleManageBilling() {
    setPortalLoading(true);
    try {
      const res = await fetch("/api/billing/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ returnUrl: window.location.href }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch {
      // Portal redirect failed — user can try again
    } finally {
      setPortalLoading(false);
    }
  }

  function handlePlanChangeSuccess() {
    queryClient.invalidateQueries({ queryKey: ["billing-subscription"] });
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#555]" />
      </div>
    );
  }

  if (error || !subscription) {
    return (
      <div className="glass-static p-8 text-center">
        <p className="text-[14px] text-[#ef4444]">
          Failed to load billing information. Please try again.
        </p>
      </div>
    );
  }

  const statusBadge = getStatusBadge(subscription.status);
  const isFree = subscription.planId === "free";
  const currentPlan = PLANS[subscription.planId];

  return (
    <motion.div
      className="w-full space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-[32px] font-semibold tracking-tight text-foreground"
            style={{ letterSpacing: "-0.5px" }}
          >
            Billing
          </h1>
          <p className="text-[15px] text-muted-foreground mt-1">
            Manage your subscription and usage
          </p>
        </div>
        {!isFree && (
          <Button
            onClick={handleManageBilling}
            disabled={portalLoading}
            className="fv-btn-secondary px-4 h-9 rounded-xl text-[13px] font-medium"
          >
            {portalLoading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <ExternalLink size={14} />
            )}
            Manage Billing
          </Button>
        )}
      </div>

      {/* Current Plan Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="glass-static p-6"
      >
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[rgba(0,153,255,0.08)]">
              <CreditCard size={20} className="text-[#0099ff]" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-[18px] font-semibold text-[#f7f8f8]">
                  {currentPlan?.name ?? subscription.planName} Plan
                </h2>
                <span className={statusBadge.className}>
                  {statusBadge.label}
                </span>
              </div>
              <p className="text-[13px] text-[#8a8f98] mt-0.5">
                {formatPrice(subscription.price)}
                {subscription.currentPeriodEnd && (
                  <>
                    {" "}
                    &middot; Renews{" "}
                    {new Date(subscription.currentPeriodEnd).toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" }
                    )}
                  </>
                )}
                {subscription.cancelAtPeriodEnd && (
                  <span className="text-[#f59e0b] ml-2">
                    Cancels at period end
                  </span>
                )}
              </p>
            </div>
          </div>
          <Button
            onClick={() => setShowPlans(!showPlans)}
            className="fv-btn-primary px-4 h-9 rounded-xl text-[13px] font-medium"
          >
            {isFree ? (
              <>
                <Zap size={14} />
                Upgrade
              </>
            ) : (
              <>
                <ArrowUpRight size={14} />
                Change Plan
              </>
            )}
          </Button>
        </div>

        {/* Usage Meters */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-5 space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#555] mb-3">
            Current Usage
          </p>
          <UsageMeter
            label="Orders this month"
            current={subscription.ordersUsed}
            max={subscription.ordersLimit}
          />
          <UsageMeter
            label="Connected stores"
            current={subscription.storesUsed}
            max={subscription.storesLimit}
          />
        </div>
      </motion.div>

      {/* Free plan upgrade CTA */}
      {isFree && !showPlans && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="glass-static p-8 text-center"
        >
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[rgba(0,153,255,0.08)] mx-auto mb-4">
            <Zap size={24} className="text-[#0099ff]" />
          </div>
          <h3 className="text-[16px] font-semibold text-[#f7f8f8] mb-2">
            Upgrade to unlock all features
          </h3>
          <p className="text-[13px] text-[#8a8f98] max-w-md mx-auto mb-6">
            Get access to all conversion tracking platforms, more stores,
            higher order limits, and premium tools like GMC Scout and P&L
            reporting.
          </p>
          <Button
            onClick={() => setShowPlans(true)}
            className="fv-btn-primary px-6 h-9 rounded-xl text-[13px] font-medium"
          >
            <Zap size={14} />
            View Plans
          </Button>
        </motion.div>
      )}

      {/* Plan Selector */}
      <PlanSelector
        currentPlanId={subscription.planId}
        open={showPlans}
        onOpenChange={setShowPlans}
        onSuccess={handlePlanChangeSuccess}
      />
    </motion.div>
  );
}
