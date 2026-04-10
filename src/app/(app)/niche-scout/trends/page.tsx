"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.niche;

const trends = [
  { category: "Outdoor Lighting", direction: "up" as const, seasonality: "Spring", demandChange: "+34%", sparkData: [20, 35, 45, 60, 80, 95, 100] },
  { category: "Patio Furniture", direction: "up" as const, seasonality: "Summer", demandChange: "+28%", sparkData: [15, 25, 40, 55, 70, 85, 90] },
  { category: "Home Office", direction: "stable" as const, seasonality: "Year-round", demandChange: "+2%", sparkData: [60, 58, 62, 65, 60, 63, 61] },
  { category: "Fitness Equipment", direction: "down" as const, seasonality: "Spring", demandChange: "-12%", sparkData: [90, 85, 72, 68, 55, 48, 42] },
  { category: "Kitchen Gadgets", direction: "up" as const, seasonality: "Year-round", demandChange: "+18%", sparkData: [40, 45, 50, 58, 65, 72, 78] },
  { category: "Winter Accessories", direction: "down" as const, seasonality: "Winter", demandChange: "-45%", sparkData: [95, 80, 60, 40, 25, 15, 10] },
];

const directionColor = (d: string) => d === "up" ? "#10b981" : d === "down" ? "#ef4444" : "#6b7280";

export default function TrendsPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Trend Scout
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Seasonal product radar</p>
      </div>

      {/* Trend cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {trends.map((trend) => (
          <div key={trend.category} className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-semibold text-foreground">{trend.category}</h3>
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${directionColor(trend.direction)}12` }}
              >
                {trend.direction === "up" && <TrendingUp size={20} style={{ color: "#10b981" }} />}
                {trend.direction === "down" && <TrendingDown size={20} style={{ color: "#ef4444" }} />}
                {trend.direction === "stable" && <Minus size={20} style={{ color: "#6b7280" }} />}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <span
                className="text-[13px] font-medium px-3 py-1 rounded-lg"
                style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}12` }}
              >
                {trend.seasonality}
              </span>
              <span
                className="text-[20px] font-bold"
                style={{ color: directionColor(trend.direction) }}
              >
                {trend.demandChange}
              </span>
            </div>

            {/* Sparkline bars */}
            <div className="flex items-end gap-1 h-20 mb-4">
              {trend.sparkData.map((value, j) => (
                <div
                  key={j}
                  className="flex-1 rounded-md"
                  style={{
                    height: `${value}%`,
                    backgroundColor: trend.direction === "up"
                      ? `${TOOL_COLOR}B0`
                      : trend.direction === "down"
                        ? "#ef444490"
                        : "#6b728050",
                  }}
                />
              ))}
            </div>

            {/* Demand level */}
            <div>
              <div className="flex items-center justify-between text-[13px] mb-1.5">
                <span className="text-muted-foreground">Demand Level</span>
                <span className="font-mono font-medium text-foreground">{trend.sparkData[trend.sparkData.length - 1]}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${trend.sparkData[trend.sparkData.length - 1]}%`,
                    backgroundColor: directionColor(trend.direction),
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
