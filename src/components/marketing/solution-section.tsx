"use client";

import { motion } from "framer-motion";
import { Store, Link2, ArrowUpRight } from "lucide-react";

const steps = [
  {
    icon: Store,
    title: "Connect Your Store",
    description:
      "Link your e-commerce store in under 60 seconds with our guided setup flow.",
    color: "#10b981",
  },
  {
    icon: Link2,
    title: "Link Google Ads",
    description:
      "Connect your Google Ads account with secure OAuth. One click, fully authorized.",
    color: "#0099ff",
  },
  {
    icon: ArrowUpRight,
    title: "Recover Conversions",
    description:
      "Server-side tracking captures every purchase and uploads Enhanced Conversions directly to Google Ads — bypassing every blocker.",
    color: "#5E6AD2",
  },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function SolutionSection() {
  return (
    <section className="relative px-6 py-32">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#0099ff]/20 to-transparent" />

      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="fv-heading text-2xl sm:text-3xl text-center mb-4"
        >
          How Amplyon Fixes This
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-sm text-center mb-16 max-w-lg mx-auto"
          style={{ color: "var(--marketing-text-muted, #707078)" }}
        >
          Three steps to accurate, reliable conversion data.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-start">
              {/* Connecting line between steps */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-[18px] left-full w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.1] to-transparent z-0" />
              )}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.25 }}
                className="flex flex-col items-start gap-4"
              >
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold"
                    style={{
                      backgroundColor: `${step.color}15`,
                      color: step.color,
                    }}
                  >
                    {i + 1}
                  </span>
                  <step.icon
                    className="h-5 w-5"
                    style={{ color: step.color }}
                  />
                </div>
                <h3 className="fv-heading text-lg">{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--marketing-text-muted, #9ca0ab)" }}>
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
