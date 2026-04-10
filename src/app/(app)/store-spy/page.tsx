"use client";

import Link from "next/link";
import { Crosshair, ListChecks, Eye, ArrowRight } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";

const TOOL_COLOR = TOOL_COLORS.storespy;

const stats = [
  { value: "300+", label: "App Signatures" },
  { value: "---", label: "Stores Tracked" },
];

const features = [
  {
    icon: Crosshair,
    title: "Analyze Store",
    description: "Enter any Shopify store URL. Instantly see their theme, detected apps, bestsellers, revenue estimates, and ad platform pixels.",
    href: "/store-spy/analyze",
  },
  {
    icon: ListChecks,
    title: "Tracked Stores",
    description: "Monitor competitor stores over time. Track revenue trends, new products, and app changes. Get alerts when something shifts.",
    href: "/store-spy/tracked",
  },
];

export default function StoreSpyPage() {
  return (
    <div className="w-full space-y-8">
      {/* Hero */}
      <div className="glass-static rounded-2xl p-8" style={{ borderLeft: `4px solid ${TOOL_COLOR}` }}>
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <Eye size={28} style={{ color: TOOL_COLOR }} />
          </div>
          <div>
            <h1 className="text-[32px] font-semibold tracking-tight text-foreground">
              X-Ray Any Shopify Store in Seconds
            </h1>
            <p className="text-[15px] text-muted-foreground mt-0.5">
              Reveal any store&apos;s theme, apps, bestsellers, estimated revenue, and running ads.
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
