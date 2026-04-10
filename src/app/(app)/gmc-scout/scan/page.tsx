"use client";

import { Search, CheckCircle2, XCircle, Shield, AlertTriangle } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.gmc;

const categories = [
  {
    name: "Trust Signals",
    checks: [
      { label: "Scam Advisor score 75+", passed: true },
      { label: "Professional domain email", passed: true },
      { label: "Physical return address", passed: true },
      { label: "PayPal Business enabled", passed: false },
    ],
  },
  {
    name: "Policy Pages",
    checks: [
      { label: "Return & refund policy", passed: true },
      { label: "Privacy policy", passed: true },
      { label: "Terms of service", passed: true },
      { label: "Shipping policy", passed: true },
    ],
  },
  {
    name: "Social Presence",
    checks: [
      { label: "Facebook page linked", passed: true },
      { label: "Instagram profile linked", passed: false },
      { label: "Trustpilot profile (3+ stars)", passed: false },
    ],
  },
  {
    name: "Content Compliance",
    checks: [
      { label: "No urgency messaging", passed: true },
      { label: "No exaggerated health claims", passed: true },
      { label: "Product descriptions present", passed: true },
    ],
  },
  {
    name: "Feed Health",
    checks: [
      { label: "100+ products in catalog", passed: true },
      { label: "GTIN/barcode coverage", passed: false },
      { label: "Image quality standards met", passed: true },
      { label: "Price consistency (site vs feed)", passed: true },
    ],
  },
];

const totalPassed = categories.flatMap((c) => c.checks).filter((c) => c.passed).length;
const totalChecks = categories.flatMap((c) => c.checks).length;
const scorePercent = Math.round((totalPassed / totalChecks) * 100);

export default function ScanPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Scan Store
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Check compliance before applying to GMC</p>
      </div>

      {/* URL input */}
      <div className="glass-static p-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Enter store URL (e.g., my-store.myshopify.com)"
              className="fv-input w-full h-14 text-[16px] text-foreground pl-12 pr-4 outline-none"
            />
          </div>
          <button
            className="px-8 py-3 rounded-xl text-white text-[14px] font-medium transition-all hover:scale-[1.02]"
            style={{ backgroundColor: TOOL_COLOR }}
          >
            Run Scan
          </button>
        </div>
      </div>

      {/* Trust score badge */}
      <div className="glass-static p-6">
        <div className="flex items-center gap-6">
          <div
            className="w-24 h-24 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <span className="text-[28px] font-bold" style={{ color: TOOL_COLOR }}>{totalPassed}/{totalChecks}</span>
          </div>
          <div className="flex-1">
            <div className="text-[18px] font-semibold text-foreground mb-1">Overall Trust Score</div>
            <div className="text-[14px] text-muted-foreground mb-3">my-fashion-store.myshopify.com</div>
            <div className="w-full h-4 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${scorePercent}%`, backgroundColor: TOOL_COLOR }}
              />
            </div>
            <div className="text-[13px] text-muted-foreground mt-1">{scorePercent}% compliance</div>
          </div>
        </div>
      </div>

      {/* Category cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {categories.map((category) => {
          const catPassed = category.checks.filter((c) => c.passed).length;
          const catTotal = category.checks.length;
          const catPercent = Math.round((catPassed / catTotal) * 100);

          return (
            <div key={category.name} className="glass p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${TOOL_COLOR}15` }}
                  >
                    <Shield size={18} style={{ color: TOOL_COLOR }} />
                  </div>
                  <span className="text-[16px] font-semibold text-foreground">{category.name}</span>
                </div>
                <span className="text-[13px] font-mono text-muted-foreground">{catPassed}/{catTotal}</span>
              </div>

              <div className="w-full h-2 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden mb-4">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${catPercent}%`,
                    backgroundColor: catPercent === 100 ? TOOL_COLOR : "#f59e0b",
                  }}
                />
              </div>

              <div className="space-y-3">
                {category.checks.map((check, j) => (
                  <div key={j} className="flex items-center gap-3 text-[14px]">
                    {check.passed ? (
                      <CheckCircle2 size={18} style={{ color: TOOL_COLOR }} className="shrink-0" />
                    ) : (
                      <XCircle size={18} className="text-red-500 shrink-0" />
                    )}
                    <span className={check.passed ? "text-foreground" : "text-muted-foreground"}>
                      {check.label}
                    </span>
                    <span
                      className="ml-auto text-[12px] font-medium px-2.5 py-0.5 rounded-lg shrink-0"
                      style={{
                        color: check.passed ? TOOL_COLOR : "#ef4444",
                        backgroundColor: check.passed ? `${TOOL_COLOR}12` : "#ef444412",
                      }}
                    >
                      {check.passed ? "Pass" : "Fail"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: "#f59e0b15" }}>
            <AlertTriangle size={20} style={{ color: "#f59e0b" }} />
          </div>
          <h2 className="text-[20px] font-semibold text-foreground">Recommendations</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="glass p-6" style={{ borderLeft: "4px solid #f59e0b" }}>
            <h3 className="text-[16px] font-semibold text-foreground mb-2">Add PayPal Business as payment method</h3>
            <p className="text-[14px] text-muted-foreground leading-relaxed">PayPal Business is a strong trust signal for US-targeting stores. Google weighs payment method trust in their automated review process.</p>
          </div>
          <div className="glass p-6" style={{ borderLeft: "4px solid #f59e0b" }}>
            <h3 className="text-[16px] font-semibold text-foreground mb-2">Set up Trustpilot and Instagram profiles</h3>
            <p className="text-[14px] text-muted-foreground leading-relaxed">Aged social media profiles with real engagement are part of the trust framework. Link both from your store footer and About page.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
