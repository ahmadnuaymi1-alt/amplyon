"use client";

import Link from "next/link";
import { Shield, History, Radio, ArrowRight } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";

const TOOL_COLOR = TOOL_COLORS.gmc;

const stats = [
  { value: "40+", label: "Compliance Checks" },
  { value: "---", label: "Scans This Month" },
  { value: "---", label: "Stores Monitored" },
];

const features = [
  {
    icon: Shield,
    title: "Scan Store",
    description: "Run a full compliance audit against 40+ policy checks. Get a trust score and specific fix instructions for every issue found.",
    href: "/gmc-scout/scan",
  },
  {
    icon: History,
    title: "Scan History",
    description: "Track how your compliance score changes over time. Compare scans side by side to see what improved or regressed.",
    href: "/gmc-scout/history",
  },
  {
    icon: Radio,
    title: "Monitoring",
    description: "Set up continuous monitoring for your live stores. Get instant alerts when compliance drifts before Google flags it.",
    href: "/gmc-scout/monitoring",
  },
];

export default function GMCScoutPage() {
  return (
    <div className="w-full space-y-8">
      {/* Hero */}
      <div className="glass-static rounded-2xl p-8" style={{ borderLeft: `4px solid ${TOOL_COLOR}` }}>
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ backgroundColor: `${TOOL_COLOR}15` }}
          >
            <Shield size={28} style={{ color: TOOL_COLOR }} />
          </div>
          <div>
            <h1 className="text-[32px] font-semibold tracking-tight text-foreground">
              Never Get Suspended Again
            </h1>
            <p className="text-[15px] text-muted-foreground mt-0.5">
              Scan your store against every known GMC rejection trigger before you apply.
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
