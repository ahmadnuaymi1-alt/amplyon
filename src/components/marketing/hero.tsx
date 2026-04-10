"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 pt-32 pb-20 text-center overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[#5E6AD2]/20 blur-[140px] animate-pulse" />
      <div className="pointer-events-none absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[#0099ff]/10 blur-[120px] animate-[pulse_4s_ease-in-out_infinite_1s]" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full bg-[#8b5cf6]/10 blur-[100px] animate-[pulse_5s_ease-in-out_infinite_2s]" />

      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="relative z-10 max-w-3xl"
      >
        <h1 className="fv-display text-4xl sm:text-5xl md:text-6xl mb-6">
          Stop Losing 40% of Your{" "}
          <span className="bg-gradient-to-r from-[#5E6AD2] via-[#7C83E8] to-[#0099ff] bg-clip-text text-transparent">
            Conversions
          </span>
        </h1>

        <p className="text-[#9ca0ab] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Server-side tracking that recovers conversions lost to ad blockers,
          iOS privacy changes, and browser restrictions. Built for e-commerce
          merchants who need accurate attribution.
        </p>

        <div className="flex items-center justify-center">
          <a href="#problem" className="fv-btn fv-btn-ghost text-sm px-8 py-3">
            Learn More
          </a>
        </div>
      </motion.div>
    </section>
  );
}
