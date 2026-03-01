import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import Link from "next/link";
import { DesignBuildRoadmap } from "@/components/design-build-roadmap";

export const metadata = {
  title: "Partner With Us | NextGen Mission Critical",
  description:
    "See how NextGen coordinates architects, engineers, contractors, vendors, and commissioning agents as your Owner's Representative across every phase of the data center design-build process.",
};

const partnerTypes = [
  {
    title: "Design Consultants",
    subtitle: "Architects & Engineers",
    description:
      "Licensed architects and MEP engineers with data center or mission-critical design experience. We look for teams that understand power-first design, redundancy architectures, and the operational demands of sub-5MW facilities.",
    qualifications: [
      "Licensed in target jurisdiction",
      "Data center or mission-critical project history",
      "PE for MEP disciplines",
      "ASHRAE, BICSI exposure preferred",
    ],
  },
  {
    title: "Contractors",
    subtitle: "General Contractors",
    description:
      "Licensed, bonded general contractors with mission-critical construction experience. Sub-5MW builds demand precision — we partner with GCs who understand that every system is critical and every installation matters.",
    qualifications: [
      "Licensed and bonded",
      "Mission-critical construction history",
      "Strong safety record",
      "MEP subcontractor management capability",
    ],
  },
  {
    title: "Equipment Vendors",
    subtitle: "Power, Cooling & Infrastructure",
    description:
      "Equipment suppliers for mission-critical infrastructure — UPS systems, generators, switchgear, cooling units, PDUs, and fire suppression. We value vendors who can deliver reliable lead times and technical support.",
    qualifications: [
      "Mission-critical equipment portfolio",
      "Established vendor relationships and supply chain",
      "Technical support and startup assistance",
      "Competitive lead times",
    ],
  },
  {
    title: "Third-Party Commissioning Agents",
    subtitle: "Independent Cx Professionals",
    description:
      "Independent commissioning agents with data center IST experience. Commissioning is the final and most critical validation of your facility — we partner with Cx professionals who treat it that way.",
    qualifications: [
      "NEBB, ACG, or equivalent certification",
      "Integrated systems testing (IST) experience",
      "Data center or mission-critical project history",
      "Independent from design and construction teams",
    ],
  },
];

const whyPartner = [
  {
    title: "Sub-5MW focus",
    desc: "Edge, AI inference, and enterprise data centers are the fastest-growing segment. We bring you projects in a market that most firms overlook.",
  },
  {
    title: "Owner-aligned referrals",
    desc: "Every lead is pre-qualified and matched to your capability and capacity. No cold calls, no mismatched projects.",
  },
  {
    title: "Collaborative process",
    desc: "Clear communication protocols, defined roles, and structured handoffs. You always know where you stand and what's expected.",
  },
  {
    title: "Repeat engagement",
    desc: "Full-lifecycle projects create ongoing relationships. When we find partners who deliver, we keep working together.",
  },
];

export default function PartnersPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
            Partner With Us
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Building Data Centers Takes a Team.
            <br />
            We Make Sure It&apos;s <span className="text-brand-primary">Your</span> Team.
          </h1>
          <p className="text-lg text-foreground-secondary">
            As the Owner&apos;s Representative, NextGen coordinates every partner on the
            project — architects, engineers, contractors, equipment vendors, and
            commissioning agents — exclusively in the owner&apos;s interest. No conflicts.
            No hidden incentives. Every partner, every phase, aligned to your success.
          </p>
        </div>
      </section>

      {/* Design-Build Roadmap */}
      <DesignBuildRoadmap />

      {/* Partner Types */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-2xl font-semibold">
            Who We Work With
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-foreground-secondary">
            We build long-term relationships with firms that share our commitment to
            mission-critical quality and owner advocacy.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            {partnerTypes.map((pt) => (
              <Card key={pt.title} className="p-6">
                <h3 className="mb-1 text-lg font-semibold text-brand-primary">
                  {pt.title}
                </h3>
                <p className="mb-3 text-sm text-foreground-muted">{pt.subtitle}</p>
                <p className="mb-4 text-foreground-secondary">{pt.description}</p>
                <ul className="space-y-1">
                  {pt.qualifications.map((q) => (
                    <li key={q} className="flex items-start gap-2 text-sm text-foreground-secondary">
                      <span className="mt-0.5 text-brand-accent">✓</span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With NextGen */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold">
            Why Partner With NextGen
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {whyPartner.map((v) => (
              <Card key={v.title} className="p-6">
                <h3 className="mb-2 font-semibold text-brand-primary">{v.title}</h3>
                <p className="text-foreground-secondary">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Inquiry CTA */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">
            Interested in Joining Our Network?
          </h2>
          <p className="mb-8 text-foreground-secondary">
            We&apos;re building a curated network of A/E/C partners for sub-5MW data center
            projects. If your firm has mission-critical experience and wants access to
            pre-qualified, owner-aligned projects, we&apos;d like to hear from you.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/contact">
              <Button size="lg">Partner Inquiry</Button>
            </Link>
            <Link href="/services/owners-representative">
              <Button variant="outline" size="lg">
                Learn About Our Role
              </Button>
            </Link>
          </div>
          <p className="mt-6 text-sm text-foreground-muted">
            Looking for an Owner&apos;s Rep for your project?{" "}
            <Link href="/contact" className="text-brand-primary hover:underline">
              Get in touch
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
