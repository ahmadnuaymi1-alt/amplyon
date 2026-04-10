"use client";

import { Eye } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.gmc;

const scans = [
  { url: "my-fashion-store.myshopify.com", date: "Apr 8, 2026", score: "15/18", status: "passed", percent: 83 },
  { url: "home-decor-uk.myshopify.com", date: "Apr 7, 2026", score: "12/18", status: "issues found", percent: 67 },
  { url: "my-fashion-store.myshopify.com", date: "Apr 3, 2026", score: "14/18", status: "passed", percent: 78 },
  { url: "premium-gadgets.myshopify.com", date: "Mar 28, 2026", score: "9/18", status: "issues found", percent: 50 },
  { url: "home-decor-uk.myshopify.com", date: "Mar 25, 2026", score: "11/18", status: "issues found", percent: 61 },
  { url: "my-fashion-store.myshopify.com", date: "Mar 20, 2026", score: "13/18", status: "passed", percent: 72 },
];

export default function ScanHistoryPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Scan History
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Previous compliance scans</p>
      </div>

      {/* Table */}
      <div className="glass-static overflow-hidden">
        <div className="px-6 py-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Store URL</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Date</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Score</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3 w-48">Progress</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Status</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scans.map((scan, i) => (
                <tr key={i} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                  <td className="py-3 text-[14px] font-medium text-foreground">{scan.url}</td>
                  <td className="py-3 text-[14px] text-muted-foreground">{scan.date}</td>
                  <td className="py-3 text-[14px] font-mono font-semibold text-foreground">{scan.score}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${scan.percent}%`,
                            backgroundColor: scan.percent >= 75 ? TOOL_COLOR : scan.percent >= 60 ? "#f59e0b" : "#ef4444",
                          }}
                        />
                      </div>
                      <span className="text-[13px] font-mono text-muted-foreground w-10">{scan.percent}%</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className="text-[13px] font-medium px-3 py-1 rounded-lg"
                      style={{
                        color: scan.status === "passed" ? TOOL_COLOR : "#ef4444",
                        backgroundColor: scan.status === "passed" ? `${TOOL_COLOR}12` : "#ef444412",
                      }}
                    >
                      {scan.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <button className="px-4 py-2 rounded-xl text-[13px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all inline-flex items-center gap-1.5">
                      <Eye size={14} /> View
                    </button>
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
