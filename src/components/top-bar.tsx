"use client";

import { useState } from "react";
import { Bell, Search, Globe, ChevronDown, Settings, CreditCard, Store, LogOut, User } from "lucide-react";

export function TopBar() {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <header className="glass-topbar h-16 flex items-center px-8 shrink-0 sticky top-0 z-40">
      {/* Left spacer */}
      <div className="flex-1" />

      {/* Centered search */}
      <div className="flex-1 flex justify-center max-w-2xl mx-auto">
        <div className="flex items-center gap-2.5 px-4 py-2.5 w-full rounded-xl bg-[#0c0c0c] border border-[rgba(255,255,255,0.08)] focus-within:border-[#0099ff] focus-within:shadow-[0_0_0_3px_rgba(0,153,255,0.15)] transition-all">
          <Search size={16} className="text-[#555555] shrink-0" />
          <input
            type="text"
            placeholder="Search stores, products, niches..."
            className="bg-transparent text-[14px] text-[#f7f8f8] placeholder:text-[#555555] outline-none w-full"
          />
          <kbd className="hidden sm:inline-flex items-center text-[10px] text-[#555555] bg-[rgba(255,255,255,0.06)] px-1.5 py-0.5 rounded font-mono">/</kbd>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex-1 flex items-center justify-end gap-3">
        {/* Language */}
        <button className="flex items-center gap-1.5 h-9 px-3 rounded-lg text-[13px] text-[#8a8f98] hover:text-[#f7f8f8] hover:bg-[rgba(255,255,255,0.04)] transition-all cursor-pointer">
          <Globe size={15} />
          <span>EN</span>
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-lg flex items-center justify-center hover:bg-[rgba(255,255,255,0.04)] transition-all cursor-pointer">
          <Bell size={17} className="text-[#8a8f98]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#f43f5e] fv-pulse-dot" />
        </button>

        {/* Account dropdown */}
        <div className="relative">
          <button
            onClick={() => setAccountOpen(!accountOpen)}
            className="flex items-center gap-2.5 h-9 px-2 rounded-lg hover:bg-[rgba(255,255,255,0.04)] transition-all cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0099ff] to-[#0066cc] flex items-center justify-center shadow-[0_2px_8px_rgba(0,153,255,0.25)]">
              <span className="text-white text-[12px] font-bold">AN</span>
            </div>
            <ChevronDown size={13} className={`text-[#555555] transition-transform duration-200 ${accountOpen ? "rotate-180" : ""}`} />
          </button>

          {accountOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setAccountOpen(false)} />
              <div className="absolute right-0 top-12 w-60 solid-panel rounded-xl p-1.5 z-50">
                <div className="px-3 py-3 border-b border-[rgba(255,255,255,0.06)] mb-1">
                  <div className="text-[14px] font-medium text-[#f7f8f8]">Ahmad N.</div>
                  <div className="text-[12px] text-[#555555]">ahmad@dropscope.io</div>
                </div>
                {[
                  { label: "Account", icon: User, href: "#" },
                  { label: "Connected Stores", icon: Store, href: "/settings/stores" },
                  { label: "Billing", icon: CreditCard, href: "/settings/billing" },
                  { label: "Settings", icon: Settings, href: "#" },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] text-[#8a8f98] hover:text-[#f7f8f8] hover:bg-[rgba(255,255,255,0.04)] transition-all"
                    onClick={() => setAccountOpen(false)}
                  >
                    <item.icon size={15} />
                    {item.label}
                  </a>
                ))}
                <div className="border-t border-[rgba(255,255,255,0.06)] mt-1 pt-1">
                  <button className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] text-[#f43f5e] hover:bg-[rgba(244,63,94,0.06)] transition-all w-full cursor-pointer">
                    <LogOut size={15} />
                    Sign out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
