"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Store, CheckCircle2, XCircle, RefreshCw, Loader2, Unplug } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StoreCardProps {
  store: {
    id: string;
    shopDomain: string;
    isActive: boolean;
    installedAt: string;
    lastSyncAt: string | null;
  };
  onVerify: (storeId: string) => Promise<void>;
  onDisconnect: (storeId: string) => Promise<void>;
}

function formatRelativeTime(dateStr: string | null): string {
  if (!dateStr) return "Never";
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs} hr${diffHrs > 1 ? "s" : ""} ago`;
  const diffDays = Math.floor(diffHrs / 24);
  return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
}

export function StoreCard({ store, onVerify, onDisconnect }: StoreCardProps) {
  const [verifying, setVerifying] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);

  async function handleVerify() {
    setVerifying(true);
    try {
      await onVerify(store.id);
    } finally {
      setVerifying(false);
    }
  }

  async function handleDisconnect() {
    setDisconnecting(true);
    try {
      await onDisconnect(store.id);
    } finally {
      setDisconnecting(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="glass-static p-6"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[rgba(0,153,255,0.08)]">
          <Store size={20} className="text-[#0099ff]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-semibold text-[#f7f8f8] truncate">
            {store.shopDomain}
          </h3>
          <p className="text-[12px] text-[#555] mt-0.5">
            Connected {formatRelativeTime(store.installedAt)}
          </p>
        </div>
        {store.isActive ? (
          <span className="fv-badge fv-badge-healthy">
            <CheckCircle2 size={12} />
            Active
          </span>
        ) : (
          <span className="fv-badge fv-badge-critical">
            <XCircle size={12} />
            Inactive
          </span>
        )}
      </div>

      <div className="text-[12px] text-[#8a8f98] mb-4">
        Last verified: {formatRelativeTime(store.lastSyncAt)}
      </div>

      <div className="border-t border-[rgba(255,255,255,0.06)] pt-4 flex gap-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleVerify}
          disabled={verifying}
          className="text-[13px] gap-1.5"
        >
          {verifying ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <RefreshCw size={14} />
          )}
          Verify
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDisconnect}
          disabled={disconnecting}
          className="text-[13px] gap-1.5 text-[#ef4444] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.08)]"
        >
          {disconnecting ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Unplug size={14} />
          )}
          Disconnect
        </Button>
      </div>
    </motion.div>
  );
}
