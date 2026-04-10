"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlanCard } from "./plan-card";
import { PLANS } from "@/lib/billing/plans";
import type { PlanId } from "@/lib/billing/types";

interface PlanSelectorProps {
  currentPlanId: PlanId;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const PLAN_ORDER: PlanId[] = ["free", "starter", "growth", "scale", "agency"];
const RECOMMENDED_PLAN: PlanId = "growth";

export function PlanSelector({
  currentPlanId,
  open,
  onOpenChange,
  onSuccess,
}: PlanSelectorProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSelect(planId: string) {
    if (planId === currentPlanId) return;
    setLoadingPlan(planId);
    setError(null);

    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId,
          successUrl: `${window.location.origin}/settings/billing?success=true`,
          cancelUrl: `${window.location.origin}/settings/billing?canceled=true`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to create checkout session");
        setLoadingPlan(null);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        onSuccess();
        onOpenChange(false);
      }
    } catch {
      setError("Network error. Please try again.");
      setLoadingPlan(null);
    }
  }

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[20px] font-semibold text-[#f7f8f8]">
              Choose a Plan
            </h2>
            <p className="text-[13px] text-[#8a8f98] mt-1">
              Select the plan that fits your business
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onOpenChange(false)}
            className="text-[#555] hover:text-[#f7f8f8]"
          >
            <X size={16} />
          </Button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.15)] p-3"
          >
            <p className="text-[13px] text-[#ef4444]">{error}</p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {PLAN_ORDER.map((planId) => {
            const plan = PLANS[planId];
            return (
              <PlanCard
                key={planId}
                plan={plan}
                isCurrent={planId === currentPlanId}
                isRecommended={planId === RECOMMENDED_PLAN}
                onSelect={handleSelect}
                loading={loadingPlan === planId}
              />
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
