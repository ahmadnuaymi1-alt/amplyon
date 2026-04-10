"use client";

import { Package, CheckCircle2, XCircle } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.uploader;

const products = [
  { title: "Modern Pendant Light — Brass Finish", vendor: "LuxeLighting Co", type: "Lighting", variants: 3, status: "ready", tags: ["pendant", "brass", "modern"], checked: true },
  { title: "Velvet Accent Chair — Emerald", vendor: "ComfortCraft", type: "Furniture", variants: 2, status: "ready", tags: ["velvet", "chair", "green"], checked: true },
  { title: "Ceramic Vase Set — White Marble", vendor: "ArtisanHome", type: "Decor", variants: 1, status: "failed", tags: ["ceramic", "vase", "marble"], checked: false },
  { title: "Ergonomic Office Chair — Mesh Black", vendor: "ErgoWorks", type: "Furniture", variants: 4, status: "ready", tags: ["ergonomic", "office", "mesh"], checked: false },
  { title: "Solar Garden Lantern — Pack of 4", vendor: "GardenGlow", type: "Outdoor", variants: 2, status: "ready", tags: ["solar", "garden", "outdoor"], checked: true },
  { title: "Wall Art Canvas — Abstract Gold", vendor: "ArtPrint Studio", type: "Decor", variants: 3, status: "ready", tags: ["canvas", "abstract", "gold"], checked: false },
];

const filters = [
  { label: "All", count: 12, active: true },
  { label: "Ready", count: 8, active: false },
  { label: "Failed", count: 2, active: false },
];

const statPills = [
  { label: "Total", value: "12", icon: Package },
  { label: "Ready", value: "8", icon: CheckCircle2 },
  { label: "Failed", value: "2", icon: XCircle },
];

export default function ReviewPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Review Queue
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Preview and approve products before upload</p>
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
      <div className="flex flex-wrap items-center gap-3">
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

      {/* Product cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((product, i) => (
          <div key={i} className="glass p-5">
            <div className="flex gap-4">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  defaultChecked={product.checked}
                  className="mt-1 h-5 w-5 rounded accent-blue-500"
                />
                <div className="w-20 h-20 rounded-xl bg-[rgba(255,255,255,0.06)] flex items-center justify-center shrink-0">
                  <span className="text-[11px] text-muted-foreground">IMG</span>
                </div>
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-foreground leading-tight">{product.title}</h3>
                  <span
                    className="text-[12px] font-medium px-2.5 py-0.5 rounded-lg shrink-0"
                    style={{
                      color: product.status === "ready" ? TOOL_COLOR : "#ef4444",
                      backgroundColor: product.status === "ready" ? `${TOOL_COLOR}12` : "#ef444412",
                    }}
                  >
                    {product.status}
                  </span>
                </div>
                <div className="text-[13px] text-muted-foreground">
                  {product.vendor} &middot; {product.type} &middot; {product.variants} variants
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[12px] px-2 py-0.5 rounded-md"
                      style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}12` }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
