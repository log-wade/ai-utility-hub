import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";

const services = [
  {
    slug: "owners-representative",
    title: "Owner's Representative",
    description:
      "Full-lifecycle independent oversight from site selection through commissioning. We represent your interests exclusively.",
    phases: ["Site Selection", "Design Oversight", "Budget & Schedule", "Construction", "Commissioning"],
  },
  {
    slug: "site-selection",
    title: "Site Selection & Due Diligence",
    description:
      "Location evaluation, power availability, fiber connectivity, zoning due diligence, and requirements documentation.",
    phases: ["Site Analysis", "Requirements", "Team Assembly", "Budget Lock", "Schedule Set"],
  },
  {
    slug: "design-oversight",
    title: "Design Oversight",
    description:
      "A/E coordination, design review at SD/DD/CD phases, constructability review, power and cooling validation.",
    phases: ["Schematic Design", "Design Development", "Construction Docs", "Permitting"],
  },
  {
    slug: "budget-schedule",
    title: "Budget & Schedule Management",
    description:
      "Monthly cost reporting, change order evaluation, critical path monitoring, cost-per-MW benchmarking.",
    phases: ["Budget Baseline", "Monthly Tracking", "Change Management", "Schedule Gates", "Final Reconciliation"],
  },
  {
    slug: "construction-oversight",
    title: "Construction Oversight",
    description:
      "On-site quality monitoring, RFI and submittal management, change order review, safety oversight.",
    phases: ["Mobilization", "Structural", "MEP Rough-In", "Systems Install", "Finishes & Punchlist"],
  },
  {
    slug: "commissioning",
    title: "Commissioning",
    description:
      "Cx plan development, factory witness testing, integrated systems testing, failure scenario validation.",
    phases: ["Cx Planning", "Component Testing", "Integrated Testing", "Failure Scenarios", "Turnover"],
  },
  {
    slug: "ai-tools",
    title: "AI Engineering Tools",
    description:
      "8 MCP-powered calculation tools for cooling, power, tier classification, commissioning, GPU cooling, and UPS sizing — plug into any AI client.",
    phases: ["Cooling", "Power", "Tier", "Commissioning", "GPU Cooling", "UPS Sizing"],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
            What We Do
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Full-Lifecycle Owner&apos;s Representation
          </h1>
          <p className="mb-6 text-lg text-foreground-secondary">
            From site selection through turnover — we&apos;re on your side of the table.
            Every decision, every dollar, every deadline.
          </p>
          <p className="rounded-lg border border-[rgba(255,255,255,0.1)] bg-background-elevated/50 px-4 py-3 text-sm text-foreground-secondary">
            Not sure where to start?{" "}
            <span className="font-medium text-brand-primary">Ask our AI to route you to the right expert</span>
            {" — "}chat available 24/7 in the corner.
          </p>
        </div>
      </section>

      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Card key={s.slug} className="flex flex-col p-6">
                <h2 className="mb-2 text-xl font-semibold text-brand-primary">{s.title}</h2>
                <p className="mb-6 flex-1 text-sm text-foreground-secondary">{s.description}</p>
                <Link href={`/services/${s.slug}`}>
                  <Button variant="outline" className="w-full">
                    Learn more
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">Ready to get started?</h2>
          <p className="mb-8 text-foreground-secondary">
            Talk to us about your next data center project.
          </p>
          <Link href="/contact">
            <Button size="lg">Schedule a Call</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
