"use client";

import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Store,
  CreditCard,
  Plug,
  Loader2,
  ChevronRight,
  CheckCircle2,
  Circle,
  Zap,
  Settings,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/providers/auth-provider";
import { UsageMeter } from "@/components/billing/usage-meter";
import { PLANS } from "@/lib/billing/plans";
import { springEase, fadeBlurUp, staggerContainer } from "@/lib/motion";
import type { PlanId } from "@/lib/billing/types";

// ── Types ──────────────────────────────────────────────────────────

interface StoreInfo {
  id: string;
  shopDomain: string;
  isActive: boolean;
  installedAt: string;
  lastSyncAt: string | null;
}

interface DashboardStats {
  stores: {
    count: number;
    limit: number;
    list: StoreInfo[];
  };
  plan: {
    id: PlanId;
    ordersUsed: number;
    ordersLimit: number;
    status: string | null;
  };
  adConnections: {
    total: number;
    google: number;
    meta: number;
    tiktok: number;
  };
  checklist: {
    storeConnected: boolean;
    planChosen: boolean;
    adPlatformsConnected: boolean;
  };
}

async function fetchDashboardStats(): Promise<DashboardStats> {
  const res = await fetch("/api/dashboard/stats");
  if (!res.ok) throw new Error("Failed to fetch dashboard stats");
  return res.json();
}

// ── Helpers ────────────────────────────────────────────────────────

