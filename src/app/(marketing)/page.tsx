"use client";

import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Hero } from "@/components/marketing/hero";
import { ProblemSection } from "@/components/marketing/problem-section";
import { SolutionSection } from "@/components/marketing/solution-section";
import { ToolsSection } from "@/components/marketing/tools-section";
import { MarketingFooter } from "@/components/marketing/marketing-footer";

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <ToolsSection />
      <MarketingFooter />
    </>
  );
}
