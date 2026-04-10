"use client";

import { Download, FileText } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.pythago;

const revenueLines = [
  { item: "Product Sales", amount: "$12,847.00" },
  { item: "Shipping Revenue", amount: "$1,247.00" },
];

const costLines = [
  { item: "Cost of Goods Sold (COGS)", amount: "$4,205.00" },
  { item: "Google Ads Spend", amount: "$3,413.00" },
  { item: "Facebook Ads Spend", amount: "$800.00" },
  { item: "Shopify Subscription", amount: "$79.00" },
  { item: "Payment Processing (2.9% + $0.30)", amount: "$408.56" },
  { item: "Shipping Costs", amount: "$1,680.00" },
  { item: "Returns & Refunds", amount: "$617.44" },
];

const totalRevenue = 14094.0;
const totalCosts = 11203.0;
const netProfit = totalRevenue - totalCosts;
const profitMargin = ((netProfit / totalRevenue) * 100).toFixed(1);

export default function PnlPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          P&L Reports
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Exportable profit and loss statements</p>
      </div>

      {/* Date range & export */}
      <div className="glass-static p-6">
        <div className="flex flex-wrap items-end gap-6">
          <div className="space-y-2">
            <label className="text-[15px] font-semibold text-foreground">Start Date</label>
            <input type="date" defaultValue="2026-04-01" className="fv-input w-48 h-12 text-[15px] text-foreground px-4 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-[15px] font-semibold text-foreground">End Date</label>
            <input type="date" defaultValue="2026-04-08" className="fv-input w-48 h-12 text-[15px] text-foreground px-4 outline-none" />
          </div>
          <div className="flex gap-3 ml-auto">
            <button className="px-5 py-3 rounded-xl text-[14px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all inline-flex items-center gap-2">
              <Download size={18} /> Export to Excel
            </button>
            <button className="px-5 py-3 rounded-xl text-[14px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all inline-flex items-center gap-2">
              <FileText size={18} /> Export to PDF
            </button>
          </div>
        </div>
      </div>

      {/* Profit visualization bar */}
      <div className="glass-static p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[15px] text-muted-foreground">Revenue vs Costs Breakdown</span>
          <span className="text-[15px] font-semibold text-foreground">{profitMargin}% margin</span>
        </div>
        <div className="w-full h-8 rounded-xl bg-[rgba(255,255,255,0.06)] overflow-hidden flex">
          <div
            className="h-full flex items-center justify-center"
            style={{ width: `${(netProfit / totalRevenue) * 100}%`, background: "linear-gradient(to right, #10b981, #34d399)" }}
          >
            <span className="text-[12px] font-semibold text-white">Profit</span>
          </div>
          <div
            className="h-full flex items-center justify-center"
            style={{ width: `${(totalCosts / totalRevenue) * 100}%`, background: "linear-gradient(to right, #ef4444, #f87171)" }}
          >
            <span className="text-[12px] font-semibold text-white">Costs</span>
          </div>
        </div>
      </div>

      {/* P&L Statement */}
      <div className="glass-static overflow-hidden">
        <div className="p-6 pb-3">
          <h2 className="text-[20px] font-semibold text-foreground">Profit & Loss Statement</h2>
          <p className="text-[14px] text-muted-foreground mt-1">Apr 1 - Apr 8, 2026</p>
        </div>
        <div className="px-6 pb-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Line Item</th>
                <th className="text-right text-[14px] font-semibold text-muted-foreground pb-3">Amount</th>
              </tr>
            </thead>
            <tbody>
              {/* Revenue section */}
              <tr>
                <td className="pt-5 pb-2 text-[16px] font-bold" style={{ color: "#10b981" }} colSpan={2}>Revenue</td>
              </tr>
              {revenueLines.map((line, i) => (
                <tr key={`rev-${i}`} className="border-b border-[rgba(255,255,255,0.04)]">
                  <td className="py-2.5 pl-6 text-[14px] text-muted-foreground">{line.item}</td>
                  <td className="py-2.5 text-right text-[14px] text-foreground">{line.amount}</td>
                </tr>
              ))}
              <tr style={{ backgroundColor: "#10b98108" }}>
                <td className="py-3 text-[14px] font-semibold text-foreground">Total Revenue</td>
                <td className="py-3 text-right text-[14px] font-semibold text-foreground">${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
              </tr>

              {/* Costs section */}
              <tr>
                <td className="pt-6 pb-2 text-[16px] font-bold" style={{ color: "#ef4444" }} colSpan={2}>Costs</td>
              </tr>
              {costLines.map((line, i) => (
                <tr key={`cost-${i}`} className="border-b border-[rgba(255,255,255,0.04)]">
                  <td className="py-2.5 pl-6 text-[14px] text-muted-foreground">{line.item}</td>
                  <td className="py-2.5 text-right text-[14px] text-foreground">{line.amount}</td>
                </tr>
              ))}
              <tr style={{ backgroundColor: "#ef444408" }}>
                <td className="py-3 text-[14px] font-semibold text-foreground">Total Costs</td>
                <td className="py-3 text-right text-[14px] font-semibold text-foreground">${totalCosts.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
              </tr>

              {/* Net profit */}
              <tr className="border-t-2 border-[rgba(255,255,255,0.06)]">
                <td className="pt-5 text-[22px] font-bold text-foreground">Net Profit</td>
                <td className="pt-5 text-right text-[22px] font-bold" style={{ color: "#10b981" }}>
                  ${netProfit.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
