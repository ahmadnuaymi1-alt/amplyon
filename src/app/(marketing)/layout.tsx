"use client";

import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import { cancelFrame, frame } from "framer-motion";
import { useEffect, useRef } from "react";
import { ScrollProgress } from "@/components/marketing/scroll-progress";
import { DotGrid } from "@/components/marketing/dot-grid";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<LenisRef>(null);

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
        data-theme="navy"
        className="min-h-screen"
        style={{ backgroundColor: "var(--marketing-bg)" }}
      >
        <ScrollProgress />
        <DotGrid />
        {children}
      </div>
    </ReactLenis>
  );
}
