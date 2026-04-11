"use client";

import { ReactLenis } from "lenis/react";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactLenis root>
      <div className="noise-overlay min-h-screen bg-[#0a0a0f]">
        {children}
      </div>
    </ReactLenis>
  );
}
