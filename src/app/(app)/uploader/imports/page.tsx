"use client";

import { CheckCircle2, XCircle, Play, Clock, PackageCheck, AlertCircle } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.uploader;

const validatedUrls = [
  { url: "https://competitor-lighting.com/products/modern-pendant-light", valid: true },
  { url: "https://home-decor-store.co.uk/collections/wall-art", valid: true },
  { url: "https://invalid-url.xyz/404-page", valid: false },
];

const jobs = [
  { url: "https://competitor-lighting.com/products/modern-pendant-light", status: "ready", products: 4, created: "2 min ago" },
  { url: "https://home-decor-store.co.uk/collections/wall-art", status: "applying_rules", products: 6, created: "5 min ago" },
  { url: "https://luxe-living-uk.myshopify.com/collections/chairs", status: "scraping", products: 0, created: "8 min ago" },
  { url: "https://premium-furniture.com/products/velvet-sofa", status: "ready", products: 1, created: "22 min ago" },
  { url: "https://garden-supplies.co.uk/collections/solar-lights", status: "queued", products: 0, created: "25 min ago" },
  { url: "https://fashion-outlet.com/products/summer-dress", status: "failed", products: 0, created: "1 hr ago" },
];

const statusColor: Record<string, string> = {
  ready: "#3b82f6",
  scraping: "#f59e0b",
  applying_rules: "#8b5cf6",
  queued: "#6b7280",
  failed: "#ef4444",
};

const statPills = [
  { label: "Active Jobs", value: "8", icon: Clock },
  { label: "Ready", value: "5", icon: PackageCheck },
  { label: "Scraping", value: "2", icon: AlertCircle },
];

export default function ImportsPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Imports
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Scrape products from any URL</p>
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

      {/* URL Input */}
      <div className="glass-static p-6">
        <textarea
          placeholder="Enter product URLs, one per line..."
          className="fv-input w-full min-h-32 text-[15px] text-foreground p-4 resize-y outline-none"
        />

        <div className="space-y-2 mt-4">
          {validatedUrls.map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-[14px]">
              {item.valid ? (
                <CheckCircle2 size={18} style={{ color: "#10b981" }} />
              ) : (
                <XCircle size={18} style={{ color: "#ef4444" }} />
              )}
              <span className="text-muted-foreground truncate">{item.url}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scrape Options */}
      <div className="glass-static p-6">
        <h2 className="text-[20px] font-semibold text-foreground mb-4">Scrape Options</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["Apply Title Rules", "Apply Description Rules", "Apply Metafield Rules", "Generate AI Images"].map(
            (label) => (
              <label key={label} className="flex items-center justify-between p-4 rounded-xl bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.06)] cursor-pointer">
                <span className="text-[15px] font-medium text-foreground">{label}</span>
                <input
                  type="checkbox"
                  defaultChecked={label !== "Generate AI Images"}
                  className="w-5 h-5 rounded accent-blue-500"
                />
              </label>
            )
          )}
        </div>
        <div className="flex items-center gap-4 mt-5">
          <button
            className="ml-auto px-6 py-3 rounded-xl text-white text-[14px] font-medium transition-all hover:scale-[1.02] flex items-center gap-2"
            style={{ backgroundColor: TOOL_COLOR }}
          >
            <Play size={18} />
            Run Scrape
          </button>
        </div>
      </div>

      {/* Scrape Jobs Table */}
      <div className="glass-static overflow-hidden">
        <div className="p-6 pb-4">
          <h2 className="text-[20px] font-semibold text-foreground">Scrape Jobs</h2>
        </div>
        <div className="px-6 pb-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Source URL</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Status</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Products</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job, i) => (
                <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                  <td className="py-3 text-[14px] text-muted-foreground max-w-[400px] truncate">{job.url}</td>
                  <td className="py-3">
                    <span
                      className="text-[13px] font-medium px-3 py-1 rounded-lg"
                      style={{
                        color: statusColor[job.status],
                        backgroundColor: `${statusColor[job.status]}12`,
                      }}
                    >
                      {job.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="py-3 text-[14px] font-medium text-foreground">{job.products}</td>
                  <td className="py-3 text-[14px] text-muted-foreground">{job.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
