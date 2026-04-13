import Link from "next/link";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { MarketingFooter } from "@/components/marketing/marketing-footer";

export const metadata = {
  title: "Pricing - Amplyon",
  description: "Simple, order-based pricing for server-side conversion tracking.",
};

type Tier = {
  name: string;
  price: string;
  priceSuffix?: string;
  tagline: string;
  target: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
};

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$29",
    priceSuffix: "/mo",
    tagline: "Up to 500 orders/month",
    target: "Early-stage stores",
    features: [
      "Server-side conversion tracking",
      "Google Ads Enhanced Conversions",
      "Hashed PII (SHA-256, E.164)",
      "Conversion deduplication by order ID",
      "Email support",
    ],
    cta: { label: "Join waitlist", href: "/#waitlist" },
  },
  {
    name: "Growth",
    price: "$79",
    priceSuffix: "/mo",
    tagline: "Up to 2,500 orders/month",
    target: "Scaling stores",
    features: [
      "Everything in Starter",
      "Priority webhook processing",
      "Conversion match quality reporting",
      "Refund & adjustment uploads",
      "Priority email support",
    ],
    cta: { label: "Join waitlist", href: "/#waitlist" },
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$199",
    priceSuffix: "/mo",
    tagline: "Up to 10,000 orders/month",
    target: "Established merchants",
    features: [
      "Everything in Growth",
      "Dedicated webhook infrastructure",
      "Advanced match quality diagnostics",
      "90-day event history export",
      "Slack support channel",
    ],
    cta: { label: "Join waitlist", href: "/#waitlist" },
  },
  {
    name: "Enterprise",
    price: "Custom",
    tagline: "10,000+ orders/month",
    target: "High-volume brands",
    features: [
      "Everything in Scale",
      "Custom SLA",
      "Dedicated account manager",
      "Custom data retention",
      "Onboarding assistance",
    ],
    cta: { label: "Contact us", href: "mailto:info@amplyon.io" },
  },
];

const coolBits: { title: string; body: string }[] = [
  {
    title: "No setup fees",
    body: "Install the Shopify app, connect Google Ads, start tracking within minutes.",
  },
  {
    title: "Cancel anytime",
    body: "Monthly billing, no lock-in, no cancellation fees.",
  },
  {
    title: "Launch Pricing",
    body: "Lock in early-access rates. Pricing may increase as we add features.",
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: "What counts as an order?",
    a: "Any paid Shopify order that triggers a conversion upload. Refunds and adjustments don't count against your limit.",
  },
  {
    q: "What happens if I exceed my plan limit?",
    a: "We'll send you a heads-up email at 80% usage. Overages are billed at a per-order rate; we won't cut off your tracking mid-month.",
  },
  {
    q: "Can I switch plans anytime?",
    a: "Yes. Upgrades apply immediately, downgrades apply at the next billing cycle.",
  },
  {
    q: "How is Google Ads connected?",
    a: "Through Google's official OAuth flow. You grant Amplyon scoped access to your own Google Ads account; we never pool data across merchants.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes -- 14 days on any paid plan. Cancel anytime during the trial, no charge.",
  },
];

export default function PricingPage() {
  return (
    <>
      <MarketingNav />
      <main className="relative px-6 pt-32 pb-24">
        <div className="mx-auto max-w-6xl">
          {/* HERO / TITLE */}
          <section className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8a8f98] mb-4">
              Early Access &mdash; Launch Pricing
            </p>
            <h1 className="fv-heading text-4xl sm:text-5xl text-[#f7f8f8] mb-4">
              Pay for what you track.
            </h1>
            <p className="text-[#8a8f98] text-base max-w-xl mx-auto">
              Simple, order-based pricing. Start on Starter, scale when you&apos;re ready.
            </p>
          </section>

          {/* PRICING TIERS */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col rounded-xl p-6 backdrop-blur-sm transition-colors ${
                  tier.highlighted
                    ? "border border-[#3B82F6]/60 bg-white/[0.04] hover:border-[#3B82F6]"
                    : "border border-white/10 bg-white/[0.02] hover:border-white/20"
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-6 rounded-full bg-[#3B82F6] px-3 py-1 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="fv-heading text-lg text-[#f7f8f8] mb-1">{tier.name}</h3>
                  <p className="text-xs text-[#8a8f98]">{tier.target}</p>
                </div>

                <div className="mb-4">
                  <span className="fv-heading text-3xl text-[#f7f8f8]">{tier.price}</span>
                  {tier.priceSuffix && (
                    <span className="text-sm text-[#8a8f98] ml-1">{tier.priceSuffix}</span>
                  )}
                </div>

                <p className="text-sm text-[#c0c4cc] mb-6">{tier.tagline}</p>

                <ul className="flex-1 space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-[#c0c4cc]">
                      <span aria-hidden className="mt-[2px] text-[#3B82F6]">&bull;</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.cta.href}
                  className={`block text-center rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                    tier.highlighted
                      ? "bg-[#3B82F6] text-white hover:bg-[#3B82F6]/90"
                      : "border border-white/10 text-[#f7f8f8] hover:border-white/30"
                  }`}
                >
                  {tier.cta.label}
                </Link>
              </div>
            ))}
          </section>

          {/* COOL BITS */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
            {coolBits.map((bit) => (
              <div
                key={bit.title}
                className="rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6"
              >
                <h3 className="fv-heading text-base text-[#f7f8f8] mb-2">{bit.title}</h3>
                <p className="text-sm text-[#8a8f98] leading-relaxed">{bit.body}</p>
              </div>
            ))}
          </section>

          {/* FAQ */}
          <section className="mb-24">
            <h2 className="fv-heading text-2xl text-[#f7f8f8] mb-8 text-center">
              Frequently asked questions
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6"
                >
                  <h3 className="fv-heading text-base text-[#f7f8f8] mb-2">{faq.q}</h3>
                  <p className="text-sm text-[#c0c4cc] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* BOTTOM CTA */}
          <section className="text-center">
            <p className="text-[#8a8f98] text-sm mb-6">
              Questions?{" "}
              <a
                href="mailto:info@amplyon.io"
                className="text-[#f7f8f8] hover:underline"
              >
                info@amplyon.io
              </a>
            </p>
            <Link
              href="/#waitlist"
              className="inline-block rounded-lg bg-[#3B82F6] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#3B82F6]/90"
            >
              Join the waitlist
            </Link>
          </section>
        </div>
      </main>
      <MarketingFooter />
    </>
  );
}
