import Link from "next/link";

export const metadata = {
  title: "Terms of Service - Amplyon",
  description: "Amplyon terms of service and user agreement.",
};

export default function TermsOfServicePage() {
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
        <h1 className="fv-heading text-3xl mb-2">Terms of Service</h1>
        <p className="text-[#8a8f98] text-sm mb-12">Last updated: April 2026</p>

        <div className="space-y-10 text-[#c0c4cc] text-sm leading-relaxed">
          <section>
            <h2 className="fv-heading text-lg mb-4">1. Agreement to Terms</h2>
            <p>
              By accessing or using Amplyon (&quot;the Service&quot;), operated by WA Stores LLC
              doing business as Amplyon (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), you
              agree to be bound by these
              Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not
              access or use the Service. These Terms apply to all visitors, users, and others who
              access or use the Service.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">2. Description of Service</h2>
            <p>
              Amplyon is a software-as-a-service (SaaS) platform that provides server-side
              conversion tracking, analytics, product management, and business intelligence tools
              for e-commerce merchants. The Service integrates with third-party platforms including
              e-commerce platforms and Google Ads through their official APIs on your behalf. The
              Service processes and transmits conversion data, campaign performance metrics, and
              related analytics data as authorized by you through platform connections.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">3. Account Registration</h2>
            <p>
              To use the Service, you must create an account and provide accurate, complete, and
              current information. You are responsible for safeguarding the password that you use
              to access the Service and for any activities or actions under your account. You must
              notify us immediately upon becoming aware of any breach of security or unauthorized
              use of your account.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">4. User Obligations</h2>
            <p className="mb-4">By using the Service, you agree to:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Use the Service only for lawful purposes and in accordance with these Terms
              </li>
              <li>
                Ensure that you have the legal authority to connect third-party accounts
                (online stores, ad platform accounts) to the Service
              </li>
              <li>
                Comply with all applicable laws and regulations, including data protection and
                privacy laws (GDPR, CCPA, and others)
              </li>
              <li>
                Maintain the accuracy of your account information and billing details
              </li>
              <li>
                Not attempt to gain unauthorized access to any portion of the Service, other
                accounts, or systems connected to the Service
              </li>
              <li>
                Not use the Service to transmit any malicious code, viruses, or harmful data
              </li>
              <li>
                Not resell, redistribute, or sublicense the Service without prior written consent
              </li>
            </ul>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">5. Billing and Payments</h2>
            <p>
              The Service operates on a subscription model with monthly billing. By subscribing
              to a paid plan, you authorize us to charge your designated payment method on a
              recurring basis. Subscription fees are billed in advance on a monthly basis and
              are non-refundable except as required by law. We reserve the right to change
              pricing with 30 days written notice. If you do not cancel your subscription before
              a price change takes effect, your continued use constitutes acceptance of the new
              pricing. You may cancel your subscription at any time. Cancellation takes effect at
              the end of the current billing period, and you will retain access until that period
              ends.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">6. Intellectual Property</h2>
            <p>
              The Service and its original content, features, and functionality are and will
              remain the exclusive property of WA Stores LLC and its licensors. The Service is
              protected by copyright, trademark, and other laws. You may not copy, modify,
              distribute, sell, or lease any part of the Service, nor may you reverse engineer
              or attempt to extract the source code of the software.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">7. Data Ownership</h2>
            <p>
              You retain all rights to your data. We do not claim ownership over any data you
              provide to or generate through the Service. We process your data solely to provide
              the Service as described in our Privacy Policy. Upon termination of your account,
              we will delete your data in accordance with our data retention policies.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">8. Third-Party Integrations</h2>
            <p>
              The Service integrates with third-party platforms (e-commerce platforms, Google Ads,
              and others). Your use of these integrations is subject to the respective terms of
              service and privacy policies of those platforms. We are not responsible for the
              availability, accuracy, or reliability of third-party services. Changes to
              third-party APIs or policies may affect the functionality of the Service, and we
              are not liable for any resulting disruption.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">9. Service Availability</h2>
            <p>
              We strive to maintain high availability of the Service but do not guarantee
              uninterrupted or error-free operation. We may perform scheduled maintenance
              with reasonable notice. We reserve the right to modify, suspend, or discontinue
              any aspect of the Service at any time with reasonable notice.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">10. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law, in no event shall WA Stores LLC,
              its directors, employees, partners, agents, suppliers, or affiliates be liable for
              any indirect, incidental, special, consequential, or punitive damages, including
              without limitation, loss of profits, data, use, goodwill, or other intangible
              losses, resulting from (a) your access to or use of or inability to access or use
              the Service; (b) any conduct or content of any third party on the Service; (c) any
              content obtained from the Service; or (d) unauthorized access, use, or alteration
              of your transmissions or content, whether based on warranty, contract, tort
              (including negligence), or any other legal theory, whether or not we have been
              informed of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">11. Disclaimer of Warranties</h2>
            <p>
              The Service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis
              without any warranties of any kind, either express or implied, including but not
              limited to implied warranties of merchantability, fitness for a particular purpose,
              and non-infringement. We do not warrant that the Service will meet your requirements,
              be uninterrupted, timely, secure, or error-free, or that any results obtained from
              use of the Service will be accurate or reliable.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">12. Indemnification</h2>
            <p>
              You agree to defend, indemnify, and hold harmless WA Stores LLC and its licensors,
              service providers, employees, agents, officers, and directors from and against any
              claims, damages, obligations, losses, liabilities, costs, or debt arising from
              your use of the Service, your violation of these Terms, or your violation of any
              rights of a third party.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">13. Termination</h2>
            <p>
              We may terminate or suspend your account and access to the Service immediately,
              without prior notice or liability, for any reason, including without limitation
              if you breach these Terms. Upon termination, your right to use the Service will
              immediately cease. All provisions of these Terms which by their nature should
              survive termination shall survive, including ownership provisions, warranty
              disclaimers, indemnity, and limitations of liability.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">14. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the
              State of Wyoming, United States, without regard to its conflict of law provisions.
              Any disputes arising under or in connection with these Terms shall be subject to
              the exclusive jurisdiction of the courts located in the State of Wyoming.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">15. Changes to Terms</h2>
            <p>
              We reserve the right to modify or replace these Terms at any time. If a revision
              is material, we will provide at least 30 days notice prior to any new terms taking
              effect. What constitutes a material change will be determined at our sole discretion.
              By continuing to access or use the Service after those revisions become effective,
              you agree to be bound by the revised Terms.
            </p>
          </section>

          <section>
            <h2 className="fv-heading text-lg mb-4">16. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at{" "}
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
            href="/privacy"
            className="text-[#8a8f98] text-sm hover:text-[#f7f8f8] transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}
