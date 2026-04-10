"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2, Store, AlertCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ConnectStoreDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

const REQUIRED_SCOPES = [
  "read_orders",
  "read_all_orders",
  "read_customers",
  "read_customer_events",
  "write_pixels",
  "read_products",
  "write_products",
  "write_inventory",
  "read_inventory",
];

export function ConnectStoreDialog({
  open,
  onOpenChange,
  onSuccess,
}: ConnectStoreDialogProps) {
  const [shopDomain, setShopDomain] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setShopDomain("");
    setAccessToken("");
    setError(null);
    setLoading(false);
  }

  function handleClose() {
    if (!loading) {
      resetForm();
      onOpenChange(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Normalize domain
    let domain = shopDomain.trim().toLowerCase();
    if (!domain.endsWith(".myshopify.com")) {
      domain = `${domain}.myshopify.com`;
    }

    try {
      const res = await fetch("/api/shopify/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopDomain: domain,
          accessToken: accessToken.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Failed to connect store");
        setLoading(false);
        return;
      }

      resetForm();
      onOpenChange(false);
      onSuccess();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal keepMounted>
            <Dialog.Backdrop
              render={
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                />
              }
            />
            <Dialog.Popup
              render={
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4"
                />
              }
            >
              <div className="w-full max-w-lg rounded-2xl bg-[#0c0c0c] border border-[rgba(255,255,255,0.08)] shadow-[0_24px_64px_rgba(0,0,0,0.6)] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-[rgba(255,255,255,0.06)]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[rgba(0,153,255,0.1)]">
                      <Store size={18} className="text-[#0099ff]" />
                    </div>
                    <Dialog.Title className="text-[16px] font-semibold text-[#f7f8f8]">
                      Connect Shopify Store
                    </Dialog.Title>
                  </div>
                  <button
                    onClick={handleClose}
                    disabled={loading}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#555] hover:text-[#f7f8f8] hover:bg-[rgba(255,255,255,0.06)] transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
                  {/* Instructions */}
                  <div className="rounded-xl bg-[rgba(0,153,255,0.06)] border border-[rgba(0,153,255,0.12)] p-4">
                    <div className="flex items-start gap-2.5">
                      <Info size={16} className="text-[#0099ff] mt-0.5 shrink-0" />
                      <div className="space-y-2">
                        <p className="text-[13px] font-medium text-[#f7f8f8]">
                          How to get your access token
                        </p>
                        <ol className="text-[12px] text-[#8a8f98] space-y-1 list-decimal pl-4">
                          <li>Go to your Shopify Admin</li>
                          <li>Settings &rarr; Apps and sales channels &rarr; Develop apps</li>
                          <li>Create an app (or select existing)</li>
                          <li>Configure Admin API scopes (see required list below)</li>
                          <li>Install the app</li>
                          <li>Copy the Admin API access token</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  {/* Required scopes */}
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#555] mb-2">
                      Required API scopes
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {REQUIRED_SCOPES.map((scope) => (
                        <span
                          key={scope}
                          className="text-[11px] font-medium text-[#8a8f98] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.06)] rounded-md px-2 py-0.5"
                        >
                          {scope}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Store URL */}
                  <div className="space-y-2">
                    <label
                      htmlFor="shop-domain"
                      className="block text-xs font-medium text-[#8a8f98]"
                    >
                      Store URL
                    </label>
                    <div className="relative">
                      <Input
                        id="shop-domain"
                        type="text"
                        placeholder="your-store"
                        value={shopDomain}
                        onChange={(e) => setShopDomain(e.target.value)}
                        required
                        disabled={loading}
                        className="h-10 pr-[130px] rounded-lg border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] text-[#f7f8f8] placeholder:text-[#555] focus-visible:border-[#0099ff] focus-visible:ring-[#0099ff]/20"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[13px] text-[#555] select-none pointer-events-none">
                        .myshopify.com
                      </span>
                    </div>
                  </div>

                  {/* Access Token */}
                  <div className="space-y-2">
                    <label
                      htmlFor="access-token"
                      className="block text-xs font-medium text-[#8a8f98]"
                    >
                      Admin API Access Token
                    </label>
                    <Input
                      id="access-token"
                      type="password"
                      placeholder="shpat_..."
                      value={accessToken}
                      onChange={(e) => setAccessToken(e.target.value)}
                      required
                      disabled={loading}
                      autoComplete="off"
                      className="h-10 rounded-lg border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] text-[#f7f8f8] placeholder:text-[#555] focus-visible:border-[#0099ff] focus-visible:ring-[#0099ff]/20 font-mono text-[13px]"
                    />
                    <p className="text-[11px] text-[#555]">
                      Starts with shpat_ — only shown once when you install the app
                    </p>
                  </div>

                  {/* Error */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-2 rounded-lg bg-[rgba(239,68,68,0.08)] border border-[rgba(239,68,68,0.15)] p-3"
                    >
                      <AlertCircle size={14} className="text-[#ef4444] mt-0.5 shrink-0" />
                      <p className="text-[13px] text-[#ef4444]">{error}</p>
                    </motion.div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-end gap-3 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={handleClose}
                      disabled={loading}
                      className="text-[13px]"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading || !shopDomain.trim() || !accessToken.trim()}
                      className="fv-btn-primary px-5 h-9 rounded-lg text-[13px] font-medium"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          Connecting...
                        </>
                      ) : (
                        "Connect Store"
                      )}
                    </Button>
                  </div>
                </form>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
