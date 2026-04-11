"use client";

import { motion } from "framer-motion";
import { Activity, DollarSign, TrendingUp, Upload } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Tool {
  icon: LucideIcon;
  name: string;
  description: string;
  color: string;
  badge: string;
}

const tools: Tool[] = [
  {
    icon: Activity,
    name: "Conversion Tracker",
    description:
      "Capture every purchase event server-side and upload directly to Google Ads Enhanced Conversions. Bypass ad blockers, ITP, and ATT restrictions.",
    color: "#0099ff",
    badge: "Launching First",
  },
  {
    icon: DollarSign,
    name: "Revenue Dashboard",
    description:
      "Real-time profit and loss tracking with automated Google Ads spend sync. See your true ROAS, margins, and profitability at a glance.",
    color: "#f59e0b",
    badge: "Coming Soon",
  },
  {
    icon: TrendingUp,
    name: "NicheScout",
    description:
      "Discover trending niches with demand scoring, competition analysis, and market opportunity signals before your competitors.",
    color: "#8b5cf6",
    badge: "Coming Soon",
  },
  {
    icon: Upload,
    name: "Product Uploader",
    description:
      "Import products from any supplier URL with AI-powered descriptions, optimized titles, and automated publishing to your store.",
    color: "#3b82f6",
    badge: "Coming Soon",
  },
];

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95, filter: "blur(6px)" },
  visible: { opacity: 1, scale: 1, filter: "blur(0px)" },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function ToolsSection() {
  return (
    <section className="relative px-6 py-32">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#8b5cf6]/20 to-transparent" />

      <div className="mx-auto max-w-5xl">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-xl p-6 flex flex-col gap-4 transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.06)",
                backdropFilter: "blur(24px)",
                borderTop: `2px solid ${tool.color}40`,
                borderLeft: `1px solid rgba(255,255,255,0.06)`,
                borderRight: `1px solid rgba(255,255,255,0.06)`,
                borderBottom: `1px solid rgba(255,255,255,0.06)`,
                boxShadow: `rgba(255,255,255,0.05) 0px 1px 0px 0px inset, ${tool.color}06 0px 4px 40px -8px`,
              }}
            >
              {/* Hover glow */}
              <div
                className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(400px circle at 50% 0%, ${tool.color}0a, transparent 70%)`,
                }}
              />

              {/* Hover lift */}
              <style>{`
                .group:hover {
                  transform: translateY(-3px);
                  box-shadow: rgba(255,255,255,0.07) 0px 1px 0px 0px inset, ${tool.color}15 0px 8px 40px -8px !important;
                }
              `}</style>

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
                  {tool.badge}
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
