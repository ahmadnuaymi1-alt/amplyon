"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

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
/*  Beam generation                                                    */
/* ------------------------------------------------------------------ */

const BEAM_COLORS = ["#6366f1", "#a855f7", "#3b82f6"] as const;

function generateBeams(
  count: number,
  width: number,
  height: number,
): Beam[] {
  return Array.from({ length: count }, (_, i) => {
    const y1 = Math.random() * height;
    const y2 = Math.random() * height;
    const cx1 = width * (0.2 + Math.random() * 0.2);
    const cy1 = y1 + (Math.random() - 0.5) * 300;
    const cx2 = width * (0.6 + Math.random() * 0.2);
    const cy2 = y2 + (Math.random() - 0.5) * 300;

    return {
      id: i,
      path: `M 0 ${y1} C ${cx1} ${cy1} ${cx2} ${cy2} ${width} ${y2}`,
      color: BEAM_COLORS[i % BEAM_COLORS.length],
      duration: 4 + Math.random() * 4,
      delay: Math.random() * 6,
      strokeWidth: 1 + Math.random() * 0.5,
      gradientId: `beam-grad-${i}`,
    };
  });
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function DataBeams() {
  const [beams, setBeams] = useState<Beam[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const resizeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isHidden = useRef(false);

  const updateBeams = useCallback(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const count = w < 768 ? 9 : 15;
    setDimensions({ width: w, height: h });
    setBeams(generateBeams(count, w, h));
  }, []);

  useEffect(() => {
    // Initial generation
    updateBeams();

    // Debounced resize
    const handleResize = () => {
      if (resizeTimer.current) clearTimeout(resizeTimer.current);
      resizeTimer.current = setTimeout(updateBeams, 250);
    };

    // Pause when tab hidden
    const handleVisibility = () => {
      isHidden.current = document.hidden;
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (resizeTimer.current) clearTimeout(resizeTimer.current);
    };
  }, [updateBeams]);

  // Don't render on server or before first measurement
  if (dimensions.width === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{
        maskImage:
          "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 70%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 70%)",
      }}
    >
      <svg
        className="w-full h-full"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {beams.map((beam) => (
            <linearGradient
              key={beam.gradientId}
              id={beam.gradientId}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={beam.color} stopOpacity="0" />
              <stop offset="30%" stopColor={beam.color} stopOpacity="1" />
              <stop offset="70%" stopColor={beam.color} stopOpacity="1" />
              <stop offset="100%" stopColor={beam.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {beams.map((beam) => (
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
              repeat: Infinity,
              repeatDelay: 1 + Math.random() * 3,
              ease: "linear",
            }}
          />
        ))}
      </svg>
    </div>
  );
}
