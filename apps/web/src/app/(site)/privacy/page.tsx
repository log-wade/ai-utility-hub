import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — NextGen Mission Critical",
  description:
    "How NextGen Mission Critical collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-foreground-primary">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-foreground-secondary">
        Last updated: February 28, 2026
      </p>

      <div className="mt-10 space-y-8 text-foreground-secondary leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            1. Introduction
          </h2>
          <p className="mt-3">
            NextGen Mission Critical (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) provides Owner&apos;s Representative and data center
            consulting services. This Privacy Policy explains how we collect, use,
            and protect your personal information when you visit
            nextgenmissioncritical.com (the &quot;Site&quot;) or use our services.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            2. Information We Collect
          </h2>
          <p className="mt-3">
            <strong>Contact Form:</strong> When you submit our contact form, we
            collect your name, email address, company name, phone number, project
            size, project timeline, and message content.
          </p>
          <p className="mt-3">
            <strong>AI Chat Widget:</strong> Our AI-powered chat assistant
            (powered by ElevenLabs) may collect your name, email, company,
            project details, and conversation transcripts when you interact with
            it.
          </p>
          <p className="mt-3">
            <strong>Scheduling:</strong> When you book a consultation through our
            Calendly integration, we receive your name, email, and scheduling
            details.
          </p>
          <p className="mt-3">
            <strong>Payment Information:</strong> If you purchase AI Tools
            subscriptions, payments are processed by Stripe. We do not store your
            credit card details on our servers.
          </p>
          <p className="mt-3">
            <strong>Analytics:</strong> We use Vercel Analytics to collect
            anonymized usage data including page views, referral sources, and
            device information. This data does not personally identify you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            3. How We Use Your Information
          </h2>
          <p className="mt-3">We use the information we collect to:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li>Respond to your inquiries and consultation requests</li>
            <li>Provide and improve our Owner&apos;s Representative services</li>
            <li>Schedule and manage consultations</li>
            <li>Process payments for AI Tools subscriptions</li>
            <li>Send relevant communications about our services</li>
            <li>Analyze Site usage to improve user experience</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            4. Third-Party Services
          </h2>
          <p className="mt-3">We use the following third-party services:</p>
          <ul className="mt-2 list-disc pl-6 space-y-1">
            <li><strong>Supabase</strong> — Database hosting and data storage</li>
            <li><strong>Vercel</strong> — Website hosting and analytics</li>
            <li><strong>ElevenLabs</strong> — AI conversational chat widget</li>
            <li><strong>Stripe</strong> — Payment processing</li>
            <li><strong>Calendly</strong> — Appointment scheduling</li>
          </ul>
          <p className="mt-3">
            Each service has its own privacy policy governing the data they
            process on our behalf. We encourage you to review their policies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            5. Data Retention
          </h2>
          <p className="mt-3">
            We retain contact form submissions and lead data for up to two years.
            AI chat transcripts are retained for up to one year. Analytics data
            is retained in anonymized form. You may request deletion of your
            personal data at any time by contacting us.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            6. Data Security
          </h2>
          <p className="mt-3">
            We implement industry-standard security measures including encrypted
            data transmission (TLS/SSL), secure database hosting, and access
            controls. However, no method of electronic transmission or storage is
            100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            7. Your Rights
          </h2>
          <p className="mt-3">
            Depending on your location, you may have the right to access,
            correct, delete, or port your personal data. You may also opt out of
            marketing communications at any time. To exercise these rights,
            contact us at{" "}
            <a href="mailto:contact@nextgenmissioncritical.com" className="text-brand-primary hover:underline">
              contact@nextgenmissioncritical.com
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            8. Cookies
          </h2>
          <p className="mt-3">
            Our Site uses essential cookies for functionality and analytics
            cookies through Vercel Analytics. We do not use advertising or
            tracking cookies. You can control cookie preferences through your
            browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            9. Children&apos;s Privacy
          </h2>
          <p className="mt-3">
            Our services are not directed to individuals under 18. We do not
            knowingly collect personal information from children. If you believe
            we have inadvertently collected such data, please contact us
            immediately.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            10. Changes to This Policy
          </h2>
          <p className="mt-3">
            We may update this Privacy Policy from time to time. Changes will be
            posted on this page with an updated revision date. Your continued use
            of the Site after any changes constitutes acceptance of the updated
            policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground-primary">
            11. Contact Us
          </h2>
          <p className="mt-3">
            If you have questions about this Privacy Policy, please contact us
            at:{" "}
            <a href="mailto:contact@nextgenmissioncritical.com" className="text-brand-primary hover:underline">
              contact@nextgenmissioncritical.com
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}
