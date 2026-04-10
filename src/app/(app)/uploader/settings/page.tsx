"use client";

import { Store, CheckCircle2, Star, Shield } from "lucide-react";
import { TOOL_COLORS } from "@/lib/tool-colors";
import { PreviewBanner } from "@/components/preview-banner";

const TOOL_COLOR = TOOL_COLORS.uploader;

const stores = [
  {
    url: "my-fashion-store.myshopify.com",
    status: "connected",
    isDefault: true,
    scopes: ["read_products", "write_products", "read_inventory", "write_inventory"],
    lastVerified: "10 min ago",
  },
  {
    url: "home-decor-uk.myshopify.com",
    status: "connected",
    isDefault: false,
    scopes: ["read_products", "write_products", "read_inventory"],
    lastVerified: "2 hrs ago",
  },
];

export default function UploaderSettingsPage() {
  return (
    <div className="w-full space-y-8">
      <PreviewBanner toolColor={TOOL_COLOR} />
      {/* Header */}
      <div>
        <h1 className="text-[32px] font-semibold tracking-tight text-foreground" style={{ letterSpacing: "-0.5px" }}>
          Store Connections
        </h1>
        <p className="text-[15px] text-muted-foreground mt-1">Manage your Shopify store connections</p>
      </div>

      {/* Store cards */}
      <div className="space-y-5">
        {stores.map((store) => (
          <div key={store.url} className="glass p-6">
            <div className="flex items-center gap-4 mb-5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${TOOL_COLOR}12` }}
              >
                <Store size={22} style={{ color: TOOL_COLOR }} />
              </div>
              <h3 className="text-[18px] font-semibold text-foreground">{store.url}</h3>
              <span className="fv-badge fv-badge-healthy text-[13px] font-medium px-3 py-1 rounded-lg inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} />
                {store.status}
              </span>
              {store.isDefault && (
                <span
                  className="text-[13px] font-medium px-3 py-1 rounded-lg inline-flex items-center gap-1.5"
                  style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}12` }}
                >
                  <Star size={14} />
                  Default
                </span>
              )}
            </div>

            <div className="mb-4">
              <span className="text-[12px] font-semibold text-muted-foreground uppercase tracking-wider">Scopes</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {store.scopes.map((scope) => (
                  <span
                    key={scope}
                    className="text-[12px] font-mono px-3 py-1 rounded-lg inline-flex items-center gap-1.5"
                    style={{ color: TOOL_COLOR, backgroundColor: `${TOOL_COLOR}08` }}
                  >
                    <Shield size={12} />
                    {scope}
                  </span>
                ))}
              </div>
            </div>

            <div className="text-[13px] text-muted-foreground mb-4">
              Last verified: {store.lastVerified}
            </div>

            <div className="border-t border-[rgba(255,255,255,0.06)] pt-4 flex gap-3">
              <button className="px-4 py-2 rounded-xl text-[13px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all">
                Verify
              </button>
              {!store.isDefault && (
                <button className="px-4 py-2 rounded-xl text-[13px] font-medium border border-[rgba(255,255,255,0.06)] text-foreground bg-[rgba(255,255,255,0.06)] hover:scale-[1.02] transition-all">
                  Set Default
                </button>
              )}
              <button className="px-4 py-2 rounded-xl text-[13px] font-medium text-red-500 bg-red-500/8 border border-red-500/20 hover:scale-[1.02] transition-all">
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
