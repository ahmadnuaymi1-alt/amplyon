"use client";

import { motion } from "framer-motion";
import { BarChart3, Share2, Radio, Plug } from "lucide-react";
import { PlatformConnectionCard } from "./platform-connection-card";

export function ConnectionsPageClient() {
  return (
    <motion.div
      className="w-full space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div>
        <h1
          className="text-[32px] font-semibold tracking-tight text-foreground"
          style={{ letterSpacing: "-0.5px" }}
        >
          Ad Platform Connections
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">
          Connect your ad accounts for server-side conversion tracking
        </p>
      </div>

      {/* Info banner */}
      <div className="glass-static p-5 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[rgba(99,102,241,0.08)] shrink-0">
          <Plug size={18} className="text-[#6366f1]" />
        </div>
        <div>
          <h3 className="text-[14px] font-semibold text-[#f7f8f8] mb-1">
            OAuth connections coming in Phase 2
          </h3>
          <p className="text-[13px] text-[#8a8f98] leading-relaxed">
            Ad platform OAuth flows will be enabled once API credentials are
            configured. Connect your Google Ads, Meta, and TikTok accounts to
            enable server-side conversion tracking that recovers 30-40% of lost
            conversions.
          </p>
        </div>
      </div>

      {/* Platform cards */}
      <div className="space-y-4">
        <PlatformConnectionCard
          platformName="Google Ads"
          icon={BarChart3}
          iconColor="#4285f4"
          iconBgColor="rgba(66,133,244,0.08)"
          status="not_connected"
          disabledReason="OAuth setup required -- available in Phase 2"
        />

        <PlatformConnectionCard
          platformName="Meta (CAPI)"
          icon={Share2}
          iconColor="#1877f2"
          iconBgColor="rgba(24,119,242,0.08)"
          status="not_connected"
          disabledReason="OAuth setup required -- available in Phase 2"
        />

        <PlatformConnectionCard
          platformName="TikTok Events API"
          icon={Radio}
          iconColor="#00f2ea"
          iconBgColor="rgba(0,242,234,0.08)"
          status="not_connected"
          disabledReason="OAuth setup required -- available in Phase 2"
        />
      </div>
    </motion.div>
  );
}
