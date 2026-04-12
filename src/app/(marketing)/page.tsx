"use client";

import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Hero } from "@/components/marketing/hero";
import { ToolsSection } from "@/components/marketing/tools-section";
import { ProblemSection } from "@/components/marketing/problem-section";
import { SolutionSection } from "@/components/marketing/solution-section";
import { FooterCTA } from "@/components/marketing/footer-cta";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { SectionBeams } from "@/components/marketing/section-beams";

const heroBeamColors = ["#3b82f6", "#0099ff", "#60a5fa"];
const toolsBeamColors = ["#6366f1", "#8b5cf6", "#a855f7"];
const problemBeamColors = ["#f43f5e", "#f59e0b", "#ef4444"];
const solutionBeamColors = ["#10b981", "#06b6d4", "#0099ff"];

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <div className="relative">
        <SectionBeams colors={heroBeamColors} direction="ltr" count={7} />
        <Hero />
      </div>
      <div className="relative">
        <SectionBeams
          colors={toolsBeamColors}
          direction="rtl"
          count={6}
        />
        <ToolsSection />
      </div>
      <div className="relative">
        <SectionBeams
          colors={problemBeamColors}
          direction="both"
          count={8}
        />
        <ProblemSection />
      </div>
      <div className="relative">
        <SectionBeams
          colors={solutionBeamColors}
          direction="ltr"
          count={6}
        />
        <SolutionSection />
      </div>
      <FooterCTA />
      <MarketingFooter />
    </>
  );
}
