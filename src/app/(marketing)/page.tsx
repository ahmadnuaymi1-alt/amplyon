"use client";

import { MarketingNav } from "@/components/marketing/marketing-nav";
import { Hero } from "@/components/marketing/hero";
import { StatsBar } from "@/components/marketing/stats-bar";
import { ToolsSection } from "@/components/marketing/tools-section";
import { ProblemSection } from "@/components/marketing/problem-section";
import { SolutionSection } from "@/components/marketing/solution-section";
import { FooterCTA } from "@/components/marketing/footer-cta";
import { MarketingFooter } from "@/components/marketing/marketing-footer";

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <Hero />
      <StatsBar />
      <ToolsSection />
      <ProblemSection />
      <SolutionSection />
      <FooterCTA />
      <MarketingFooter />
    </>
  );
}
