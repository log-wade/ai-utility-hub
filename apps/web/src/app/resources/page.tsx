import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import { resources } from "@/data/resources";

export const metadata = {
  title: "Resources & Insights | NextGen Mission Critical",
  description:
    "Planning guides, cost benchmarks, and insights for sub-5MW data center owners. Edge AI infrastructure, commissioning checklists, and more.",
};

export default function ResourcesPage() {
  const featured = resources.find((r) => r.featured);
  const rest = resources.filter((r) => !r.featured);

  return (
    <main className="min-h-screen">
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
            Resources
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Insights for Sub-5MW Builders
          </h1>
          <p className="text-lg text-foreground-secondary">
            Planning guides, cost benchmarks, and practical frameworks &mdash;
            built from 10+ years of mission-critical experience.
          </p>
        </div>
      </section>

      {featured && (
        <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              Featured
            </p>
            <Card className="p-8 transition-colors hover:border-[rgba(0,194,255,0.3)]">
              <Link
                href={`/resources/${featured.slug}`}
                className="block"
              >
                <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-wider text-brand-primary">
                  {featured.category}
                </span>
                <h2 className="mb-3 text-2xl font-semibold hover:text-brand-primary sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mb-4 text-foreground-secondary">
                  {featured.excerpt}
                </p>
                <span className="inline-block text-sm font-medium text-brand-primary">
                  Read the full article &rarr;
                </span>
              </Link>
            </Card>
          </div>
        </section>
      )}

      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-8">
            {rest.map((r) => (
              <Card
                key={r.slug}
                className="p-6 transition-colors hover:border-[rgba(0,194,255,0.3)]"
              >
                <Link href={`/resources/${r.slug}`} className="block">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
                      {r.category}
                    </span>
                    {r.date === "Coming Soon" && (
                      <span className="rounded-full bg-[rgba(255,255,255,0.06)] px-2 py-0.5 text-xs text-foreground-muted">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <h2 className="mb-2 mt-2 text-xl font-semibold hover:text-brand-primary">
                    {r.title}
                  </h2>
                  <p className="text-foreground-secondary">{r.excerpt}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-brand-primary">
                    {r.date === "Coming Soon" ? "Preview" : "Read more"} &rarr;
                  </span>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-foreground-secondary">
            More content coming weekly. Have a topic you&apos;d like us to
            cover?
          </p>
          <Link href="/contact">
            <Button variant="outline">Get in Touch</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
