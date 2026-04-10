"use client";

import { Search } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.niche;

const niches = [
  { name: "Pendant Lights", products: 1247, stores: 89, competition: "Low", topType: "Brass Pendant" },
  { name: "Ergonomic Chairs", products: 834, stores: 156, competition: "Medium", topType: "Mesh Office Chair" },
  { name: "Phone Cases", products: 4521, stores: 342, competition: "High", topType: "iPhone 16 Case" },
  { name: "Garden Solar Lights", products: 672, stores: 64, competition: "Low", topType: "Path Light Pack" },
  { name: "Velvet Curtains", products: 418, stores: 47, competition: "Low", topType: "Blackout Velvet" },
  { name: "Ceramic Planters", products: 953, stores: 112, competition: "Medium", topType: "Indoor Planter Set" },
  { name: "Wall Art Prints", products: 2104, stores: 198, competition: "Medium", topType: "Abstract Canvas" },
  { name: "Yoga Mats", products: 567, stores: 201, competition: "High", topType: "Premium 6mm Mat" },
  { name: "Desk Organizers", products: 389, stores: 53, competition: "Low", topType: "Bamboo Organizer" },
];

const competitionColor: Record<string, string> = {
  Low: "#10b981",
  Medium: "#f59e0b",
  High: "#ef4444",
};

const competitionWidth: Record<string, string> = {
  Low: "25%",
  Medium: "55%",
  High: "85%",
};

export default function AtlasPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Niche Atlas
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Explore the niche catalog</p>
      </div>

      {/* Search */}
      <div className="relative w-full">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Search niches..."
          className="fv-input w-full h-14 text-[16px] text-foreground pl-12 pr-4 outline-none"
        />
      </div>

      {/* Niche cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {niches.map((niche) => (
          <div key={niche.name} className="glass p-6 cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[20px] font-semibold text-foreground">{niche.name}</h3>
              <span
                className="text-[13px] font-medium px-3 py-1 rounded-lg"
                style={{
                  color: competitionColor[niche.competition],
                  backgroundColor: `${competitionColor[niche.competition]}12`,
                }}
              >
                {niche.competition}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-6 mb-4">
              <div>
                <span className="text-[13px] text-muted-foreground">Products</span>
                <div className="text-[20px] font-bold text-foreground">{niche.products.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-[13px] text-muted-foreground">Stores</span>
                <div className="text-[20px] font-bold text-foreground">{niche.stores}</div>
              </div>
              <div className="col-span-2">
                <span className="text-[13px] text-muted-foreground">Top Product</span>
                <div className="text-[15px] font-medium text-foreground truncate">{niche.topType}</div>
              </div>
            </div>

            {/* Competition bar */}
            <div>
              <div className="flex items-center justify-between text-[13px] mb-1.5">
                <span className="text-muted-foreground">Competition</span>
                <span className="font-semibold" style={{ color: competitionColor[niche.competition] }}>
                  {niche.competition}
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: competitionWidth[niche.competition],
                    backgroundColor: competitionColor[niche.competition],
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
