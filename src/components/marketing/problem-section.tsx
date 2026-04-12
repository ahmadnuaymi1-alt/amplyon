"use client";

import { motion } from "framer-motion";
import { ShieldOff, Smartphone, Timer } from "lucide-react";

const problems = [
  {
    icon: ShieldOff,
    title: "Ad Blockers",
    description:
      "Over 30% of your customers use ad blockers that completely prevent conversion pixels from firing. Your ad platforms never see these purchases.",
    color: "#f43f5e",
  },
  {
    icon: Smartphone,
    title: "iOS Privacy (ATT)",
    description:
      "Apple's App Tracking Transparency prompts users to opt out of tracking. 85%+ choose to block, making your pixel data unreliable.",
    color: "#f59e0b",
  },
  {
    icon: Timer,
    title: "Browser Restrictions (ITP)",
    description:
      "Safari and Firefox aggressively delete tracking cookies within 7 days. Long sales cycles become invisible to your ad campaigns.",
    color: "#8b5cf6",
  },
] as const;

const slideVariants = [
  { hidden: { opacity: 0, x: -60 }, visible: { opacity: 1, x: 0 } },
  { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  { hidden: { opacity: 0, x: 60 }, visible: { opacity: 1, x: 0 } },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function ProblemSection() {
  return (
    <section id="problem" className="relative px-6 py-32">
      {/* Subtle gradient accent */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#5E6AD2]/30 to-transparent" />

      <div className="mx-auto max-w-6xl">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="fv-heading text-2xl sm:text-3xl text-center mb-4"
        >
          The Problem Every Online Store Faces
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
          Privacy changes are making client-side tracking increasingly
          unreliable. Your ad platforms are flying blind.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((item, i) => (
            <motion.div
              key={item.title}
              variants={slideVariants[i]}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative rounded-xl p-8 flex flex-col items-start gap-4"
              style={{
                background: "var(--marketing-surface, rgba(255,255,255,0.05))",
                backdropFilter: "blur(24px)",
                border: `1px solid ${item.color}20`,
                boxShadow: `rgba(255,255,255,0.05) 0px 1px 0px 0px inset, ${item.color}08 0px 4px 40px -8px`,
              }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-lg"
                style={{
                  backgroundColor: `${item.color}15`,
                  color: item.color,
                }}
              >
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="fv-heading text-lg">{item.title}</h3>
              <p className="text-[#9ca0ab] text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
