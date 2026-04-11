"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
} from "framer-motion";

interface StatCounterProps {
  target: number;
  suffix: string;
  label: string;
}

function StatCounter({ target, suffix, label }: StatCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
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
        <motion.span className="text-4xl sm:text-5xl font-bold text-[#f7f8f8] fv-data">
          {isInView ? (
            <FormattedNumber value={rounded} />
          ) : (
            "0"
          )}
        </motion.span>
        <span className="text-4xl sm:text-5xl font-bold text-[#f7f8f8]">
          {suffix}
        </span>
      </div>
      <p className="text-[#8a8f98] text-sm text-center max-w-[200px] leading-relaxed">
        {label}
      </p>
    </div>
  );
}

function FormattedNumber({ value }: { value: ReturnType<typeof useTransform<number, number>> }) {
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

const stats = [
  { target: 40, suffix: "%", label: "of conversions lost to ad blockers" },
  { target: 7, suffix: " days", label: "before browsers delete tracking cookies" },
  { target: 35, suffix: "%", label: "revenue recovered with server-side tracking" },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function StatsBar() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-8 sm:p-10"
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow:
              "rgba(255,255,255,0.05) 0px 1px 0px 0px inset, rgba(0,0,0,0.4) 0px 4px 24px -8px",
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
            {stats.map((stat) => (
              <StatCounter
                key={stat.label}
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
