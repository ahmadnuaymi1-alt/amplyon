"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Calculator,
  ShieldCheck,
  Upload,
  TrendingUp,
  Search,
} from "lucide-react";

const tools = [
  {
    icon: Activity,
    name: "Conversion Tracker",
    description:
      "Server-side conversion tracking that bypasses ad blockers and privacy restrictions. Sends purchase data directly to Google Ads, Meta, and TikTok with full attribution.",
    color: "#0099ff",
  },
  {
    icon: Calculator,
    name: "Pythago",
    description:
      "Real-time profit and loss dashboard with blended ROAS across all your ad platforms. See exactly which campaigns are profitable and which are burning budget.",
    color: "#f59e0b",
  },
  {
    icon: ShieldCheck,
    name: "GMC Scout",
    description:
      "Automated Google Merchant Center compliance auditing. Runs 40+ policy checks and surfaces exactly what to fix before your account gets suspended.",
    color: "#10b981",
  },
  {
    icon: Upload,
    name: "Product Uploader",
    description:
      "AI-powered product importing. Paste any supplier URL, and get professionally rewritten titles, descriptions, and optimized images ready to publish in seconds.",
    color: "#3b82f6",
  },
  {
    icon: TrendingUp,
    name: "NicheScout",
    description:
      "Data-driven niche discovery powered by real-time trend analysis. Find high-potential products before your competitors do, backed by demand and competition scoring.",
    color: "#8b5cf6",
  },
  {
    icon: Search,
    name: "Store Spy",
    description:
      "Deep competitive intelligence on any online store. Analyze product catalogs, detect installed apps, identify ad pixels, and track changes over time.",
    color: "#f43f5e",
  },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function ToolsSection() {
  return (
    <section className="relative px-6 py-24">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />

      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="fv-heading text-2xl sm:text-3xl text-center mb-4"
        >
          Everything You Need to Scale
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#707078] text-sm text-center mb-16 max-w-lg mx-auto"
        >
          A complete suite of tools built for modern e-commerce operations.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative rounded-xl p-6 flex flex-col gap-4 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(24px)",
                border: `1px solid ${tool.color}18`,
                boxShadow: `rgba(255,255,255,0.05) 0px 1px 0px 0px inset, ${tool.color}06 0px 4px 40px -8px`,
              }}
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(300px circle at 50% 0%, ${tool.color}08, transparent 70%)`,
                }}
              />

              <div className="relative flex items-center justify-between">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: `${tool.color}15`,
                    color: tool.color,
                  }}
                >
                  <tool.icon className="h-5 w-5" />
                </div>
                <span
                  className="fv-badge text-[10px]"
                  style={{
                    background: `${tool.color}15`,
                    color: tool.color,
                    boxShadow: `inset 0 0 0 1px ${tool.color}40`,
                  }}
                >
                  Coming Soon
                </span>
              </div>
              <h3 className="relative fv-heading text-base">{tool.name}</h3>
              <p className="relative text-[#9ca0ab] text-sm leading-relaxed">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
