"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store, CreditCard, Plug } from "lucide-react";

const settingsTabs = [
  { label: "Stores", href: "/settings/stores", icon: Store },
  { label: "Billing", href: "/settings/billing", icon: CreditCard },
  { label: "Connections", href: "/settings/api-keys", icon: Plug },
] as const;

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="w-full space-y-6">
      {/* Settings sub-navigation */}
      <nav className="flex gap-1 border-b border-[rgba(255,255,255,0.06)] pb-px">
        {settingsTabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`
                flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium rounded-t-lg
                transition-colors relative
                ${
                  isActive
                    ? "text-[#f7f8f8] bg-[rgba(255,255,255,0.04)]"
                    : "text-[#8a8f98] hover:text-[#c0c4cc] hover:bg-[rgba(255,255,255,0.02)]"
                }
              `}
            >
              <Icon size={15} />
              {tab.label}
              {isActive && (
                <span className="absolute bottom-[-1px] left-4 right-4 h-[2px] bg-[#6366f1] rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Tab content */}
      {children}
    </div>
  );
}
