import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer
      className="border-t px-6 py-12"
      style={{ borderColor: "var(--marketing-border, rgba(255,255,255,0.06))" }}
    >
      <div className="mx-auto max-w-6xl flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span
            className="font-semibold text-lg tracking-tight"
            style={{ color: "var(--marketing-text, #f7f8f8)" }}
          >
            Amplyon
          </span>
          <span
            className="text-sm"
            style={{ color: "var(--marketing-text-muted, #707078)" }}
          >
            Server-side conversion tracking for e-commerce
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-sm transition-colors"
              style={{ color: "var(--marketing-text-muted, #8a8f98)" }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-sm transition-colors"
              style={{ color: "var(--marketing-text-muted, #8a8f98)" }}
            >
              Terms of Service
            </Link>
          </div>
          <span
            className="text-sm"
            style={{ color: "var(--marketing-text-muted, #707078)" }}
          >
            info@amplyon.io
          </span>
        </div>
      </div>

      <div
        className="mx-auto max-w-6xl mt-8 pt-6 border-t"
        style={{ borderColor: "var(--marketing-border, rgba(255,255,255,0.04))" }}
      >
        <span
          className="text-xs"
          style={{ color: "var(--marketing-text-muted, #555555)" }}
        >
          &copy; {new Date().getFullYear()} Amplyon. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
