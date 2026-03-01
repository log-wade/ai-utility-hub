import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import Link from "next/link";

export const metadata = {
  title: "Partner With Us | NextGen Mission Critical",
  description:
    "See how NextGen coordinates architects, engineers, contractors, vendors, and commissioning agents as your Owner's Representative across every phase of the data center design-build process.",
};

const phases = [
  {
    number: 1,
    title: "Site Selection & Due Diligence",
    ownerRepRole:
      "We lead power-first site evaluation, develop requirements documentation, and prequalify the project team — ensuring every decision is grounded in data before a single dollar is committed.",
    partners: [
      {
        type: "Design Consultants",
        label: "Architects & Engineers",
        role: "Early programming input, feasibility assessments, and preliminary system concepts to inform site requirements and budget assumptions.",
      },
      {
        type: "Equipment Vendors",
        label: "Equipment Vendors",
        role: "Lead time intelligence, equipment availability, and preliminary pricing to validate budget assumptions and schedule feasibility.",
      },
    ],
  },
  {
    number: 2,
    title: "Design",
    ownerRepRole:
      "We manage design review at every milestone — Schematic Design, Design Development, and Construction Documents — ensuring specifications meet your operational requirements, not just code minimums.",
    partners: [
      {
        type: "Design Consultants",
        label: "Architects & Engineers",
        role: "Primary design delivery across architecture, structural, electrical, mechanical, plumbing, and fire protection. Responsible for drawings, specifications, and permitting support.",
      },
      {
        type: "Equipment Vendors",
        label: "Equipment Vendors",
        role: "Specification validation, equipment submittals, and performance data to confirm design assumptions match available products.",
      },
      {
        type: "Commissioning Agents",
        label: "Third-Party Cx Agents",
        role: "Commissioning planning begins during design. The Cx agent defines verification criteria, identifies testability requirements, and reviews designs for commissioning readiness.",
      },
    ],
  },
  {
    number: 3,
    title: "Preconstruction & Procurement",
    ownerRepRole:
      "We level bids, prequalify contractors, establish the budget baseline, and develop the procurement strategy — so you select partners based on capability and value, not just price.",
    partners: [
      {
        type: "Contractors",
        label: "General Contractors",
        role: "GC selection, subcontractor prequalification, preconstruction pricing, and constructability input. We evaluate bonding capacity, safety records, and mission-critical experience.",
      },
      {
        type: "Equipment Vendors",
        label: "Equipment Vendors",
        role: "Procurement strategy development, vendor negotiations, and delivery scheduling aligned with the construction timeline.",
      },
      {
        type: "Design Consultants",
        label: "Architects & Engineers",
        role: "Bid support, scope clarifications, and addenda during the procurement process to ensure accurate contractor pricing.",
      },
    ],
  },
  {
    number: 4,
    title: "Construction",
    ownerRepRole:
      "We maintain daily site presence, manage quality assurance, review RFIs and submittals, evaluate change orders, and oversee the schedule — representing your interests on the ground.",
    partners: [
      {
        type: "Contractors",
        label: "General Contractors",
        role: "Primary construction execution, subcontractor management, site logistics, and safety program implementation.",
      },
      {
        type: "Design Consultants",
        label: "Architects & Engineers",
        role: "RFI responses, field change documentation, site observations, and design intent clarification during construction.",
      },
      {
        type: "Equipment Vendors",
        label: "Equipment Vendors",
        role: "Equipment delivery coordination, installation support, factory startup assistance, and warranty documentation.",
      },
    ],
  },
  {
    number: 5,
    title: "Commissioning & Turnover",
    ownerRepRole:
      "We oversee the entire commissioning process — from individual component testing through integrated systems testing and failure scenario validation — ensuring your facility performs as designed before Day One.",
    partners: [
      {
        type: "Commissioning Agents",
        label: "Third-Party Cx Agents",
        role: "Primary testing execution, script development, integrated systems testing (IST), and failure scenario validation across all building systems.",
      },
      {
        type: "Contractors",
        label: "General Contractors",
        role: "Commissioning support labor, punchlist resolution, system startup coordination, and closeout documentation.",
      },
      {
        type: "Equipment Vendors",
        label: "Equipment Vendors",
        role: "Factory witness testing, startup support, performance verification, and warranty activation.",
      },
      {
        type: "Design Consultants",
        label: "Architects & Engineers",
        role: "Design intent verification, as-built documentation review, and confirmation that installed systems match approved specifications.",
      },
    ],
  },
];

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
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-2xl font-semibold">
            The Design-Build Roadmap
          </h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-foreground-secondary">
            Every data center follows a lifecycle from site selection through commissioning.
            Here&apos;s how we coordinate with each partner at every phase — and what our
            role as your Owner&apos;s Rep looks like on the ground.
          </p>

          <div className="space-y-12">
            {phases.map((phase) => (
              <div key={phase.number}>
                {/* Phase header */}
                <div className="mb-6 flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-bold text-brand-primary">
                    {phase.number}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{phase.title}</h3>
                    <p className="mt-1 text-foreground-secondary">
                      <span className="font-medium text-brand-accent">Owner&apos;s Rep:</span>{" "}
                      {phase.ownerRepRole}
                    </p>
                  </div>
                </div>

                {/* Partner cards for this phase */}
                <div className="ml-0 grid gap-4 sm:ml-14 sm:grid-cols-2 lg:grid-cols-3">
                  {phase.partners.map((partner) => (
                    <Card key={partner.type} className="p-5">
                      <p className="mb-1 text-sm font-semibold text-brand-primary">
                        {partner.label}
                      </p>
                      <p className="text-sm text-foreground-secondary">{partner.role}</p>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
