"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Shield, Upload, Search, TrendingUp, Eye,
  ScanLine, History, MonitorCheck, Download, ClipboardList, UploadCloud,
  RefreshCw, Wand2, Trophy, Compass, BarChart3, FileSpreadsheet,
  Lightbulb, Crosshair, ListChecks, ChevronDown,
} from "lucide-react";

interface NavItem { label: string; href: string; icon: React.ElementType }
interface ToolGroup {
  label: string;
  icon: React.ElementType;
  color: string;
  href: string;
  items: NavItem[];
}

const tools: ToolGroup[] = [
  {
    label: "GMC Scout", icon: Shield, color: "#10b981", href: "/gmc-scout",
    items: [
      { label: "Scan Store", href: "/gmc-scout/scan", icon: ScanLine },
      { label: "Scan History", href: "/gmc-scout/history", icon: History },
      { label: "Monitoring", href: "/gmc-scout/monitoring", icon: MonitorCheck },
    ],
  },
  {
    label: "Product Uploader", icon: Upload, color: "#3b82f6", href: "/uploader",
    items: [
      { label: "Imports", href: "/uploader/imports", icon: Download },
      { label: "Review", href: "/uploader/review", icon: ClipboardList },
      { label: "Uploads", href: "/uploader/uploads", icon: UploadCloud },
      { label: "Relister", href: "/uploader/relister", icon: RefreshCw },
      { label: "Rules", href: "/uploader/rules", icon: Wand2 },
    ],
  },
  {
    label: "NicheScout", icon: Search, color: "#8b5cf6", href: "/niche-scout",
    items: [
      { label: "Leaderboard", href: "/niche-scout/leaderboard", icon: Trophy },
      { label: "Trend Scout", href: "/niche-scout/trends", icon: TrendingUp },
      { label: "Niche Atlas", href: "/niche-scout/atlas", icon: Compass },
    ],
  },
  {
    label: "Pythago", icon: TrendingUp, color: "#f59e0b", href: "/pythago",
    items: [
      { label: "Dashboard", href: "/pythago/dashboard", icon: BarChart3 },
      { label: "P&L Reports", href: "/pythago/pnl", icon: FileSpreadsheet },
      { label: "Recommendations", href: "/pythago/recommendations", icon: Lightbulb },
    ],
  },
  {
    label: "Store Spy", icon: Eye, color: "#f43f5e", href: "/store-spy",
    items: [
      { label: "Analyze Store", href: "/store-spy/analyze", icon: Crosshair },
      { label: "Tracked Stores", href: "/store-spy/tracked", icon: ListChecks },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [openTools, setOpenTools] = useState<string[]>(
    tools.filter(t => pathname.startsWith(t.href)).map(t => t.label)
  );

  const toggle = (label: string) => {
    setOpenTools(prev =>
      prev.includes(label) ? prev.filter(l => l !== label) : [...prev, label]
    );
  };

  return (
    <aside className="glass-sidebar w-[270px] shrink-0 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 h-16 flex items-center gap-2.5 border-b border-[rgba(255,255,255,0.06)]">
        <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#0099ff] shadow-[0_2px_8px_rgba(0,153,255,0.3)]">
          <span className="text-white text-xs font-bold">D</span>
        </div>
        <span className="text-[15px] font-semibold tracking-tight text-[#f7f8f8]">DropScope</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 px-2.5 space-y-1 overflow-y-auto">
        {/* Overview */}
        <Link
          href="/dashboard"
          className={`flex items-center gap-2.5 h-9 px-3 rounded-lg text-[13px] font-medium transition-all duration-200 ${
            pathname === "/dashboard"
              ? "bg-[rgba(0,153,255,0.08)] text-[#0099ff] shadow-[inset_0_0_0_1px_rgba(0,153,255,0.12)]"
              : "text-[#8a8f98] hover:text-[#d0d6e0] hover:bg-[rgba(255,255,255,0.03)]"
          }`}
        >
          <LayoutDashboard size={16} />
          Overview
        </Link>

        {/* Separator */}
        <div className="h-px bg-[rgba(255,255,255,0.04)] my-2" />

        {/* Tool groups */}
        {tools.map((tool) => {
          const isActive = pathname.startsWith(tool.href);
          const isOpen = openTools.includes(tool.label);

          return (
            <div key={tool.label} className="space-y-0.5">
              {/* Tool header — tinted bg + colored left bar + colored icon */}
              <div
                className="rounded-lg overflow-hidden transition-all duration-200"
                style={{
                  background: `${tool.color}08`,
                  borderLeft: `2px solid ${tool.color}${isActive ? "80" : "30"}`,
                }}
              >
                <div className="flex items-center">
                  <Link
                    href={tool.href}
                    className="flex-1 flex items-center gap-2.5 h-9 pl-3 pr-1 text-[13px] font-semibold text-[#d0d6e0] hover:text-[#f7f8f8] transition-colors"
                  >
                    <tool.icon
                      size={16}
                      style={{ color: tool.color }}
                      fill={isActive ? `${tool.color}30` : "none"}
                      strokeWidth={isActive ? 2.5 : 2}
                    />
                    {tool.label}
                  </Link>
                  <button
                    onClick={() => toggle(tool.label)}
                    className="w-7 h-7 flex items-center justify-center rounded-md hover:bg-[rgba(255,255,255,0.06)] transition-all cursor-pointer mr-1"
                  >
                    <ChevronDown
                      size={13}
                      className={`text-[#555555] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              </div>

              {/* Dropdown sub-items */}
              <div
                className="overflow-hidden transition-all duration-200"
                style={{
                  maxHeight: isOpen ? `${tool.items.length * 36}px` : "0px",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="ml-5 pl-3 border-l border-[rgba(255,255,255,0.06)] space-y-0.5 py-0.5">
                  {tool.items.map((item) => {
                    const itemActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-2 h-8 px-2.5 rounded-md text-[12px] transition-all duration-150 ${
                          itemActive
                            ? "font-medium text-[#f7f8f8] bg-[rgba(255,255,255,0.06)]"
                            : "text-[#8a8f98] hover:text-[#d0d6e0] hover:bg-[rgba(255,255,255,0.03)]"
                        }`}
                        style={itemActive ? { borderLeft: `2px solid ${tool.color}`, marginLeft: "-1px", paddingLeft: "9px" } : undefined}
                      >
                        <item.icon size={13} className={itemActive ? "text-[#d0d6e0]" : "text-[#555555]"} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom: Online status */}
      <div className="px-4 py-3 border-t border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-2">
          <span className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-[#10b981] fv-pulse-dot" />
          </span>
          <span className="text-[11px] text-[#555555]">All systems operational</span>
        </div>
      </div>
    </aside>
  );
}
