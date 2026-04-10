"use client";

import { motion } from "framer-motion";
import { Check, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Plan } from "@/lib/billing/types";

interface PlanCardProps {
  plan: Plan;
  isCurrent: boolean;
  isRecommended: boolean;
  onSelect: (planId: string) => void;
  loading: boolean;
}

function formatPrice(cents: number): string {
  if (cents === 0) return "$0";
  return `$${Math.round(cents / 100)}`;
}

const PLAN_FEATURES: Record<string, string[]> = {
  free: [
    "100 orders/month",
    "1 store",
    "Basic conversion tracking",
    "Community support",
  ],
  starter: [
    "500 orders/month",
    "2 stores",
    "All conversion platforms",
    "Webhook health monitoring",
    "Email support",
  ],
  growth: [
    "2,500 orders/month",
    "5 stores",
    "All conversion platforms",
    "GMC Scout compliance audits",
    "P&L reporting",
    "Priority support",
  ],
  scale: [
    "8,000 orders/month",
    "10 stores",
    "Everything in Growth",
    "Product Uploader",
    "NicheScout access",
    "Dedicated support",
  ],
  agency: [
    "50,000 orders/month",
    "50 stores",
    "Everything in Scale",
    "Store Spy intelligence",
    "White-label options",
    "Account manager",
  ],
};

export function PlanCard({
  plan,
  isCurrent,
  isRecommended,
  onSelect,
  loading,
}: PlanCardProps) {
  const features = PLAN_FEATURES[plan.id] ?? [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={`glass-static p-6 relative flex flex-col ${
        isRecommended
          ? "border-[#0099ff]/30 shadow-[0_0_24px_rgba(0,153,255,0.08)]"
          : ""
      } ${isCurrent ? "border-[rgba(16,185,129,0.3)]" : ""}`}
    >
      {/* Recommended badge */}
      {isRecommended && !isCurrent && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="flex items-center gap-1 text-[11px] font-semibold text-[#0099ff] bg-[rgba(0,153,255,0.1)] border border-[rgba(0,153,255,0.2)] rounded-full px-3 py-1">
            <Sparkles size={12} />
            Recommended
          </span>
        </div>
      )}

      {/* Plan name + price */}
      <div className="mb-5">
        <h3 className="text-[16px] font-semibold text-[#f7f8f8] mb-1">
          {plan.name}
        </h3>
        <div className="flex items-baseline gap-1">
          <span className="text-[28px] font-bold tracking-tight text-[#f7f8f8]">
            {formatPrice(plan.price)}
          </span>
          {plan.price > 0 && (
            <span className="text-[13px] text-[#555]">/mo</span>
          )}
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-2.5 mb-6 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check
              size={14}
              className="text-[#10b981] mt-0.5 shrink-0"
            />
            <span className="text-[13px] text-[#8a8f98]">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Action */}
      {isCurrent ? (
        <span className="fv-badge fv-badge-healthy w-full justify-center py-2 text-[12px]">
          Current Plan
        </span>
      ) : (
        <Button
          onClick={() => onSelect(plan.id)}
          disabled={loading}
          className={`w-full h-9 rounded-xl text-[13px] font-medium ${
            isRecommended
              ? "fv-btn-primary"
              : "fv-btn-secondary"
          }`}
        >
          {loading ? (
            <Loader2 size={14} className="animate-spin" />
          ) : plan.price === 0 ? (
            "Downgrade"
          ) : (
            "Upgrade"
          )}
        </Button>
      )}
    </motion.div>
  );
}
