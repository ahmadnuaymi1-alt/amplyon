"use client";

import { DollarSign, TrendingUp, Target, BarChart3 } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.pythago;

const metrics = [
  { label: "Revenue", value: "$12,847", change: "+18%", icon: DollarSign, positive: true },
  { label: "Ad Spend", value: "$4,213", change: "-5%", icon: Target, positive: false },
  { label: "Net Profit", value: "$3,891", change: "+24%", icon: TrendingUp, positive: true },
  { label: "Blended ROAS", value: "3.4x", change: "+0.3x", icon: BarChart3, positive: true },
];

const weekData = [
  { day: "Mon", revenue: 1640, cost: 580 },
  { day: "Tue", revenue: 1920, cost: 610 },
  { day: "Wed", revenue: 1480, cost: 590 },
  { day: "Thu", revenue: 2100, cost: 640 },
  { day: "Fri", revenue: 2340, cost: 670 },
  { day: "Sat", revenue: 1890, cost: 560 },
  { day: "Sun", revenue: 1477, cost: 563 },
];

const maxRevenue = Math.max(...weekData.map((d) => d.revenue));

const products = [
  { name: "Modern Pendant Light", revenue: "$3,240", adSpend: "$840", cogs: "$972", profit: "$1,428", roas: "3.9x", roasNum: 3.9, status: "profitable" },
  { name: "Velvet Accent Chair", revenue: "$2,890", adSpend: "$720", cogs: "$1,023", profit: "$1,147", roas: "4.0x", roasNum: 4.0, status: "profitable" },
  { name: "Wall Art Canvas Set", revenue: "$2,180", adSpend: "$680", cogs: "$654", profit: "$846", roas: "3.2x", roasNum: 3.2, status: "profitable" },
  { name: "Ergonomic Office Chair", revenue: "$1,950", adSpend: "$590", cogs: "$780", profit: "$580", roas: "3.3x", roasNum: 3.3, status: "profitable" },
  { name: "Solar Garden Lanterns", revenue: "$1,640", adSpend: "$490", cogs: "$492", profit: "$658", roas: "3.3x", roasNum: 3.3, status: "profitable" },
  { name: "Ceramic Vase Set", revenue: "$947", adSpend: "$893", cogs: "$284", profit: "-$230", roas: "1.1x", roasNum: 1.1, status: "unprofitable" },
];

const maxRoas = Math.max(...products.map((p) => p.roasNum));

export default function PythagoDashboardPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Profit Dashboard
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Real-time product-level profitability</p>
      </div>

      {/* Big metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {metrics.map((m) => (
          <div key={m.label} className="glass p-6">
            <div className="flex items-center justify-between mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${TOOL_COLOR}15` }}
              >
                <m.icon size={24} style={{ color: TOOL_COLOR }} />
              </div>
              <span
                className="text-[13px] font-medium px-3 py-1 rounded-lg"
                style={{
                  color: m.positive ? "#10b981" : "#ef4444",
                  backgroundColor: m.positive ? "#10b98112" : "#ef444412",
                }}
              >
                {m.change}
              </span>
            </div>
            <div className="text-[32px] font-bold text-foreground tracking-tight">{m.value}</div>
            <div className="text-[14px] text-muted-foreground mt-1">{m.label}</div>
          </div>
        ))}
      </div>

      {/* CSS bar chart */}
      <div className="glass-static p-6">
        <h2 className="text-[20px] font-semibold text-foreground mb-6">7-Day Revenue vs Cost</h2>
        <div className="flex items-end gap-4 h-56">
          {weekData.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex gap-1 items-end justify-center" style={{ height: "200px" }}>
                <div
                  className="flex-1 max-w-8 rounded-t-lg"
                  style={{
                    height: `${(d.revenue / maxRevenue) * 100}%`,
                    background: "linear-gradient(to top, #10b981, #34d399)",
                  }}
                />
                <div
                  className="flex-1 max-w-8 rounded-t-lg"
                  style={{
                    height: `${(d.cost / maxRevenue) * 100}%`,
                    background: "linear-gradient(to top, #ef4444, #f87171)",
                  }}
                />
              </div>
              <div className="text-center">
                <span className="text-[13px] font-medium text-muted-foreground">{d.day}</span>
                <div className="text-[12px] text-muted-foreground">${(d.revenue / 1000).toFixed(1)}k</div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-6 mt-4 justify-center">
          <div className="flex items-center gap-2 text-[13px]">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#10b981" }} />
            <span className="text-muted-foreground">Revenue</span>
          </div>
          <div className="flex items-center gap-2 text-[13px]">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: "#ef4444" }} />
            <span className="text-muted-foreground">Cost</span>
          </div>
        </div>
      </div>

      {/* Product P&L table */}
      <div className="glass-static overflow-hidden">
        <div className="p-6 pb-4">
          <h2 className="text-[20px] font-semibold text-foreground">Product P&L</h2>
        </div>
        <div className="px-6 pb-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Product</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Revenue</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Ad Spend</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">COGS</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Profit</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3 w-48">ROAS</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                  <td className="py-3 text-[14px] font-semibold text-foreground">{p.name}</td>
                  <td className="py-3 text-[14px] text-foreground">{p.revenue}</td>
                  <td className="py-3 text-[14px] text-foreground">{p.adSpend}</td>
                  <td className="py-3 text-[14px] text-foreground">{p.cogs}</td>
                  <td className="py-3 text-[14px] font-semibold" style={{ color: p.profit.startsWith("-") ? "#ef4444" : "#10b981" }}>
                    {p.profit}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(p.roasNum / maxRoas) * 100}%`,
                            backgroundColor: p.roasNum >= 2.5 ? TOOL_COLOR : "#ef4444",
                          }}
                        />
                      </div>
                      <span className="font-mono text-[13px] font-semibold text-foreground w-10">{p.roas}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className="text-[13px] font-medium px-3 py-1 rounded-lg"
                      style={{
                        color: p.status === "profitable" ? "#10b981" : "#ef4444",
                        backgroundColor: p.status === "profitable" ? "#10b98112" : "#ef444412",
                      }}
                    >
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
