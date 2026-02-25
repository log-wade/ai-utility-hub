import Link from "next/link";
import { Button } from "@nextgen/ui/button";
import { Card } from "@nextgen/ui/card";
import { OpenChatButton } from "@/components/open-chat-button";
import { getFeaturedForHomepage } from "@/data/resources";

export default function HomePage() {
  const featuredResources = getFeaturedForHomepage(3);
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-widest text-brand-primary">
            Owner&apos;s Representative
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            The Owner&apos;s Rep for{" "}
            <span className="text-brand-primary">Sub-5MW</span> Data Centers
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg leading-relaxed text-foreground-secondary">
            We serve edge, AI inference, and enterprise operators building facilities under 5MW —
            independent, owner-aligned oversight from site selection through commissioning.
          </p>
          <p className="mx-auto mb-10 max-w-2xl text-base font-medium text-foreground-primary">
            We&apos;re on your side of the table. Every decision, every dollar, every deadline.
          </p>
          <p className="mx-auto mb-10 max-w-2xl text-sm text-foreground-muted">
            Ask our AI experts — 20 domain experts, 24/7.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button size="lg">Schedule a Call</Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" size="lg">
                Explore Services
              </Button>
            </Link>
            <Link href="/resources">
              <Button variant="outline" size="lg">
                Resources
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">
                About
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why NextGen */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-surface px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-widest text-brand-primary">
            Why NextGen
          </span>
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            Sub-5MW projects have different economics. We&apos;re built for your segment.
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Sub-5MW focus", desc: "Different project size, different playbook." },
              { title: "Mission-critical expertise", desc: "Data center MEP, power, cooling. Qualified vendors." },
              { title: "Owner-aligned only", desc: "No design fees. No construction margins. Your success is our incentive." },
              { title: "Full lifecycle", desc: "One partner from site selection through turnover. No handoff gaps." },
            ].map((item) => (
              <Card key={item.title} className="p-6 transition-colors hover:border-[rgba(0,194,255,0.3)]">
                <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-accent/20 text-brand-accent">✓</span>
                <h3 className="mb-2 font-semibold text-brand-primary">{item.title}</h3>
                <p className="text-sm text-foreground-secondary">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Summary */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <span className="mb-4 block text-center text-xs font-semibold uppercase tracking-widest text-brand-primary">
            Services
          </span>
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            Full-Lifecycle Owner&apos;s Representative
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Site Selection", desc: "Power, zoning, due diligence. Budget lock. Schedule set." },
              { title: "Design Oversight", desc: "Architect/MEP coordination. Design review (SD, DD, CD). Constructability." },
              { title: "Budget & Schedule", desc: "Monthly tracking. Change order evaluation. Critical path monitoring." },
              { title: "Construction Oversight", desc: "On-site QA. RFI/submittal management. Safety, logistics." },
              { title: "Commissioning", desc: "Cx plan, IST, failure testing. Turnover docs. Ops training." },
            ].map((s) => (
              <Card key={s.title} className="p-6">
                <h3 className="mb-2 font-semibold text-brand-primary">{s.title}</h3>
                <p className="text-sm text-foreground-secondary">{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Talk to our AI team */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-semibold md:text-3xl">
              Talk to our AI team — 24/7
            </h2>
            <p className="mb-4 text-foreground-secondary">
              Get instant answers on sub-5MW data center projects. Our AI experts cover site selection, design, construction, and commissioning. Not sure where to start? Ask anything.
            </p>
            <p className="mb-8 text-sm text-foreground-muted">
              20 domain experts. Real humans follow up when you&apos;re ready.
            </p>
            <div className="mb-12 flex flex-wrap justify-center gap-4">
              <OpenChatButton />
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Or schedule a call
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { role: "Site Selection Specialist", tagline: "Power, utilities, zoning" },
              { role: "Engineer", tagline: "MEP, power, systems" },
              { role: "PM", tagline: "Budget, schedule, change orders" },
              { role: "Contractor", tagline: "Construction, GC management" },
              { role: "Commissioning Specialist", tagline: "IST, failure testing, turnover" },
              { role: "Software Specialist", tagline: "Web apps, APIs, DC tools" },
              { role: "Firmware Specialist", tagline: "BMS, IoT, embedded" },
              { role: "Hardware Specialist", tagline: "PCB, electronics, enclosures" },
            ].map((p) => (
              <Card key={p.role} className="p-4 text-center transition-colors hover:border-[rgba(0,194,255,0.3)]">
                <p className="mb-1 text-sm font-semibold text-brand-primary">
                  Ask the {p.role}
                </p>
                <p className="text-xs text-foreground-muted">{p.tagline}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Latest from the blog */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            Latest from the Blog
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredResources.map((r) => (
              <Card
                key={r.slug}
                className="p-6 transition-colors hover:border-[rgba(0,194,255,0.3)]"
              >
                <Link href={`/resources/${r.slug}`} className="block">
                  <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-brand-primary">
                    {r.category}
                  </span>
                  <h3 className="mb-2 text-lg font-semibold hover:text-brand-primary">
                    {r.title}
                  </h3>
                  <p className="mb-4 line-clamp-3 text-sm text-foreground-secondary">
                    {r.excerpt}
                  </p>
                  <span className="inline-block text-sm font-medium text-brand-primary">
                    Read more &rarr;
                  </span>
                </Link>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/resources"
              className="inline-block text-sm font-medium text-brand-primary hover:underline"
            >
              View all resources &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Key Message */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-surface px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-xl font-semibold text-foreground-primary md:text-2xl">
            Power is the new real estate. Start with power, not geography.
          </p>
          <p className="text-foreground-secondary">
            The Owner&apos;s Rep pays for itself 3–5x through avoided change orders and optimized procurement.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">Ready to build with confidence?</h2>
          <p className="mb-8 text-foreground-secondary">
            Get the design right the first time. Commissioning is where it proves out.
          </p>
          <Link href="/contact">
            <Button size="lg">Schedule a Call</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
