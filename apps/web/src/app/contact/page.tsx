import { ContactForm } from "./contact-form";
import { SchedulingCtaLink } from "@/components/scheduling-cta-link";

export const metadata = {
  title: "Contact | NextGen Mission Critical",
  description:
    "Schedule a call or send a message. We're ready to discuss your sub-5MW data center project.",
};

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
            Get in Touch
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Let&apos;s Talk About Your Project
          </h1>
          <p className="text-lg text-foreground-secondary">
            Schedule a call or send us a message. We typically respond within one business day.
          </p>
        </div>
      </section>

      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <p className="mb-6 text-sm text-foreground-secondary">
            Not ready to talk? <strong>Ask our AI first</strong> — instant answers on site selection, design, and more. Chat available 24/7 in the corner.
          </p>
          <div className="mb-12">
            <SchedulingCtaLink
              href={CALENDLY_URL}
              source="contact_page"
              className="inline-flex h-12 items-center justify-center rounded-lg bg-brand-primary px-6 font-semibold text-background-primary transition-opacity hover:opacity-90"
            >
              Schedule a Call →
            </SchedulingCtaLink>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm text-foreground-muted">
            Email: hello@nextgenmissioncritical.com
          </p>
        </div>
      </section>
    </main>
  );
}
