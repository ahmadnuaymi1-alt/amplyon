"use client";

import Link from "next/link";
import { Trophy, TrendingUp, Compass, Search, ArrowRight } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";

const TOOL_COLOR = TOOL_COLORS.niche;

const stats = [
  { value: "---", label: "Niches Tracked" },
  { value: "---", label: "Categories" },
  { value: "---", label: "Stores Analyzed" },
];

const features = [
  {
    icon: Trophy,
    title: "Niche Leaderboard",
    description: "All niches ranked by profit potential. See score, competition level, trend direction, and monthly search volume at a glance.",
    href: "/niche-scout/leaderboard",
  },
  {
    icon: TrendingUp,
    title: "Trend Scout",
    description: "Seasonal product radar powered by Google Trends. Spot rising categories before they peak. Time your product launches perfectly.",
    href: "/niche-scout/trends",
  },
  {
    icon: Compass,
    title: "Niche Atlas",
    description: "Explore the full niche catalog. Browse by category, filter by competition, and discover underserved markets with high demand.",
    href: "/niche-scout/atlas",
  },
];

export default function NicheScoutPage() {
  return (
    <div className="w-full space-y-8">
      {/* Hero */}
      <div className="glass-static rounded-2xl p-8" style={{ borderLeft: `4px solid ${TOOL_COLOR}` }}>
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <Search size={28} style={{ color: TOOL_COLOR }} />
          </div>
          <div>
            <h1 className="text-[32px] font-semibold tracking-tight text-foreground">
              Find Winning Niches Before Everyone Else
            </h1>
            <p className="text-[15px] text-muted-foreground mt-0.5">
              26,000+ niches classified from 7,500+ real dropshipping stores with demand signals from Google Trends, Amazon, and TikTok.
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
