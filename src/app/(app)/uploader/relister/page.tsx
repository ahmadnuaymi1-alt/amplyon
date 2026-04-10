"use client";

import { Search, ArrowRight } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.uploader;

const products = [
  { title: "Modern Pendant Light — Brass Finish", handle: "modern-pendant-light-brass", variants: 3, status: "active", checked: true },
  { title: "Velvet Accent Chair — Emerald", handle: "velvet-accent-chair-emerald", variants: 2, status: "active", checked: true },
  { title: "Solar Garden Lantern — Pack of 4", handle: "solar-garden-lantern-4pk", variants: 2, status: "active", checked: true },
  { title: "Ceramic Vase Set — White Marble", handle: "ceramic-vase-set-marble", variants: 1, status: "draft", checked: false },
  { title: "Wall Art Canvas — Abstract Gold", handle: "wall-art-canvas-abstract", variants: 3, status: "active", checked: false },
  { title: "Bamboo Desk Organizer — Natural", handle: "bamboo-desk-organizer", variants: 1, status: "active", checked: false },
];

export default function RelisterPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Relister
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Copy products between stores</p>
      </div>

      {/* Store selectors side by side */}
      <div className="glass-static p-6">
        <div className="flex items-center gap-6">
          <div className="flex-1 space-y-2">
            <label className="text-[15px] font-semibold text-foreground">Source Store</label>
            <select className="fv-input w-full h-12 text-[15px] text-foreground px-4 outline-none appearance-none cursor-pointer">
              <option>my-fashion-store.myshopify.com</option>
              <option>home-decor-uk.myshopify.com</option>
            </select>
          </div>
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center mt-6 shrink-0"
            style={{ backgroundColor: `${TOOL_COLOR}12` }}
          >
            <ArrowRight size={22} style={{ color: TOOL_COLOR }} />
          </div>
          <div className="flex-1 space-y-2">
            <label className="text-[15px] font-semibold text-foreground">Target Store</label>
            <select className="fv-input w-full h-12 text-[15px] text-foreground px-4 outline-none appearance-none cursor-pointer">
              <option>home-decor-uk.myshopify.com</option>
              <option>my-fashion-store.myshopify.com</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Browser */}
      <div className="glass-static p-6">
        <h2 className="text-[20px] font-semibold text-foreground mb-4">Product Browser</h2>

        <div className="flex items-center gap-4 mb-5">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Search products..."
              className="fv-input w-full h-12 text-[15px] text-foreground pl-10 pr-4 outline-none"
            />
          </div>
          <label className="flex items-center gap-3 text-[14px] text-foreground cursor-pointer">
            <input type="checkbox" className="h-5 w-5 rounded accent-blue-500" />
            Select All
          </label>
        </div>

        <div className="divide-y divide-[rgba(255,255,255,0.06)]">
          {products.map((product, i) => (
            <div key={i} className="flex items-center gap-5 py-4 px-2 fv-row-hover">
              <input
                type="checkbox"
                defaultChecked={product.checked}
                className="h-5 w-5 rounded accent-blue-500"
              />
              <div className="w-14 h-14 rounded-xl bg-[rgba(255,255,255,0.06)] flex items-center justify-center shrink-0">
                <span className="text-[10px] text-muted-foreground">IMG</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[15px] font-semibold text-foreground truncate">{product.title}</div>
                <div className="text-[13px] text-muted-foreground">{product.handle}</div>
              </div>
              <span className="text-[13px] text-muted-foreground">{product.variants} variants</span>
              <span
                className="text-[13px] font-medium px-3 py-1 rounded-lg"
                style={{
                  color: product.status === "active" ? TOOL_COLOR : "#6b7280",
                  backgroundColor: product.status === "active" ? `${TOOL_COLOR}12` : "#6b728012",
                }}
              >
                {product.status}
              </span>
            </div>
          ))}
        </div>

        {/* Action bar */}
        <div className="flex items-center justify-between pt-5 mt-4 border-t border-[rgba(255,255,255,0.06)]">
          <span className="text-[14px] text-muted-foreground">3 selected</span>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 rounded-xl text-[14px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all">
              Send to Review
            </button>
            <button
              className="px-5 py-2.5 rounded-xl text-[14px] font-medium text-white hover:scale-[1.02] transition-all"
              style={{ backgroundColor: TOOL_COLOR }}
            >
              Update on Shopify
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
