"use client";

import { XCircle, TrendingUp, Info, AlertTriangle, RefreshCw } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.pythago;

const recommendations = [
  {
    icon: XCircle,
    borderColor: "#ef4444",
    priority: "High",
    priorityColor: "#ef4444",
    title: "Remove underperformer from feed",
    description: "Ceramic Vase Set — $94 spent, ROAS 0.7x in 14 days. Consider removing from feed.",
    impact: "Save ~$94/week in wasted ad spend",
  },
  {
    icon: TrendingUp,
    borderColor: "#10b981",
    priority: "High",
    priorityColor: "#10b981",
    title: "Safe to scale budget",
    description: "2 consecutive green days detected. Safe to scale budget from $140 to $180.",
    impact: "+$40/day budget increase, est. +$136/day revenue",
  },
  {
    icon: Info,
    borderColor: "#3b82f6",
    priority: "Medium",
    priorityColor: "#3b82f6",
    title: "Test price increase",
    description: "Modern Pendant Light hitting 5+ units/day. Test a $3 price increase.",
    impact: "+$15/day profit if conversion holds",
  },
  {
    icon: AlertTriangle,
    borderColor: "#f59e0b",
    priority: "Low",
    priorityColor: "#f59e0b",
    title: "Monitor before deciding",
    description: "Wall Art Print — ROAS 1.1x. Monitor for 2 more days before deciding.",
    impact: "Current daily spend: $34",
  },
  {
    icon: RefreshCw,
    borderColor: "#10b981",
    priority: "Medium",
    priorityColor: "#10b981",
    title: "Re-upload suggested",
    description: "Velvet Accent Chair re-upload suggested. CPC dropped 15% since pausing.",
    impact: "Previous ROAS: 4.0x, expected to maintain",
  },
];

export default function RecommendationsPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Recommendations
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">AI-powered product and budget advice</p>
      </div>

      {/* Recommendation cards with colored left borders */}
      <div className="space-y-5">
        {recommendations.map((rec, i) => (
          <div
            key={i}
            className="glass p-6"
            style={{ borderLeft: `4px solid ${rec.borderColor}` }}
          >
            <div className="flex items-start gap-5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${rec.borderColor}12` }}
              >
                <rec.icon size={24} style={{ color: rec.borderColor }} />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-[18px] font-semibold text-foreground">{rec.title}</h3>
                  <span
                    className="text-[12px] font-medium px-2.5 py-0.5 rounded-lg"
                    style={{
                      color: rec.priorityColor,
                      backgroundColor: `${rec.priorityColor}12`,
                    }}
                  >
                    {rec.priority}
                  </span>
                </div>
                <p className="text-[15px] text-muted-foreground">{rec.description}</p>
                <div className="flex items-center gap-2 text-[14px]">
                  <span className="text-muted-foreground">Impact:</span>
                  <span className="font-medium text-foreground">{rec.impact}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
