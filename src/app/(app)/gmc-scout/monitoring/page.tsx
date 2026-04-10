"use client";

import { Eye, AlertTriangle } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.gmc;

const monitoredStores = [
  {
    url: "my-fashion-store.myshopify.com",
    scoreLabel: "6/8",
    score: "15/18",
    scorePercent: 83,
    lastChecked: "10 min ago",
    alerts: 0,
    status: "healthy",
  },
  {
    url: "home-decor-uk.myshopify.com",
    scoreLabel: "7/8",
    score: "12/18",
    scorePercent: 67,
    lastChecked: "25 min ago",
    alerts: 2,
    status: "warning",
  },
];

export default function MonitoringPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Monitoring
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Continuously monitored stores</p>
      </div>

      {/* Store cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {monitoredStores.map((store) => (
          <div key={store.url} className="glass p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{ backgroundColor: store.status === "healthy" ? TOOL_COLOR : "#f59e0b" }}
                />
                <h3 className="text-[18px] font-semibold text-foreground">{store.url}</h3>
              </div>
              {store.alerts > 0 ? (
                <span className="fv-badge fv-badge-critical text-[13px] font-medium px-3 py-1 rounded-lg inline-flex items-center gap-1.5">
                  <AlertTriangle size={14} />
                  {store.alerts} alerts
                </span>
              ) : (
                <span className="fv-badge fv-badge-healthy text-[13px] font-medium px-3 py-1 rounded-lg">
                  Healthy
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-6 mb-5">
              <div>
                <div className="text-[13px] text-muted-foreground">Current Score</div>
                <div className="text-[32px] font-bold" style={{ color: TOOL_COLOR }}>{store.scoreLabel}</div>
              </div>
              <div>
                <div className="text-[13px] text-muted-foreground">Detail Score</div>
                <div className="text-[22px] font-semibold text-foreground">{store.score}</div>
              </div>
              <div>
                <div className="text-[13px] text-muted-foreground">Last Checked</div>
                <div className="text-[16px] text-foreground">{store.lastChecked}</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-[13px] mb-2">
                <span className="text-muted-foreground">Compliance</span>
                <span className="font-mono font-medium text-foreground">{store.scorePercent}%</span>
              </div>
              <div className="w-full h-4 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${store.scorePercent}%`,
                    backgroundColor: store.scorePercent >= 75 ? TOOL_COLOR : "#f59e0b",
                  }}
                />
              </div>
            </div>

            <button className="w-full px-4 py-3 rounded-xl text-[14px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-2">
              <Eye size={18} />
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
