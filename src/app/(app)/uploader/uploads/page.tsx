"use client";

import { ExternalLink, RotateCcw, Upload, CheckCircle2, XCircle, Clock } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.uploader;

const filters = [
  { label: "All", count: 15, active: true },
  { label: "Completed", count: 12, active: false },
  { label: "Failed", count: 2, active: false },
  { label: "Pending", count: 1, active: false },
];

const uploads = [
  { product: "Modern Pendant Light — Brass Finish", store: "my-fashion-store", status: "completed", attempts: 1, shopifyId: "8234567890", date: "2 min ago" },
  { product: "Velvet Accent Chair — Emerald", store: "my-fashion-store", status: "completed", attempts: 1, shopifyId: "8234567891", date: "5 min ago" },
  { product: "Solar Garden Lantern — Pack of 4", store: "home-decor-uk", status: "pending", attempts: 0, shopifyId: null, date: "8 min ago" },
  { product: "Ergonomic Office Chair — Mesh Black", store: "my-fashion-store", status: "completed", attempts: 1, shopifyId: "8234567892", date: "22 min ago" },
  { product: "Ceramic Vase Set — White Marble", store: "home-decor-uk", status: "failed", attempts: 3, shopifyId: null, date: "30 min ago" },
  { product: "Wall Art Canvas — Abstract Gold", store: "my-fashion-store", status: "completed", attempts: 2, shopifyId: "8234567893", date: "1 hr ago" },
  { product: "Bamboo Desk Organizer — Natural", store: "home-decor-uk", status: "failed", attempts: 2, shopifyId: null, date: "1 hr ago" },
  { product: "Premium Yoga Mat — 6mm Teal", store: "my-fashion-store", status: "completed", attempts: 1, shopifyId: "8234567894", date: "2 hrs ago" },
];

const statusColor: Record<string, string> = {
  completed: "#10b981",
  pending: "#f59e0b",
  failed: "#ef4444",
};

const statPills = [
  { label: "Total Uploads", value: "15", icon: Upload },
  { label: "Completed", value: "12", icon: CheckCircle2 },
  { label: "Failed", value: "2", icon: XCircle },
  { label: "Pending", value: "1", icon: Clock },
];

export default function UploadsPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Uploads
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Track upload progress to Shopify</p>
      </div>

      {/* Stat pills */}
      <div className="flex flex-wrap gap-4">
        {statPills.map((s) => (
          <div key={s.label} className="glass px-5 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${TOOL_COLOR}12` }}>
              <s.icon size={18} style={{ color: TOOL_COLOR }} />
            </div>
            <div>
              <div className="text-[20px] font-bold text-foreground">{s.value}</div>
              <div className="text-[13px] text-muted-foreground">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f.label}
            className="px-5 py-2.5 rounded-xl text-[14px] font-medium transition-all hover:scale-[1.02]"
            style={
              f.active
                ? { backgroundColor: TOOL_COLOR, color: "#fff" }
                : { backgroundColor: "rgba(255,255,255,0.05)", color: "var(--foreground)", border: "1px solid rgba(255,255,255,0.06)" }
            }
          >
            {f.label} ({f.count})
          </button>
        ))}
      </div>

      {/* Upload table */}
      <div className="glass-static overflow-hidden">
        <div className="px-6 py-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Product</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Store</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Status</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Attempts</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Shopify Link</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {uploads.map((u, i) => (
                <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                  <td className="py-3 text-[14px] font-medium text-foreground max-w-[280px] truncate">{u.product}</td>
                  <td className="py-3 text-[14px] text-muted-foreground">{u.store}</td>
                  <td className="py-3">
                    <span
                      className="text-[13px] font-medium px-3 py-1 rounded-lg"
                      style={{ color: statusColor[u.status], backgroundColor: `${statusColor[u.status]}12` }}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 text-[14px] font-mono text-foreground">{u.attempts}</td>
                  <td className="py-3">
                    {u.status === "completed" && u.shopifyId ? (
                      <span className="text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer" style={{ color: TOOL_COLOR }}>
                        View in Shopify <ExternalLink size={14} />
                      </span>
                    ) : u.status === "failed" ? (
                      <button className="text-[13px] font-medium inline-flex items-center gap-1 text-muted-foreground hover:text-foreground">
                        <RotateCcw size={14} /> Retry
                      </button>
                    ) : (
                      <span className="text-muted-foreground">&mdash;</span>
                    )}
                  </td>
                  <td className="py-3 text-[14px] text-muted-foreground">{u.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
