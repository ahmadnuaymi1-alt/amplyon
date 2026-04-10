import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/[0.06] px-6 py-10">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[#8a8f98] text-sm">
          Amplyon &copy; {new Date().getFullYear()}
        </span>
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
      </div>
    </footer>
  );
}
