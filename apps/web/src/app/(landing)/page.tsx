"use client";

import { useState } from "react";
import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import { buttonVariants } from "@nextgen/ui/button";

export default function LandingPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch("/api/ai-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          message: "Homepage lead capture",
          metadata: { source: "homepage", timestamp: new Date().toISOString() },
        }),
      });
    } catch {
      // Silently continue
    }
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-background-primary text-foreground-primary">
      {/* Header with navigation */}
      <header className="border-b border-[rgba(255,255,255,0.08)] px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 text-base font-bold tracking-tight text-foreground-primary"
          >
            <img
              src="/logo-icon.png"
              alt="NextGen Mission Critical"
              className="h-8 w-8 shrink-0 sm:h-9 sm:w-9"
            />
            NextGen{" "}
            <span className="text-brand-primary">Mission Critical</span>
          </a>
          <nav className="hidden items-center gap-6 text-sm text-foreground-secondary sm:flex">
            <Link
              href="/services"
              className="transition-colors hover:text-foreground-primary"
            >
              Services
            </Link>
            <Link
              href="/services/ai-tools"
              className="transition-colors hover:text-foreground-primary"
            >
              AI Tools
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-foreground-primary"
            >
              About
            </Link>
            <Link
              href="/resources"
              className="transition-colors hover:text-foreground-primary"
            >
              Resources
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-foreground-primary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[rgba(255,255,255,0.08)] px-4 py-20 sm:px-6 sm:py-28 md:py-36">
          {/* Glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
            aria-hidden="true"
          >
            <div className="h-[600px] w-[800px] rounded-full bg-brand-primary/[0.06] blur-[120px]" />
          </div>

          <div className="relative mx-auto max-w-4xl text-center">
            <span className="mb-6 inline-block rounded-full border border-brand-primary/30 bg-brand-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-primary">
              Owner&apos;s Representative
            </span>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              The Owner&apos;s Rep for{" "}
              <span className="text-brand-primary">Sub-5MW</span> Data Centers
            </h1>
            <p className="mx-auto mb-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary">
              Every data center build has a moment where the owner realizes no
              one in the room is working for them. We change that. Independent,
              owner-aligned oversight from site selection through commissioning
              for edge, AI inference, and enterprise operators.
            </p>
            <p className="mx-auto mb-10 max-w-2xl text-base font-medium text-foreground-primary">
              We&apos;re on your side of the table. Every decision, every
              dollar, every deadline.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className={buttonVariants({ size: "lg" })}
              >
                Schedule a Call
              </Link>
              <Link
                href="/services"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Explore Services
              </Link>
            </div>
          </div>
        </section>

        {/* Problem / Market insight */}
        <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-widest text-brand-primary">
              The Problem
            </span>
            <h2 className="mb-4 text-center text-2xl font-semibold md:text-3xl">
              Sub-5MW projects have different economics
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-center text-foreground-secondary">
              You don&apos;t have a hyperscale internal team. But you still need
              mission-critical expertise. The alternatives leave you exposed.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  problem: "Going it alone",
                  desc: "Misaligned incentives. The architect, MEP engineer, and GC each have their own. No one is working exclusively for the owner.",
                },
                {
                  problem: "Design-build firms",
                  desc: "Not owner-aligned. When the same firm designs and builds, cost overruns and scope compromises become invisible.",
                },
                {
                  problem: "General PM firms",
                  desc: "No mission-critical specialization. Data center MEP, power, and cooling demand domain expertise that generalists lack.",
                },
              ].map((item) => (
                <Card key={item.problem} className="p-6">
                  <h3 className="mb-2 font-semibold text-foreground-primary">
                    {item.problem}
                  </h3>
                  <p className="text-sm text-foreground-secondary">
                    {item.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-12 sm:px-6">
          <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { stat: "10+", label: "Years mission-critical experience" },
              { stat: "3–5x", label: "ROI through avoided change orders" },
              { stat: "10–15%", label: "Typical project cost savings" },
              { stat: "100%", label: "Owner-aligned. Always." },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-3xl font-bold text-brand-primary">
                  {item.stat}
                </p>
                <p className="mt-1 text-sm text-foreground-secondary">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Services teaser */}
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
                  desc: "MCP-powered calculation tools for cooling, power, tier classification, GPU cooling, and UPS sizing.",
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
            <div className="mt-10 text-center">
              <Link
                href="/services"
                className={buttonVariants({ variant: "outline" })}
              >
                View All Services
              </Link>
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
                  desc: "Different project size, different playbook. No hyperscale assumptions. We know the economics.",
                },
                {
                  title: "Mission-critical expertise",
                  desc: "Data center MEP, power, cooling. Qualified vendors only. Domain depth, not generalist oversight.",
                },
                {
                  title: "Owner-aligned only",
                  desc: "No design fees. No construction margins. Your success is our incentive.",
                },
                {
                  title: "Full lifecycle",
                  desc: "One partner, site selection to turnover. No handoff gaps. No finger-pointing.",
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
                  <p className="text-sm text-foreground-secondary">
                    {item.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Key message */}
        <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-xl font-semibold text-foreground-primary md:text-2xl">
              Power is the new real estate. Start with power, not geography.
            </p>
            <p className="mb-2 text-foreground-secondary">
              Utility queues in core markets are 3&ndash;5 years.
              Interconnection costs vary by orders of magnitude. One wrong
              decision on cooling, electrical, or vendor selection can cascade
              into six- or seven-figure consequences.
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
              Get the design right the first time. Commissioning is where it
              proves out. Talk to us about your project.
            </p>
            <div className="mb-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className={buttonVariants({ size: "lg" })}
              >
                Schedule a Call
              </Link>
              <Link
                href="/about"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Learn About Us
              </Link>
            </div>

            {/* Secondary email capture */}
            <div className="mx-auto max-w-md border-t border-[rgba(255,255,255,0.08)] pt-8">
              <p className="mb-4 text-sm text-foreground-muted">
                Not ready to talk? Leave your email and we&apos;ll reach out.
              </p>
              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 rounded-lg border border-[rgba(255,255,255,0.12)] bg-background-elevated px-4 py-3 text-sm text-foreground-primary placeholder:text-foreground-muted outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                  />
                  <Button type="submit" size="default" disabled={loading}>
                    {loading ? "Submitting..." : "Get in Touch"}
                  </Button>
                </form>
              ) : (
                <div className="rounded-lg border border-brand-accent/30 bg-brand-accent/10 px-6 py-4">
                  <p className="font-medium text-brand-accent">
                    We&apos;ll be in touch.
                  </p>
                  <p className="mt-1 text-sm text-foreground-secondary">
                    Expect to hear from us within one business day.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.08)] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-foreground-muted">
            &copy; {new Date().getFullYear()} NextGen Mission Critical. All
            rights reserved.
          </p>
          <nav className="flex gap-6 text-xs text-foreground-muted">
            <Link
              href="/services"
              className="transition-colors hover:text-foreground-secondary"
            >
              Services
            </Link>
            <Link
              href="/services/ai-tools"
              className="transition-colors hover:text-foreground-secondary"
            >
              AI Tools
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-foreground-secondary"
            >
              About
            </Link>
            <Link
              href="/resources"
              className="transition-colors hover:text-foreground-secondary"
            >
              Resources
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-foreground-secondary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
