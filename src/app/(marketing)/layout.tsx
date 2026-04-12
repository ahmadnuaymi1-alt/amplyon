"use client";

import { ReactLenis } from "lenis/react";
import type { LenisRef } from "lenis/react";
import { cancelFrame, frame } from "framer-motion";
import { useEffect, useRef } from "react";
import { CursorSpotlight } from "@/components/marketing/cursor-spotlight";
import { ScrollProgress } from "@/components/marketing/scroll-progress";
import { DataBeams } from "@/components/marketing/data-beams";
import { DotGrid } from "@/components/marketing/dot-grid";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(data: { timestamp: number }) {
      lenisRef.current?.lenis?.raf(data.timestamp);
    }
    frame.update(update, true);
    return () => cancelFrame(update);
  }, []);

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.1, smoothWheel: true, anchors: true, syncTouch: true, syncTouchLerp: 0.075 }} ref={lenisRef}>
      <div className="min-h-screen bg-[#0A0A0F]">
        <ScrollProgress />
        <CursorSpotlight />
        <DotGrid />
        <DataBeams />
        {children}
      </div>
    </ReactLenis>
  );
}
