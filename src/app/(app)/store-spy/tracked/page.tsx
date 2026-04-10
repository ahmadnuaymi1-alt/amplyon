"use client";

import { TrendingUp, TrendingDown, Eye } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.storespy;

const stores = [
  {
    name: "Luxe Living UK",
    url: "luxe-living-uk.myshopify.com",
    revenue: "$45K/mo",
    products: 187,
    lastUpdated: "2 hrs ago",
    trend: "up",
    revenueChange: "+12%",
    barWidth: "100%",
  },
  {
    name: "Nordic Home Store",
    url: "nordic-home-store.myshopify.com",
    revenue: "$32K/mo",
    products: 124,
    lastUpdated: "6 hrs ago",
    trend: "up",
    revenueChange: "+8%",
    barWidth: "71%",
  },
  {
    name: "Urban Decor Co",
    url: "urban-decor-co.myshopify.com",
    revenue: "$18K/mo",
    products: 89,
    lastUpdated: "1 day ago",
    trend: "down",
    revenueChange: "-5%",
    barWidth: "40%",
  },
];

export default function TrackedStoresPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Tracked Stores
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Stores you&apos;re monitoring over time</p>
      </div>

      {/* Store cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {stores.map((store) => (
          <div key={store.url} className="glass p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[20px] font-semibold text-foreground">{store.name}</h3>
              <span
                className="text-[13px] font-medium px-3 py-1 rounded-lg inline-flex items-center gap-1"
                style={{
                  color: store.trend === "up" ? "#10b981" : "#ef4444",
                  backgroundColor: store.trend === "up" ? "#10b98112" : "#ef444412",
                }}
              >
                {store.trend === "up" ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {store.revenueChange}
              </span>
            </div>
            <p className="text-[14px] text-muted-foreground mb-4">{store.url}</p>

            <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-4">
              <div>
                <span className="text-[13px] text-muted-foreground">Est. Revenue</span>
                <div className="text-[22px] font-bold text-foreground">{store.revenue}</div>
              </div>
              <div>
                <span className="text-[13px] text-muted-foreground">Products</span>
                <div className="text-[22px] font-bold text-foreground">{store.products}</div>
              </div>
            </div>

            {/* Revenue bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-[13px] mb-1.5">
                <span className="text-muted-foreground">Revenue Relative</span>
                <span className="font-mono font-medium text-foreground">{store.revenue}</span>
              </div>
              <div className="w-full h-3 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: store.barWidth,
                    backgroundColor: store.trend === "up" ? TOOL_COLOR : `${TOOL_COLOR}80`,
                  }}
                />
              </div>
            </div>

            <div className="text-[13px] text-muted-foreground mb-4">Last updated: {store.lastUpdated}</div>

            <button className="w-full px-4 py-3 rounded-xl text-[14px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-2">
              <Eye size={18} /> View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
