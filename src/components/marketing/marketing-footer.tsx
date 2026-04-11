import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-12">
      <div className="mx-auto max-w-6xl flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-[#f7f8f8] font-semibold text-lg tracking-tight">
            Amplyon
          </span>
          <span className="text-[#707078] text-sm">
            Server-side conversion tracking for e-commerce
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-[#8a8f98] text-sm hover:text-[#f7f8f8] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-[#8a8f98] text-sm hover:text-[#f7f8f8] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
          <span className="text-[#707078] text-sm">
            info@amplyon.io
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl mt-8 pt-6 border-t border-white/[0.04]">
        <span className="text-[#555555] text-xs">
          &copy; {new Date().getFullYear()} Amplyon. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
