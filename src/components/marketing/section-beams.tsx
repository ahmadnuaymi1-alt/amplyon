"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface SectionBeamsProps {
  count?: number;
  colors?: string[];
  direction?: "ltr" | "rtl" | "both";
  className?: string;
}

interface Beam {
  id: number;
  path: string;
  color: string;
  duration: number;
  delay: number;
  strokeWidth: number;
  gradientId: string;
}

/* ------------------------------------------------------------------ */
/*  Deterministic pseudo-random (seeded by index)                      */
/* ------------------------------------------------------------------ */

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

/* ------------------------------------------------------------------ */
/*  Beam generation                                                    */
/* ------------------------------------------------------------------ */

const DEFAULT_COLORS = ["#6366f1", "#a855f7", "#3b82f6"];

function generateBeams(
  count: number,
  colors: string[],
  direction: "ltr" | "rtl" | "both",
  seed: number = 0,
): Beam[] {
  return Array.from({ length: count }, (_, i) => {
    const idx = i + seed;
    const r1 = seededRandom(idx * 7 + 1);
    const r2 = seededRandom(idx * 7 + 2);
    const r3 = seededRandom(idx * 7 + 3);
    const r4 = seededRandom(idx * 7 + 4);
    const r5 = seededRandom(idx * 7 + 5);
    const r6 = seededRandom(idx * 7 + 6);

    const y1 = r1 * 100;
    const y2 = r2 * 100;
    const cx1 = 20 + r3 * 20;
    const cy1 = y1 + (r4 - 0.5) * 40;
    const cx2 = 60 + r5 * 20;
    const cy2 = y2 + (r6 - 0.5) * 40;

    const isRtl =
      direction === "rtl" || (direction === "both" && i % 2 === 1);

    const path = isRtl
      ? `M 100 ${y1} C ${100 - cx1} ${cy1} ${100 - cx2} ${cy2} 0 ${y2}`
      : `M 0 ${y1} C ${cx1} ${cy1} ${cx2} ${cy2} 100 ${y2}`;

    return {
      id: idx,
      path,
      color: colors[i % colors.length],
      duration: 3 + r3 * 3,
      delay: r4 * 2,
      strokeWidth: 0.8 + r5 * 0.4,
      gradientId: `section-beam-${seed}-${i}`,
    };
  });
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function SectionBeams({
  count = 6,
  colors = DEFAULT_COLORS,
  direction = "ltr",
  className,
}: SectionBeamsProps) {
  const [hasBeenVisible, setHasBeenVisible] = useState(false);

  const beams = useMemo(
    () => generateBeams(count, colors, direction, colors.length * 100),
    [count, colors, direction],
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      onViewportEnter={() => setHasBeenVisible(true)}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
      aria-hidden="true"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          {beams.map((beam) => {
            const isRtl = beam.path.startsWith("M 100");
            return (
              <linearGradient
                key={beam.gradientId}
                id={beam.gradientId}
                x1={isRtl ? "100%" : "0%"}
                y1="0%"
                x2={isRtl ? "0%" : "100%"}
                y2="0%"
              >
                <stop offset="0%" stopColor={beam.color} stopOpacity="0" />
                <stop offset="30%" stopColor={beam.color} stopOpacity="1" />
                <stop offset="70%" stopColor={beam.color} stopOpacity="1" />
                <stop offset="100%" stopColor={beam.color} stopOpacity="0" />
              </linearGradient>
            );
          })}
        </defs>
        {hasBeenVisible &&
          beams.map((beam) => (
            <motion.path
              key={beam.id}
              d={beam.path}
              stroke={`url(#${beam.gradientId})`}
              strokeWidth={beam.strokeWidth}
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1],
                opacity: [0, 0.35, 0.35, 0],
              }}
              transition={{
                duration: beam.duration,
                delay: beam.delay,
                ease: "linear",
                repeat: Infinity,
                repeatDelay: 1 + beam.delay,
              }}
            />
          ))}
      </svg>
    </motion.div>
  );
}
