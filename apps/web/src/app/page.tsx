"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Store the lead via the existing ai-lead API
    try {
      await fetch("/api/ai-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          message: "Pre-launch landing page signup",
          metadata: { source: "landing-page", timestamp: new Date().toISOString() },
        }),
      });
    } catch {
      // Silently continue — we still show success to the user
    }
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[rgba(255,255,255,0.08)] px-4 py-20 sm:px-6 sm:py-32 md:py-40">
        {/* Glow effect */}
        <div
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
          aria-hidden="true"
        >
          <div className="h-[600px] w-[800px] rounded-full bg-brand-primary/[0.06] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="mb-6 inline-block rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-primary">
            Coming Soon
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            The Owner&apos;s Rep for{" "}
            <span className="text-brand-primary">Sub-5MW</span> Data Centers
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary">
            Independent, owner-aligned oversight from site selection through
            commissioning. We serve edge, AI inference, and enterprise operators
            building facilities under 5MW.
          </p>
          <p className="mx-auto mb-10 max-w-2xl text-base font-medium text-foreground-primary">
            We&apos;re on your side of the table. Every decision, every dollar,
            every deadline.
          </p>

          {/* Email capture */}
          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-lg border border-[rgba(255,255,255,0.12)] bg-background-elevated px-4 py-3 text-sm text-foreground-primary placeholder:text-foreground-muted outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
              />
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? "Submitting..." : "Get Notified"}
              </Button>
            </form>
          ) : (
            <div className="mx-auto max-w-md rounded-lg border border-brand-accent/30 bg-brand-accent/10 px-6 py-4">
              <p className="font-medium text-brand-accent">
                You&apos;re on the list.
              </p>
              <p className="mt-1 text-sm text-foreground-secondary">
                We&apos;ll notify you as soon as we launch.
              </p>
            </div>
          )}
          <p className="mt-4 text-xs text-foreground-muted">
            Be first to know when we launch. No spam — just one email.
          </p>
        </div>
      </section>

      {/* What We Do */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-surface px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-widest text-brand-primary">
            Full-Lifecycle Services
          </span>
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            Everything you need from site selection to Day One
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Site Selection",
                desc: "Power-first evaluation, fiber connectivity, zoning due diligence, and requirements documentation.",
              },
              {
                title: "Design Oversight",
                desc: "A/E coordination, design review at SD/DD/CD, constructability review, and power/cooling validation.",
              },
              {
                title: "Budget & Schedule",
                desc: "Monthly tracking, change order evaluation, critical path monitoring, and cost-per-MW benchmarking.",
              },
              {
                title: "Construction Oversight",
                desc: "On-site QA, RFI/submittal management, change order review, and safety oversight.",
              },
              {
                title: "Commissioning",
                desc: "Cx plan, factory witness testing, IST, failure scenario validation, and turnover.",
              },
              {
                title: "AI Engineering Tools",
                desc: "8 MCP-powered calculation tools for cooling, power, tier classification, GPU cooling, and UPS sizing.",
              },
            ].map((s) => (
              <Card
                key={s.title}
                className="p-6 transition-colors hover:border-[rgba(0,194,255,0.3)]"
              >
                <h3 className="mb-2 font-semibold text-brand-primary">
                  {s.title}
                </h3>
                <p className="text-sm text-foreground-secondary">{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why NextGen */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            Built for Sub-5MW
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Sub-5MW focus",
                desc: "Different project size, different playbook. We know the economics.",
              },
              {
                title: "Mission-critical expertise",
                desc: "Data center MEP, power, cooling. Qualified vendors only.",
              },
              {
                title: "Owner-aligned only",
                desc: "No design fees. No construction margins. Your success is ours.",
              },
              {
                title: "Full lifecycle",
                desc: "One partner, site selection to turnover. No handoff gaps.",
              },
            ].map((item) => (
              <Card
                key={item.title}
                className="p-6 transition-colors hover:border-[rgba(0,194,255,0.3)]"
              >
                <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent/20 text-brand-accent">
                  &#10003;
                </span>
                <h3 className="mb-2 font-semibold text-brand-primary">
                  {item.title}
                </h3>
                <p className="text-sm text-foreground-secondary">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key stat */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xl font-semibold text-foreground-primary md:text-2xl">
            Power is the new real estate. Start with power, not geography.
          </p>
          <p className="text-foreground-secondary">
            The Owner&apos;s Rep pays for itself 3&ndash;5x through avoided
            change orders and optimized procurement.
          </p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">
            Ready to build with confidence?
          </h2>
          <p className="mb-8 text-foreground-secondary">
            Get the design right the first time. Commissioning is where it proves
            out.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg">Get in Touch</Button>
            </Link>
            <Link href="/services/ai-tools">
              <Button variant="outline" size="lg">
                AI Engineering Tools
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
