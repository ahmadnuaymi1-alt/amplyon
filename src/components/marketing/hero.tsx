"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
  useScroll,
} from "framer-motion";
import { WaitlistForm } from "./waitlist-form";
import { HeroFlow } from "./hero-flow";

/* ------------------------------------------------------------------ */
/*  Animated stat counter                                              */
/* ------------------------------------------------------------------ */

function FormattedNumber({
  value,
}: {
  value: ReturnType<typeof useTransform<number, number>>;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const unsubscribe = value.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = String(v);
      }
    });
    return unsubscribe;
  }, [value]);

  return <span ref={ref}>0</span>;
}

interface StatCounterProps {
  target: number;
  suffix: string;
  label: string;
}

function StatCounter({ target, suffix, label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (isInView) {
      animate(count, target, {
        duration: 1.8,
        ease: [0.4, 0, 0.2, 1],
      });
    }
  }, [isInView, count, target]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-2 px-6 py-4">
      <div className="flex items-baseline gap-0.5">
        <motion.span className="text-4xl font-bold text-[#E8E8ED]">
          {isInView ? <FormattedNumber value={rounded} /> : "0"}
        </motion.span>
        <span className="text-4xl font-bold text-[#E8E8ED]">{suffix}</span>
      </div>
      <p className="text-[#9898A6] text-sm text-center max-w-[200px] leading-relaxed">
        {label}
      </p>
    </div>
  );
}

const stats = [
  { target: 40, suffix: "%", label: "of conversions lost to ad blockers" },
  { target: 7, suffix: " days", label: "before cookies expire" },
  { target: 35, suffix: "%", label: "revenue recovered server-side" },
] as const;

/* ------------------------------------------------------------------ */
/*  Word-by-word headline                                              */
/* ------------------------------------------------------------------ */

const words = ["Recover", "Every", "Lost", "Conversion"];

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export function Hero() {
  const { scrollYProgress } = useScroll();
  const orbY1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -250]);
  const orbY3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[90vh] px-6 pt-40 pb-20 text-center overflow-hidden">
      {/* Ambient radial glow — background light source */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 800px 400px at 50% 30%, rgba(0,153,255,0.08), transparent)",
        }}
      />

      {/* Gradient orbs with scroll-linked parallax */}
      <motion.div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[#5E6AD2]/[0.12] blur-[140px] animate-pulse"
        style={{ y: orbY1 }}
      />
      <motion.div
        className="pointer-events-none absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full bg-[#0099ff]/[0.10] blur-[120px] animate-[pulse_4s_ease-in-out_infinite_1s]"
        style={{ y: orbY2 }}
      />
      <motion.div
        className="pointer-events-none absolute top-1/2 right-1/4 w-[350px] h-[350px] rounded-full bg-[#8b5cf6]/[0.08] blur-[100px] animate-[pulse_5s_ease-in-out_infinite_2s]"
        style={{ y: orbY3 }}
      />

      {/* Data-flow illustration — behind text, above orbs */}
      <HeroFlow />

      <div className="relative z-10 max-w-3xl">
        {/* Headline — word-by-word reveal */}
        <h1 className="fv-display text-5xl sm:text-6xl md:text-7xl tracking-[-0.04em] mb-6 flex flex-wrap items-center justify-center gap-x-[0.3em] gap-y-1">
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

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="text-[#9898A6] text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Server-side tracking that captures the conversions ad blockers, iOS
          privacy, and browser restrictions prevent from reaching Google Ads.
        </motion.p>

        {/* Inline stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="grid grid-cols-3 divide-x divide-white/[0.06] mb-12 max-w-xl mx-auto"
        >
          {stats.map((stat) => (
            <StatCounter
              key={stat.label}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>

        {/* Waitlist form */}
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
