"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  Plug,
  Unplug,
  Loader2,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type ConnectionStatus = "connected" | "not_connected" | "error";

interface PlatformConnectionCardProps {
  platformName: string;
  icon: LucideIcon;
  iconColor: string;
  iconBgColor: string;
  status: ConnectionStatus;
  accountId?: string;
  lastVerified?: string;
  disabledReason?: string;
  onConnect?: () => void;
  onDisconnect?: () => void;
  onVerify?: () => Promise<void>;
}

function StatusBadge({ status }: { status: ConnectionStatus }) {
  switch (status) {
    case "connected":
      return (
        <span className="fv-badge fv-badge-healthy">
          <CheckCircle2 size={12} />
          Connected
        </span>
      );
    case "error":
      return (
        <span className="fv-badge fv-badge-critical">
          <AlertTriangle size={12} />
          Error
        </span>
      );
    case "not_connected":
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-medium bg-[rgba(255,255,255,0.04)] text-[#8a8f98] border border-[rgba(255,255,255,0.06)]">
          <XCircle size={12} />
          Not Connected
        </span>
      );
  }
}

function formatRelativeTime(dateStr: string | undefined): string {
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

export function PlatformConnectionCard({
  platformName,
  icon: Icon,
  iconColor,
  iconBgColor,
  status,
  accountId,
  lastVerified,
  disabledReason,
  onConnect,
  onDisconnect,
  onVerify,
}: PlatformConnectionCardProps) {
  const [verifying, setVerifying] = useState(false);

  async function handleVerify() {
    if (!onVerify) return;
    setVerifying(true);
    try {
      await onVerify();
    } finally {
      setVerifying(false);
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
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: iconBgColor }}
        >
          <Icon size={20} style={{ color: iconColor }} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-semibold text-[#f7f8f8]">
            {platformName}
          </h3>
          {accountId && (
            <p className="text-[12px] text-[#8a8f98] mt-0.5 font-mono truncate">
              {accountId}
            </p>
          )}
        </div>
        <StatusBadge status={status} />
      </div>

      {status === "connected" && lastVerified && (
        <div className="text-[12px] text-[#8a8f98] mb-4">
          Last verified: {formatRelativeTime(lastVerified)}
        </div>
      )}

      {status === "error" && (
        <div className="text-[12px] text-[#ef4444] mb-4">
          Connection error. Please reconnect your account.
        </div>
      )}

      <div className="border-t border-[rgba(255,255,255,0.06)] pt-4 flex gap-3">
        {status === "connected" ? (
          <>
            {onVerify && (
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
            )}
            {onDisconnect && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onDisconnect}
                className="text-[13px] gap-1.5 text-[#ef4444] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.08)]"
              >
                <Unplug size={14} />
                Disconnect
              </Button>
            )}
          </>
        ) : (
          <Button
            variant="ghost"
            size="sm"
            onClick={onConnect}
            disabled={!!disabledReason}
            className="text-[13px] gap-1.5"
            title={disabledReason}
          >
            {status === "error" ? (
              <>
                <RefreshCw size={14} />
                Reconnect
              </>
            ) : (
              <>
                <Plug size={14} />
                Connect
              </>
            )}
          </Button>
        )}
      </div>

      {disabledReason && status === "not_connected" && (
        <p className="text-[11px] text-[#555] mt-2">{disabledReason}</p>
      )}
    </motion.div>
  );
}
