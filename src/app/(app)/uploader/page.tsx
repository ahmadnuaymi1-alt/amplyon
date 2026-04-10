"use client";

import Link from "next/link";
import { Download, ClipboardList, UploadCloud, RefreshCw, Wand2, Store, ArrowRight } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";

const TOOL_COLOR = TOOL_COLORS.uploader;

const stats = [
  { value: "---", label: "Products Imported" },
  { value: "---", label: "Success Rate" },
  { value: "---", label: "Stores Connected" },
];

const features = [
  {
    icon: Download,
    title: "Imports",
    description: "Paste product URLs from any website. AI extracts titles, descriptions, images, variants, and meta fields automatically.",
    href: "/uploader/imports",
  },
  {
    icon: ClipboardList,
    title: "Review Queue",
    description: "Preview every product before it hits your store. Edit titles, descriptions, meta fields, and images. Bulk approve or reject.",
    href: "/uploader/review",
  },
  {
    icon: UploadCloud,
    title: "Uploads",
    description: "Track upload progress to Shopify in real-time. Automatic retry on failures. Direct links to uploaded products.",
    href: "/uploader/uploads",
  },
  {
    icon: RefreshCw,
    title: "Relister",
    description: "Copy and transform products between stores. Perfect for multi-market expansion with the same catalog.",
    href: "/uploader/relister",
  },
  {
    icon: Wand2,
    title: "Rules",
    description: "Configure AI transformation rules for titles, descriptions, meta fields, tags, images, and SEO. Save and reuse templates.",
    href: "/uploader/rules",
  },
  {
    icon: Store,
    title: "Store Connections",
    description: "Connect multiple Shopify stores via OAuth. Set defaults, verify connections, and manage access across all your stores.",
    href: "/uploader/settings",
  },
];

export default function UploaderPage() {
  return (
    <div className="w-full space-y-8">
      {/* Hero */}
      <div className="glass-static rounded-2xl p-8" style={{ borderLeft: `4px solid ${TOOL_COLOR}` }}>
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <UploadCloud size={28} style={{ color: TOOL_COLOR }} />
          </div>
          <div>
            <h1 className="text-[32px] font-semibold tracking-tight text-foreground">
              Import Products in Minutes
            </h1>
            <p className="text-[15px] text-muted-foreground mt-0.5">
              AI-powered product importing with smart detection, rule-based transforms, and multi-store support.
            </p>
          </div>
        </div>

        <div className="flex gap-8 mt-6">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="text-[28px] font-bold text-foreground">{s.value}</span>
              <span className="text-[13px] text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Feature cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {features.map((f) => (
          <Link key={f.title} href={f.href} className="block group">
            <div className="glass rounded-2xl p-6 h-full">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${TOOL_COLOR}15` }}
              >
                <f.icon size={22} style={{ color: TOOL_COLOR }} />
              </div>
              <h3 className="text-[20px] font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-[14px] text-muted-foreground leading-relaxed mb-4">{f.description}</p>
              <span
                className="text-[14px] font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                style={{ color: TOOL_COLOR }}
              >
                Open <ArrowRight size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
