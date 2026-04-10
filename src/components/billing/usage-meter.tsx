"use client";

import { motion } from "framer-motion";

interface UsageMeterProps {
  label: string;
  current: number;
  max: number;
}

function getBarColor(percent: number): string {
  if (percent >= 90) return "#ef4444";
  if (percent >= 70) return "#f59e0b";
  return "#10b981";
}

function getBarGlow(percent: number): string {
  if (percent >= 90) return "rgba(239,68,68,0.3)";
  if (percent >= 70) return "rgba(245,158,11,0.3)";
  return "rgba(16,185,129,0.3)";
}

export function UsageMeter({ label, current, max }: UsageMeterProps) {
  const percent = max > 0 ? Math.min((current / max) * 100, 100) : 0;
  const color = getBarColor(percent);
  const glow = getBarGlow(percent);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-medium text-[#8a8f98]">{label}</span>
        <span className="text-[12px] font-medium text-[#f7f8f8] tabular-nums">
          {current.toLocaleString()} / {max.toLocaleString()}
          <span className="text-[#555] ml-1.5">
            ({Math.round(percent)}%)
          </span>
        </span>
      </div>
      <div className="h-2 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 8px ${glow}`,
          }}
        />
      </div>
    </div>
  );
}
