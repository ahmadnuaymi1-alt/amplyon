"use client";

import { useState } from "react";
import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import { cancelFrame, frame } from "framer-motion";
import { useEffect, useRef } from "react";
import { ScrollProgress } from "@/components/marketing/scroll-progress";
import { DotGrid } from "@/components/marketing/dot-grid";

type Theme = "navy" | "purple" | "teal";

const themes: { id: Theme; color: string; label: string }[] = [
  { id: "navy", color: "#3B82F6", label: "Navy" },
  { id: "purple", color: "#8B5CF6", label: "Purple" },
  { id: "teal", color: "#10B981", label: "Teal" },
];

function ThemeSwitcher({
  theme,
  setTheme,
}: {
  theme: Theme;
  setTheme: (t: Theme) => void;
}) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex gap-2 bg-black/50 backdrop-blur-sm rounded-full px-3 py-2">
      {themes.map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={`w-6 h-6 rounded-full border-2 transition-all ${
            theme === t.id
              ? "border-white scale-110"
              : "border-transparent opacity-70 hover:opacity-100"
          }`}
          style={{ backgroundColor: t.color }}
          title={t.label}
        />
      ))}
    </div>
  );
}

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);
  const [theme, setTheme] = useState<Theme>("navy");

  useEffect(() => {
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }
    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        anchors: true,
        syncTouch: true,
        syncTouchLerp: 0.075,
      }}
      ref={lenisRef}
    >
      <div
        data-theme={theme}
        className="min-h-screen"
        style={{ backgroundColor: "var(--marketing-bg)" }}
      >
        <ScrollProgress />
        <DotGrid />
        {children}
        <ThemeSwitcher theme={theme} setTheme={setTheme} />
      </div>
    </ReactLenis>
  );
}
