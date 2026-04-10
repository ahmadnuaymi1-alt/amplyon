"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Plus, Store, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StoreCard } from "@/components/shopify/store-card";
import { ConnectStoreDialog } from "@/components/shopify/connect-store-dialog";

interface ShopifyStoreData {
  id: string;
  shopDomain: string;
  isActive: boolean;
  installedAt: string;
  lastSyncAt: string | null;
}

async function fetchStores(): Promise<ShopifyStoreData[]> {
  const res = await fetch("/api/shopify/stores");
  if (!res.ok) {
    throw new Error("Failed to fetch stores");
  }
  const data = await res.json();
  return data.stores;
}

export default function SettingsStoresPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const queryClient = useQueryClient();

  const {
    data: stores,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["shopify-stores"],
    queryFn: fetchStores,
  });

  async function handleVerify(storeId: string) {
    const res = await fetch("/api/shopify/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeId }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error ?? "Verification failed");
    }

    queryClient.invalidateQueries({ queryKey: ["shopify-stores"] });
  }

  async function handleDisconnect(storeId: string) {
    const res = await fetch("/api/shopify/disconnect", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ storeId }),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error ?? "Disconnect failed");
    }

    queryClient.invalidateQueries({ queryKey: ["shopify-stores"] });
  }

  function handleConnectSuccess() {
    queryClient.invalidateQueries({ queryKey: ["shopify-stores"] });
  }

  return (
    <motion.div
      className="w-full space-y-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-[32px] font-semibold tracking-tight text-foreground"
            style={{ letterSpacing: "-0.5px" }}
          >
            Connected Stores
          </h1>
          <p className="text-[15px] text-muted-foreground mt-1">
            Manage Shopify store connections across all tools
          </p>
        </div>
        <Button
          onClick={() => setDialogOpen(true)}
          className="fv-btn-primary px-5 h-9 rounded-xl text-[13px] font-medium"
        >
          <Plus size={16} />
          Connect Store
        </Button>
      </div>

      {/* Store list */}
      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 size={24} className="animate-spin text-[#555]" />
        </div>
      ) : error ? (
        <div className="glass-static p-8 text-center">
          <p className="text-[14px] text-[#ef4444]">
            Failed to load stores. Please try again.
          </p>
        </div>
      ) : stores && stores.length > 0 ? (
        <div className="space-y-4">
          {stores.map((store) => (
            <StoreCard
              key={store.id}
              store={store}
              onVerify={handleVerify}
              onDisconnect={handleDisconnect}
            />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="glass-static p-12 text-center"
        >
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[rgba(0,153,255,0.08)] mx-auto mb-4">
            <Store size={24} className="text-[#0099ff]" />
          </div>
          <h3 className="text-[16px] font-semibold text-[#f7f8f8] mb-2">
            No stores connected
          </h3>
          <p className="text-[13px] text-[#8a8f98] max-w-sm mx-auto mb-6">
            Connect your Shopify store using a Custom App access token to start
            tracking conversions and managing products.
          </p>
          <Button
            onClick={() => setDialogOpen(true)}
            className="fv-btn-primary px-5 h-9 rounded-xl text-[13px] font-medium"
          >
            <Plus size={16} />
            Connect Your First Store
          </Button>
        </motion.div>
      )}

      {/* Connect dialog */}
      <ConnectStoreDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSuccess={handleConnectSuccess}
      />
    </motion.div>
  );
}
