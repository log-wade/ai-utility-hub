import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — NextGen Mission Critical",
  description:
    "Terms and conditions governing the use of NextGen Mission Critical services and website.",
};

export default function TermsOfServicePage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-foreground-primary">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-foreground-secondary">
        Last updated: February 28, 2026
      </p>

      <div className="mt-10 space-y-8 text-foreground-secondary leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            1. Acceptance of Terms
          </h2>
          <p className="mt-3">
            By accessing or using nextgenmissioncritical.com (the
            &quot;Site&quot;) or any services provided by NextGen Mission
            Critical (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you
            agree to be bound by these Terms of Service. If you do not agree to
            these terms, do not use the Site or our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            2. Description of Services
          </h2>
          <p className="mt-3">
            NextGen Mission Critical provides Owner&apos;s Representative and
            consulting services for mission-critical data center projects. Our services
            include project oversight, site selection guidance, design review,
            construction management, and commissioning support. We also offer
            AI-powered engineering calculation tools (&quot;AI Tools&quot;)
            accessible through paid subscription plans.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            3. Use of the Site
          </h2>
          <p className="mt-3">You agree to use the Site only for lawful purposes and in accordance with these Terms. You agree not to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Use the Site in any way that violates applicable laws or regulations</li>
            <li>Attempt to gain unauthorized access to any part of the Site or its systems</li>
            <li>Interfere with or disrupt the Site or servers</li>
            <li>Use automated tools to scrape, crawl, or extract data from the Site</li>
            <li>Transmit any malicious code, viruses, or harmful content</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            4. AI Tools Disclaimer
          </h2>
          <p className="mt-3">
            Our AI-powered engineering tools provide estimates and calculations
            for informational and planning purposes only. These tools are{" "}
            <strong>not a substitute for professional engineering advice</strong>.
            All outputs should be verified by qualified professionals before use
            in any design, construction, or operational decisions.
          </p>
          <p className="mt-3">
            We do not guarantee the accuracy, completeness, or suitability of AI
            Tool outputs for any particular purpose. You assume full
            responsibility for how you use the information provided by our AI
            Tools.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            5. AI Tools Subscriptions and Payments
          </h2>
          <p className="mt-3">
            AI Tools are available through paid subscription plans processed by
            Stripe. By subscribing, you agree to pay the applicable fees for your
            selected plan. Subscriptions renew automatically unless cancelled
            before the renewal date.
          </p>
          <p className="mt-3">
            We reserve the right to change subscription pricing with 30 days
            notice. Refund requests are handled on a case-by-case basis. Contact
            us at{" "}
            <a
              href="mailto:contact@nextgenmissioncritical.com"
              className="text-brand-primary hover:underline"
            >
              contact@nextgenmissioncritical.com
            </a>{" "}
            for billing inquiries.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            6. Intellectual Property
          </h2>
          <p className="mt-3">
            All content on the Site — including text, graphics, logos, images,
            software, and design — is the property of NextGen Mission Critical
            or its licensors and is protected by U.S. and international
            intellectual property laws. You may not reproduce, distribute, or
            create derivative works from our content without express written
            permission.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            7. Confidentiality
          </h2>
          <p className="mt-3">
            Information shared through our consultation process, contact forms,
            or AI chat widget regarding your project details is treated as
            confidential. We will not disclose your project information to third
            parties without your consent, except as required by law. Formal
            consulting engagements are governed by separate confidentiality
            agreements.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            8. Limitation of Liability
          </h2>
          <p className="mt-3">
            To the fullest extent permitted by law, NextGen Mission Critical
            shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages arising from your use of the Site
            or our services. Our total liability for any claim shall not exceed
            the amount you paid us in the twelve months preceding the claim.
          </p>
          <p className="mt-3">
            The Site and all content are provided &quot;as is&quot; without
            warranties of any kind, express or implied, including but not limited
            to warranties of merchantability, fitness for a particular purpose,
            or non-infringement.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            9. Indemnification
          </h2>
          <p className="mt-3">
            You agree to indemnify and hold harmless NextGen Mission Critical,
            its officers, employees, and agents from any claims, damages, or
            expenses arising from your use of the Site, violation of these Terms,
            or infringement of any third-party rights.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            10. Governing Law
          </h2>
          <p className="mt-3">
            These Terms are governed by the laws of the State of Texas, without
            regard to conflict of law principles. Any disputes arising under
            these Terms shall be resolved through binding arbitration in
            accordance with the American Arbitration Association rules, except
            where injunctive relief is sought.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            11. Modifications
          </h2>
          <p className="mt-3">
            We reserve the right to modify these Terms at any time. Changes will
            be posted on this page with an updated revision date. Your continued
            use of the Site after modifications constitutes acceptance of the
            updated Terms.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            12. Termination
          </h2>
          <p className="mt-3">
            We may suspend or terminate your access to the Site or AI Tools at
            our discretion if you violate these Terms. Upon termination, your
            right to use the Site ceases immediately. Sections that by their
            nature should survive termination will remain in effect.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            13. Contact Us
          </h2>
          <p className="mt-3">
            For questions about these Terms, contact us at:{" "}
            <a
              href="mailto:contact@nextgenmissioncritical.com"
              className="text-brand-primary hover:underline"
            >
              contact@nextgenmissioncritical.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