function formatRelativeTime(dateStr: string | null): string {
  if (!dateStr) return "Never";
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  const diffDays = Math.floor(diffHrs / 24);
  return `${diffDays}d ago`;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// ── Component ──────────────────────────────────────────────────────

export function DashboardClient() {
  const { user, isLoading: authLoading } = useAuth();

  const { data: stats, isLoading, error } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: fetchDashboardStats,
    enabled: !authLoading && !!user,
  });

  if (authLoading || isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={24} className="animate-spin text-[#555]" />
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="glass-static p-8 text-center">
        <p className="text-[14px] text-[#ef4444]">
          Failed to load dashboard. Please try again.
        </p>
      </div>
    );
  }

  const plan = PLANS[stats.plan.id];
  const isNewUser =
    !stats.checklist.storeConnected && !stats.checklist.planChosen;
  const checklistItems = [
    {
      label: "Connect your Shopify store",
      done: stats.checklist.storeConnected,
      href: "/settings/stores",
    },
    {
      label: "Choose a plan",
      done: stats.checklist.planChosen,
      href: "/settings/billing",
    },
    {
      label: "Connect ad platforms",
      done: stats.checklist.adPlatformsConnected,
      href: "/settings/api-keys",
      comingSoon: true,
    },
  ];
  const checklistProgress = checklistItems.filter((i) => i.done).length;

  return (
    <motion.div
      className="w-full space-y-8"
      initial="hidden"
      animate="show"
      variants={staggerContainer}
    >
      {/* ── Greeting ── */}
      <motion.div variants={fadeBlurUp}>
        <h1 className="fv-display">
          {getGreeting()},{" "}
          <span className="fv-gradient-text">
            {user?.fullName ?? "there"}
          </span>
        </h1>
        <p className="text-[14px] text-[#8a8f98] mt-2">
          {stats.stores.count > 0 ? (
            <>
              <span className="font-medium text-[#d0d6e0]">
                {stats.stores.count} store{stats.stores.count !== 1 ? "s" : ""}
              </span>{" "}
              connected &middot;{" "}
              <span className="font-medium text-[#d0d6e0]">
                {plan?.name ?? "Free"}
              </span>{" "}
              plan
            </>
          ) : (
            "Get started by connecting your first Shopify store"
          )}
        </p>
      </motion.div>

      {/* ── Quick Stats ── */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
        variants={fadeBlurUp}
      >
        {/* Stores */}
        <motion.div
          className="glass-metric fv-shimmer p-5"
          variants={fadeBlurUp}
          whileHover={{
            y: -3,
            transition: { duration: 0.3, ease: [...springEase] as [number, number, number, number] },
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="fv-label">Connected Stores</span>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[rgba(0,153,255,0.1)]">
              <Store size={14} className="text-[#0099ff]" />
            </div>
          </div>
          <div className="text-[26px] font-semibold text-[#f7f8f8] tracking-tight fv-data">
            {stats.stores.count}
            <span className="text-[14px] font-normal text-[#555] ml-1">
              / {stats.stores.limit}
            </span>
          </div>
        </motion.div>

        {/* Plan + Orders */}
        <motion.div
          className="glass-metric fv-shimmer p-5"
          variants={fadeBlurUp}
          whileHover={{
            y: -3,
            transition: { duration: 0.3, ease: [...springEase] as [number, number, number, number] },
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="fv-label">Current Plan</span>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[rgba(139,92,246,0.1)]">
              <CreditCard size={14} className="text-[#8b5cf6]" />
            </div>
          </div>
          <div className="text-[26px] font-semibold text-[#f7f8f8] tracking-tight fv-data">
            {plan?.name ?? "Free"}
          </div>
          <div className="mt-3">
            <UsageMeter
              label="Orders this month"
              current={stats.plan.ordersUsed}
              max={stats.plan.ordersLimit}
            />
          </div>
        </motion.div>

        {/* Ad Connections */}
        <motion.div
          className="glass-metric fv-shimmer p-5"
          variants={fadeBlurUp}
          whileHover={{
            y: -3,
            transition: { duration: 0.3, ease: [...springEase] as [number, number, number, number] },
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="fv-label">Ad Connections</span>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[rgba(16,185,129,0.1)]">
              <Plug size={14} className="text-[#10b981]" />
            </div>
          </div>
          <div className="text-[26px] font-semibold text-[#f7f8f8] tracking-tight fv-data">
            {stats.adConnections.total}
          </div>
          <div className="flex items-center gap-3 mt-2">
            {(["google", "meta", "tiktok"] as const).map((platform) => (
              <span
                key={platform}
                className={`text-[11px] font-medium ${
                  stats.adConnections[platform] > 0
                    ? "text-[#10b981]"
                    : "text-[#555]"
                }`}
              >
                {platform.charAt(0).toUpperCase() + platform.slice(1)}{" "}
                {stats.adConnections[platform] > 0 ? "Connected" : "---"}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ── Stores + Getting Started ── */}
      <div
        className={`grid gap-5 ${
          isNewUser || checklistProgress < 3
            ? "grid-cols-1 lg:grid-cols-[1fr_380px]"
            : "grid-cols-1"
        }`}
      >
        {/* Connected Stores */}
        <motion.div className="glass-static overflow-hidden" variants={fadeBlurUp}>
          <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.06)] flex items-center justify-between">
            <h2 className="text-[16px] fv-heading">Your Stores</h2>
            <Link href="/settings/stores">
              <Button
                variant="ghost"
                size="sm"
                className="text-[12px] gap-1 text-[#8a8f98]"
              >
                Manage <ChevronRight size={14} />
              </Button>
            </Link>
          </div>
          {stats.stores.list.length > 0 ? (
            <div className="divide-y divide-[rgba(255,255,255,0.04)]">
              {stats.stores.list.map((store) => (
                <div
                  key={store.id}
                  className="px-5 py-4 flex items-center gap-4 fv-row-hover"
                >
                  <div className="w-9 h-9 rounded-lg bg-[rgba(0,153,255,0.08)] flex items-center justify-center shrink-0">
                    <Store size={16} className="text-[#0099ff]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#f7f8f8] truncate">
                      {store.shopDomain}
                    </p>
                    <p className="text-[11px] text-[#555] mt-0.5">
                      Last synced: {formatRelativeTime(store.lastSyncAt)}
                    </p>
                  </div>
                  <span className="fv-badge fv-badge-healthy">Active</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <div className="w-12 h-12 rounded-xl bg-[rgba(0,153,255,0.08)] flex items-center justify-center mx-auto mb-3">
                <Store size={20} className="text-[#0099ff]" />
              </div>
              <p className="text-[13px] text-[#8a8f98] mb-4">
                No stores connected yet
              </p>
              <Link href="/settings/stores">
                <Button className="fv-btn-primary px-5 h-9 rounded-xl text-[13px] font-medium">
                  Connect Your First Store
                </Button>
              </Link>
            </div>
          )}
        </motion.div>

        {/* Getting Started Checklist */}
        {checklistProgress < 3 && (
          <motion.div
            className="glass-static overflow-hidden"
            variants={fadeBlurUp}
          >
            <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.06)]">
              <h2 className="text-[16px] fv-heading">Getting Started</h2>
              <p className="text-[12px] text-[#555] mt-1">
                {checklistProgress} of {checklistItems.length} complete
              </p>
              <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)] mt-3 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-[#0099ff]"
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(checklistProgress / checklistItems.length) * 100}%`,
                  }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                  style={{
                    boxShadow: "0 0 8px rgba(0,153,255,0.3)",
                  }}
                />
              </div>
            </div>
            <div className="p-4 space-y-1">
              {checklistItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                    item.done
                      ? "opacity-60"
                      : "hover:bg-[rgba(255,255,255,0.03)]"
                  }`}
                >
                  {item.done ? (
                    <CheckCircle2
                      size={18}
                      className="text-[#10b981] shrink-0"
                    />
                  ) : (
                    <Circle size={18} className="text-[#333] shrink-0" />
                  )}
                  <span
                    className={`text-[13px] font-medium flex-1 ${
                      item.done
                        ? "text-[#555] line-through"
                        : "text-[#f7f8f8]"
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.comingSoon && !item.done && (
                    <span className="text-[10px] font-semibold text-[#555] bg-[rgba(255,255,255,0.04)] px-2 py-0.5 rounded">
                      Soon
                    </span>
                  )}
                  {!item.done && !item.comingSoon && (
                    <ChevronRight size={14} className="text-[#333]" />
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* ── Quick Actions ── */}
      <motion.div variants={fadeBlurUp}>
        <h2 className="text-[16px] fv-heading mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              label: "Connect Store",
              description: "Add a Shopify store",
              href: "/settings/stores",
              icon: Store,
              color: "#0099ff",
            },
            {
              label: "Manage Billing",
              description: "Plans and usage",
              href: "/settings/billing",
              icon: CreditCard,
              color: "#8b5cf6",
            },
            {
              label: "Settings",
              description: "API keys and config",
              href: "/settings/api-keys",
              icon: Settings,
              color: "#f59e0b",
            },
          ].map((action) => (
            <Link key={action.label} href={action.href}>
              <motion.div
                className="glass p-5 group cursor-pointer"
                whileHover={{
                  y: -3,
                  transition: { duration: 0.3, ease: [...springEase] as [number, number, number, number] },
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${action.color}15` }}
                  >
                    <action.icon size={18} style={{ color: action.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[14px] font-semibold text-[#f7f8f8]">
                      {action.label}
                    </p>
                    <p className="text-[12px] text-[#555] mt-0.5">
                      {action.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="text-[#333] group-hover:text-[#8a8f98] transition-colors"
                  />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Free plan upgrade banner */}
      {stats.plan.id === "free" && (
        <motion.div
          variants={fadeBlurUp}
          className="glass-static p-6 flex items-center gap-5"
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-[rgba(0,153,255,0.08)] shrink-0">
            <Zap size={22} className="text-[#0099ff]" />
          </div>
          <div className="flex-1">
            <h3 className="text-[15px] font-semibold text-[#f7f8f8]">
              Upgrade to unlock more
            </h3>
            <p className="text-[13px] text-[#8a8f98] mt-0.5">
              Get higher order limits, more stores, and access to all tools.
            </p>
          </div>
          <Link href="/settings/billing">
            <Button className="fv-btn-primary px-5 h-9 rounded-xl text-[13px] font-medium">
              <Zap size={14} />
              View Plans
            </Button>
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
}
