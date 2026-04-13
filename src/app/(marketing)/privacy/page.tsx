import Link from "next/link";

export const metadata = {
  title: "Privacy Policy - Amplyon",
  description: "Amplyon privacy policy and data handling practices.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Nav */}
      <nav className="border-b border-white/[0.06] px-6 py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <Link href="/" className="text-[#f7f8f8] font-semibold text-lg tracking-tight">
            Amplyon
          </Link>
          <Link href="/" className="text-sm text-[#8a8f98] hover:text-[#f7f8f8] transition-colors">
            Back to Home
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="fv-heading text-3xl mb-2">Privacy Policy</h1>
        <p className="text-[#8a8f98] text-sm mb-12">Last updated: April 2026</p>

        <div className="space-y-10 text-[#c0c4cc] text-sm leading-relaxed">
          <section>
            <h2 className="fv-heading text-lg mb-4">1. Introduction</h2>
            <p>
              Amplyon (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) operates the Amplyon platform
              at amplyon.io. This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our services. By accessing or using Amplyon,
              you agree to the terms of this Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">2. Information We Collect</h2>

            <h3 className="fv-heading text-base mb-2 mt-6">Account Information</h3>
            <p>
              When you create an account, we collect your email address, full name, and password
              (stored as a secure hash). We may also collect your organization name and billing
              information.
            </p>

            <h3 className="fv-heading text-base mb-2 mt-6">E-Commerce Store Data</h3>
            <p>
              When you connect your online store, we access order data, product data, and customer
              information as authorized through OAuth. Customer personally identifiable
              information (PII) such as email addresses, phone numbers, and names is immediately
              hashed using SHA-256 before storage. We never store raw PII.
            </p>

            <h3 className="fv-heading text-base mb-2 mt-6">Ad Platform Data</h3>
            <p>
              When you connect advertising accounts (Google Ads), we access
              campaign performance data, conversion data, and ad spend information through their
              respective APIs. OAuth tokens for these platforms are encrypted using AES-256-GCM
              encryption at rest.
            </p>

            <h3 className="fv-heading text-base mb-2 mt-6">Google Ads API Data</h3>
            <p>
              Amplyon uses the Google Ads API to access and manage conversion tracking data on
              your behalf. We access campaign performance metrics, conversion data, and hashed user-provided
              data (email, phone, name, address) used for matching conversions to Google users via
              Enhanced Conversions, strictly for the purpose of providing our conversion tracking
              and analytics services. We do not use Google Ads API data for any purpose other than providing and
              improving our services to you. Our use of Google Ads API data adheres to the{" "}
              <span className="text-[#f7f8f8]">Google API Services User Data Policy</span>,
              including the Limited Use requirements.
            </p>

            <h3 className="fv-heading text-base mb-2 mt-6">Conversion Event Data</h3>
            <p>
              We process conversion events (such as purchases) to upload to your connected ad
              platforms. This data includes order values, click identifiers (such as gclid),
              and hashed customer identifiers. All PII within conversion events is hashed with
              SHA-256 prior to processing and transmission.
            </p>

            <h3 className="fv-heading text-base mb-2 mt-6">Usage Data</h3>
            <p>
              We automatically collect information about how you interact with our platform,
              including pages visited, features used, and timestamps.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">3. How We Handle PII</h2>
            <p>
              We take the handling of personally identifiable information extremely seriously.
              All customer PII (email addresses, phone numbers, names, and physical addresses)
              is normalized before hashing -- emails, names, and addresses are lowercased and
              trimmed; phone numbers are normalized to E.164 international format. All values are
              then hashed using SHA-256 immediately upon receipt.
              We never store raw PII in our database. Hashed PII is used solely for the purpose
              of conversion matching with advertising platforms.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">4. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>To provide, maintain, and improve our services</li>
              <li>To process and upload conversion events to your connected ad platforms</li>
              <li>To generate analytics, reports, and recommendations</li>
              <li>To process payments and manage your subscription</li>
              <li>To communicate with you about your account and our services</li>
              <li>To detect, prevent, and address technical issues and security threats</li>
            </ul>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">4.5 Google API Services Disclosure</h2>
            <p className="mb-4">
              Amplyon&apos;s use and transfer of information received from Google APIs will adhere
              to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f7f8f8] underline"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p className="mb-2">Specifically:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                We only use Google user data to provide and improve our conversion tracking and
                analytics services as visible in the application&apos;s user interface.
              </li>
              <li>
                We do not transfer Google user data to third parties except as necessary to provide
                and improve user-facing features, with user consent, for security purposes, or to
                comply with applicable law.
              </li>
              <li>
                We do not use Google user data for serving advertisements, including retargeting,
                personalized, or interest-based advertising.
              </li>
              <li>We do not sell Google user data to any third party.</li>
              <li>
                We do not use Google user data to develop or train generalized AI or machine
                learning models.
              </li>
              <li>
                Human access to Google user data is limited to cases where the user provides
                affirmative consent, it is necessary for security purposes, or it is required to
                comply with applicable law.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">5. Third-Party Services</h2>
            <p className="mb-4">We use the following third-party services to operate our platform:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="text-[#f7f8f8]">Supabase</span> -- Database hosting and
                authentication. Data is stored with row-level security policies ensuring tenant
                isolation.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Stripe</span> -- Payment processing. We do not
                store credit card information; it is handled entirely by Stripe.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Google Ads API</span> -- Conversion tracking
                and campaign performance data for users who connect their Google Ads accounts.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Vercel</span> -- Application hosting and
                deployment.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Upstash Redis</span> -- caching and queue
                infrastructure. Stores temporary click identifiers (such as gclid) and event
                deduplication keys. No PII.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Cloudflare</span> -- DNS, email routing, and
                edge network. No application data.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">6. Data Retention</h2>
            <p>
              Conversion event data and analytics data are retained for 90 days from the date
              of creation, after which they are automatically purged. Account information is
              retained for the duration of your active account. OAuth tokens are retained until
              you disconnect the associated platform or delete your account, at which point they
              are securely destroyed.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">7. Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your data. All OAuth
              tokens are encrypted using AES-256-GCM encryption at rest. All data in transit
              is protected by TLS. Database access is restricted through row-level security
              policies that ensure strict tenant isolation. All webhook payloads are verified
              using HMAC signatures. No PII is written to application logs.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">8. Cookies</h2>
            <p>
              We use first-party cookies only. Session cookies maintain your authenticated state.
              Our tracking script sets a first-party cookie to capture click identifiers (such
              as gclid) for the purpose of conversion attribution. We do not use third-party
              cookies or tracking technologies.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">9. Your Rights (GDPR / CCPA)</h2>
            <p className="mb-4">
              Depending on your jurisdiction, you may have the following rights regarding your
              personal data:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <span className="text-[#f7f8f8]">Right to Access</span> -- You may request a
                copy of the personal data we hold about you.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Right to Deletion</span> -- You may request
                that we delete your personal data. Upon account deletion, all associated data,
                including encrypted tokens and event data, is permanently removed.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Right to Portability</span> -- You may request
                your data in a machine-readable format.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Right to Rectification</span> -- You may
                request that we correct inaccurate personal data.
              </li>
              <li>
                <span className="text-[#f7f8f8]">Right to Opt Out of Sale</span> -- We do not
                sell personal data. If you are a California resident, you have the right to
                know that no sale of personal information occurs.
              </li>
            </ul>
            <p className="mt-4">
              To exercise any of these rights, contact us at{" "}
              <span className="text-[#f7f8f8]">info@amplyon.io</span>.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">10. Children&apos;s Privacy</h2>
            <p>
              Our services are not directed to individuals under the age of 18. We do not knowingly
              collect personal information from children.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              material changes by posting the updated policy on this page with a revised &quot;Last
              updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">12. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please
              contact us at{" "}
              <span className="text-[#f7f8f8]">info@amplyon.io</span>.
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] px-6 py-8">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <span className="text-[#8a8f98] text-sm">Amplyon &copy; 2026</span>
          <Link
            href="/terms"
            className="text-[#8a8f98] text-sm hover:text-[#f7f8f8] transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </footer>
    </div>
  );
}
