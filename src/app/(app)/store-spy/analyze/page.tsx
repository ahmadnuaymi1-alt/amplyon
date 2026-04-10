"use client";

import { Search, Globe, Palette, DollarSign, Package, ShoppingCart, Layers, Megaphone, Tag } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.storespy;

const apps = [
  "Klaviyo", "Judge.me", "Vitals", "ReConvert", "Loox", "Hyperspeed", "Simprosys", "PageFly",
];

const bestsellers = [
  { title: "Luxury Velvet Accent Chair", price: "$349.99", rank: 1 },
  { title: "Modern Pendant Light — Gold", price: "$129.99", rank: 2 },
  { title: "Premium Linen Throw Pillow Set", price: "$64.99", rank: 3 },
  { title: "Ceramic Table Lamp — Marble Base", price: "$89.99", rank: 4 },
  { title: "Woven Rattan Storage Basket", price: "$42.99", rank: 5 },
];

const storeInfo = [
  { label: "Store Name", value: "Luxe Living UK", icon: Globe },
  { label: "Theme", value: "Dawn 15.0", icon: Palette },
  { label: "Est. Revenue", value: "$45K/mo", icon: DollarSign },
  { label: "Products", value: "187", icon: Package },
];

export default function AnalyzePage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Analyze Store
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Inspect any Shopify store</p>
      </div>

      {/* URL input */}
      <div className="glass-static p-6">
        <div className="flex gap-4">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Enter Shopify store URL..."
              className="fv-input w-full h-14 text-[16px] text-foreground pl-12 pr-4 outline-none"
            />
          </div>
          <button
            className="px-8 py-3 rounded-xl text-white text-[14px] font-medium transition-all hover:scale-[1.02]"
            style={{ backgroundColor: TOOL_COLOR }}
          >
            Analyze
          </button>
        </div>
      </div>

      {/* Store info cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {storeInfo.map((s) => (
          <div key={s.label} className="glass p-5">
            <div className="flex items-center gap-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${TOOL_COLOR}15` }}
              >
                <s.icon size={20} style={{ color: TOOL_COLOR }} />
              </div>
              <div>
                <div className="text-[13px] text-muted-foreground">{s.label}</div>
                <div className="text-[20px] font-bold text-foreground">{s.value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Apps Detected grid */}
      <div className="glass-static p-6">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <Layers size={20} style={{ color: TOOL_COLOR }} />
          </div>
          <h2 className="text-[20px] font-semibold text-foreground">Apps Detected ({apps.length})</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3">
          {apps.map((app) => (
            <span
              key={app}
              className="text-[14px] font-medium text-center py-3 px-4 rounded-xl"
              style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}12` }}
            >
              {app}
            </span>
          ))}
        </div>
      </div>

      {/* Bestsellers table */}
      <div className="glass-static overflow-hidden">
        <div className="p-6 pb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${TOOL_COLOR}15` }}
            >
              <ShoppingCart size={20} style={{ color: TOOL_COLOR }} />
            </div>
            <h2 className="text-[20px] font-semibold text-foreground">Bestsellers</h2>
          </div>
        </div>
        <div className="px-6 pb-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3 w-16">Rank</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Product</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Price</th>
              </tr>
            </thead>
            <tbody>
              {bestsellers.map((p) => (
                <tr key={p.rank} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                  <td className="py-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[14px]"
                      style={{
                        color: p.rank <= 3 ? TOOL_COLOR : "var(--muted-foreground)",
                        backgroundColor: p.rank <= 3 ? `${TOOL_COLOR}12` : "rgba(255,255,255,0.05)",
                      }}
                    >
                      #{p.rank}
                    </div>
                  </td>
                  <td className="py-3 text-[14px] font-semibold text-foreground">{p.title}</td>
                  <td className="py-3 text-[14px] font-mono text-foreground">{p.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ad badges */}
      <div className="glass-static p-6">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <Megaphone size={20} style={{ color: TOOL_COLOR }} />
          </div>
          <h2 className="text-[20px] font-semibold text-foreground">Ad Detection</h2>
        </div>
        <div className="flex gap-4 flex-wrap">
          <span
            className="text-[14px] font-medium py-3 px-5 rounded-xl inline-flex items-center gap-2"
            style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}12` }}
          >
            <Megaphone size={16} />
            Facebook Pixel Detected
          </span>
          <span
            className="text-[14px] font-medium py-3 px-5 rounded-xl inline-flex items-center gap-2"
            style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}12` }}
          >
            <Tag size={16} />
            Google Ads Tag Detected
          </span>
        </div>
      </div>
    </div>
  );
}
