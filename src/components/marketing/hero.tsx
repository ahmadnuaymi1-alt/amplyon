"use client";

import { motion } from "framer-motion";
import { WaitlistForm } from "./waitlist-form";

const words = ["Recover", "Every", "Lost", "Conversion"];

export function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 pt-40 pb-32 text-center overflow-hidden">
      {/* Animated gradient orbs — vibrant */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[#5E6AD2]/[0.12] blur-[140px] animate-pulse" />
      <div className="pointer-events-none absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[#0099ff]/[0.10] blur-[120px] animate-[pulse_4s_ease-in-out_infinite_1s]" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full bg-[#8b5cf6]/[0.08] blur-[100px] animate-[pulse_5s_ease-in-out_infinite_2s]" />

      <div className="relative z-10 max-w-3xl">
        <h1 className="fv-display text-4xl sm:text-5xl md:text-6xl mb-6 flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-1">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.4, 0, 0.2, 1],
              }}
              className={
                word === "Conversion"
                  ? "bg-gradient-to-r from-[#5E6AD2] via-[#7C83E8] to-[#0099ff] bg-clip-text text-transparent"
                  : undefined
              }
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="text-[#9ca0ab] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Server-side tracking that captures the conversions ad blockers, iOS
          privacy, and browser restrictions prevent from reaching Google Ads.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <WaitlistForm variant="hero" />
        </motion.div>
      </div>
    </section>
  );
}
