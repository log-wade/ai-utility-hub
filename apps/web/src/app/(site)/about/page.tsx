import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About | NextGen Mission Critical",
  description:
    "The Owner's Representative for mission-critical data centers. 10+ years of mission-critical experience. Founder-led, boutique responsiveness, enterprise capability.",
};

const values = [
  {
    title: "Mission-Critical Focus",
    desc: "Methodology, team, and tools built from the ground up for data center delivery. Not repurposed from commercial construction.",
  },
  {
    title: "Educate, then execute",
    desc: "We believe in transparency. Cost benchmarks, timeline guides, planning frameworks — so you make informed decisions.",
  },
  {
    title: "Boutique responsiveness",
    desc: "Senior-level professionals from day one. No proposal handoff to junior staff. Speed that mission-critical timelines demand.",
  },
  {
    title: "Always on your side",
    desc: "We don't design, build, or sell equipment. Pure owner advocacy. Every recommendation is in your best interest.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="border-b border-border px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
            About Us
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Built for Mission-Critical. Period.
          </h1>
          <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-start">
            <Image
              src="/logan-bryant.jpg"
              alt="Logan Bryant, Founder"
              width={96}
              height={96}
              className="h-24 w-24 shrink-0 rounded-full object-cover"
            />
            <div>
              <h2 className="mb-2 text-xl font-semibold">Logan Bryant, Founder</h2>
              <p className="text-foreground-secondary">
                10+ years in mission-critical data center design, construction, and commissioning.
                Built NextGen to give data center operators the caliber of project oversight that
                mission-critical facilities demand. Former MEP engineering and construction oversight —
                now 100% owner-aligned.
              </p>
              <p className="mt-3 text-sm text-foreground-muted">
                <a
                  href="https://www.linkedin.com/in/logan-wade-bryant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary hover:underline"
                >
                  LinkedIn
                </a>
              </p>
            </div>
          </div>
          <p className="text-lg text-foreground-secondary">
            NextGen Mission Critical is the Owner&apos;s Representative for mission-critical data
            centers. Full-lifecycle project oversight — site selection through commissioning — for
            operators building edge facilities, AI infrastructure, enterprise campuses, and
            colocation environments. In a market where generalist PMs lack the technical depth and
            hyperscale firms lack the focus, we built our entire practice around data center delivery.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold">Our values</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {values.map((v) => (
              <Card key={v.title} className="p-6">
                <h3 className="mb-2 font-semibold text-brand-primary">{v.title}</h3>
                <p className="text-foreground-secondary">{v.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-2xl font-semibold">Mission</h2>
          <p className="text-lg text-foreground-secondary leading-relaxed">
            To deliver world-class Owner&apos;s Representative services to mission-critical data
            center projects at every scale — empowering first-time builders and experienced
            operators alike with focused expertise, transparent processes, and unwavering owner
            advocacy. We believe every data center, regardless of size, deserves representation
            that understands mission-critical infrastructure at the deepest level.
          </p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">10+ years of mission-critical experience</h2>
          <p className="mb-8 text-foreground-secondary">
            Founder-led. Partner-supported. Ready to guide your next build.
          </p>
          <Link href="/contact">
            <Button size="lg">Get in Touch</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
