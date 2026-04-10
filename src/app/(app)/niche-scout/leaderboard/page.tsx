"use client";

import { TrendingUp, TrendingDown, Eye } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.niche;

const niches = [
  { rank: 1, name: "Pendant Lights", score: 92, competition: "Low", trend: "up", volume: "74,200" },
  { rank: 2, name: "Ergonomic Chairs", score: 88, competition: "Med", trend: "up", volume: "61,800" },
  { rank: 3, name: "Phone Cases", score: 85, competition: "High", trend: "up", volume: "201,000" },
  { rank: 4, name: "Garden Solar Lights", score: 82, competition: "Low", trend: "up", volume: "48,300" },
  { rank: 5, name: "Velvet Curtains", score: 79, competition: "Low", trend: "down", volume: "33,500" },
  { rank: 6, name: "Ceramic Planters", score: 76, competition: "Med", trend: "up", volume: "29,100" },
  { rank: 7, name: "Wall Art Prints", score: 74, competition: "Med", trend: "up", volume: "52,700" },
  { rank: 8, name: "Yoga Mats", score: 72, competition: "High", trend: "down", volume: "89,400" },
  { rank: 9, name: "Desk Organizers", score: 70, competition: "Low", trend: "up", volume: "21,600" },
  { rank: 10, name: "Pet Beds", score: 68, competition: "Med", trend: "down", volume: "44,200" },
  { rank: 11, name: "Kitchen Scales", score: 65, competition: "Low", trend: "up", volume: "18,900" },
  { rank: 12, name: "Laptop Stands", score: 63, competition: "Med", trend: "up", volume: "27,300" },
];

const competitionColor: Record<string, string> = {
  Low: "#10b981",
  Med: "#f59e0b",
  High: "#ef4444",
};

export default function LeaderboardPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Niche Leaderboard
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Top performing niches ranked by potential</p>
      </div>

      {/* Full-width table */}
      <div className="glass-static overflow-hidden">
        <div className="px-6 py-6">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.06)]">
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3 w-16">Rank</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Niche Name</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3 w-64">Score</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Competition</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Trend</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3">Monthly Volume</th>
                <th className="text-left text-[14px] font-semibold text-muted-foreground pb-3"></th>
              </tr>
            </thead>
            <tbody>
              {niches.map((niche) => (
                <tr key={niche.rank} className="border-b border-[rgba(255,255,255,0.06)] last:border-0 fv-row-hover">
                  <td className="py-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[14px]"
                      style={{
                        color: niche.rank <= 3 ? TOOL_COLOR : "var(--muted-foreground)",
                        backgroundColor: niche.rank <= 3 ? `${TOOL_COLOR}12` : "rgba(255,255,255,0.05)",
                      }}
                    >
                      #{niche.rank}
                    </div>
                  </td>
                  <td className="py-3 text-[14px] font-semibold text-foreground">{niche.name}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-4 rounded-full bg-[rgba(255,255,255,0.06)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${niche.score}%`, backgroundColor: TOOL_COLOR }}
                        />
                      </div>
                      <span className="text-[13px] font-mono font-semibold text-foreground w-8 text-right">{niche.score}</span>
                    </div>
                  </td>
                  <td className="py-3">
                    <span
                      className="text-[13px] font-medium px-3 py-1 rounded-lg"
                      style={{
                        color: competitionColor[niche.competition],
                        backgroundColor: `${competitionColor[niche.competition]}12`,
                      }}
                    >
                      {niche.competition}
                    </span>
                  </td>
                  <td className="py-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: niche.trend === "up" ? "#10b98112" : "#ef444412",
                      }}
                    >
                      {niche.trend === "up" ? (
                        <TrendingUp size={18} style={{ color: "#10b981" }} />
                      ) : (
                        <TrendingDown size={18} style={{ color: "#ef4444" }} />
                      )}
                    </div>
                  </td>
                  <td className="py-3 text-[14px] text-muted-foreground font-mono">{niche.volume}</td>
                  <td className="py-3">
                    <button className="w-10 h-10 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all inline-flex items-center justify-center">
                      <Eye size={16} className="text-muted-foreground" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
