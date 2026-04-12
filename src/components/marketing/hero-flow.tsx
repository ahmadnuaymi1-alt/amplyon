"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const COLORS = {
  store: "#10b981",
  amplyon: "#0099ff",
  google: "#f59e0b",
} as const;

/** SVG path data for the two connecting curves */
const PATH_1 = "M 150 100 C 250 60 350 60 400 100";
const PATH_2 = "M 400 100 C 450 140 550 140 650 100";

/* ------------------------------------------------------------------ */
/*  Data particle — travels along a path                               */
/* ------------------------------------------------------------------ */

interface ParticleProps {
  pathId: string;
  color: string;
  delay: number;
  duration: number;
}

function DataParticle({ pathId, color, delay, duration }: ParticleProps) {
  return (
    <motion.circle
      r="3"
      fill={color}
      filter="url(#glow)"
      opacity={0}
      initial={false}
      animate={{
        offsetDistance: ["0%", "100%"],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        repeatDelay: duration * 0.4,
        ease: "linear",
        opacity: {
          duration,
          delay,
          repeat: Infinity,
          repeatDelay: duration * 0.4,
          times: [0, 0.05, 0.9, 1],
          ease: "linear",
        },
      }}
      style={{
        offsetPath: `path("${pathId}")`,
        offsetRotate: "0deg",
      }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Node icon shapes                                                   */
/* ------------------------------------------------------------------ */

/** Simple shopping bag icon */
function StoreIcon() {
  return (
    <g transform="translate(150, 100)">
      {/* Bag body */}
      <rect
        x="-8"
        y="-4"
        width="16"
        height="14"
        rx="2"
        fill="none"
        stroke={COLORS.store}
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* Handle */}
      <path
        d="M -4 -4 L -4 -8 C -4 -12 4 -12 4 -8 L 4 -4"
        fill="none"
        stroke={COLORS.store}
        strokeWidth="1.5"
        opacity="0.7"
      />
    </g>
  );
}

/** Shield / signal icon for Amplyon */
function AmplyonIcon() {
  return (
    <g transform="translate(400, 100)">
      {/* Shield shape */}
      <path
        d="M 0 -12 L 10 -6 L 10 4 C 10 10 0 14 0 14 C 0 14 -10 10 -10 4 L -10 -6 Z"
        fill="none"
        stroke={COLORS.amplyon}
        strokeWidth="1.5"
        opacity="0.7"
      />
      {/* Checkmark inside */}
      <path
        d="M -4 1 L -1 4 L 5 -3"
        fill="none"
        stroke={COLORS.amplyon}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.7"
      />
    </g>
  );
}

/** Simple bar chart icon for ads/analytics */
function AdsIcon() {
  return (
    <g transform="translate(650, 100)">
      {/* Three bars */}
      <rect
        x="-8"
        y="0"
        width="4"
        height="10"
        rx="1"
        fill={COLORS.google}
        opacity="0.6"
      />
      <rect
        x="-2"
        y="-5"
        width="4"
        height="15"
        rx="1"
        fill={COLORS.google}
        opacity="0.6"
      />
      <rect
        x="4"
        y="-10"
        width="4"
        height="20"
        rx="1"
        fill={COLORS.google}
        opacity="0.6"
      />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Pulsing node background                                            */
/* ------------------------------------------------------------------ */

interface NodeCircleProps {
  cx: number;
  cy: number;
  r: number;
  color: string;
}

function NodeCircle({ cx, cy, r, color }: NodeCircleProps) {
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill={`${color}15`}
      stroke={`${color}66`}
      strokeWidth="1"
      filter="url(#glow)"
      animate={{ scale: [1, 1.06, 1] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{ transformOrigin: `${cx}px ${cy}px` }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export function HeroFlow() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.15], [0.7, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  /* Avoid SSR mismatch — animations only run on the client */
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <motion.div
      className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
      style={{ opacity, scale }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 800 200"
        className="w-full max-w-3xl mx-auto"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ---- Filters ---- */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Subtle gradient on the connecting lines */}
          <linearGradient id="lineGrad1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={COLORS.store} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COLORS.amplyon} stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="lineGrad2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={COLORS.amplyon} stopOpacity="0.25" />
            <stop offset="100%" stopColor={COLORS.google} stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* ---- Connection paths ---- */}
        <path
          d={PATH_1}
          stroke="url(#lineGrad1)"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d={PATH_2}
          stroke="url(#lineGrad2)"
          strokeWidth="1.5"
          fill="none"
        />

        {/* ---- Node circles ---- */}
        <NodeCircle cx={150} cy={100} r={24} color={COLORS.store} />
        <NodeCircle cx={400} cy={100} r={28} color={COLORS.amplyon} />
        <NodeCircle cx={650} cy={100} r={24} color={COLORS.google} />

        {/* ---- Node icons ---- */}
        <StoreIcon />
        <AmplyonIcon />
        <AdsIcon />

        {/* ---- Labels ---- */}
        <text
          x="150"
          y="140"
          textAnchor="middle"
          className="fill-[#5C5C6F] text-[11px]"
          fontFamily="inherit"
        >
          Your Store
        </text>
        <text
          x="400"
          y="145"
          textAnchor="middle"
          className="fill-[#5C5C6F] text-[11px]"
          fontFamily="inherit"
        >
          Amplyon
        </text>
        <text
          x="650"
          y="140"
          textAnchor="middle"
          className="fill-[#5C5C6F] text-[11px]"
          fontFamily="inherit"
        >
          Google Ads
        </text>

        {/* ---- Data particles (path 1: Store → Amplyon) ---- */}
        <DataParticle
          pathId={PATH_1}
          color={COLORS.store}
          delay={0}
          duration={2.5}
        />
        <DataParticle
          pathId={PATH_1}
          color={COLORS.store}
          delay={1.5}
          duration={2.5}
        />
        <DataParticle
          pathId={PATH_1}
          color={COLORS.amplyon}
          delay={3}
          duration={2.5}
        />

        {/* ---- Data particles (path 2: Amplyon → Google Ads) ---- */}
        <DataParticle
          pathId={PATH_2}
          color={COLORS.amplyon}
          delay={0.8}
          duration={2.5}
        />
        <DataParticle
          pathId={PATH_2}
          color={COLORS.google}
          delay={2.2}
          duration={2.5}
        />
        <DataParticle
          pathId={PATH_2}
          color={COLORS.google}
          delay={3.6}
          duration={2.5}
        />
      </svg>
    </motion.div>
  );
}
