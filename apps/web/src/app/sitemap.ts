import type { MetadataRoute } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

const SERVICE_SLUGS = [
  "owners-representative",
  "site-selection",
  "design-oversight",
  "budget-schedule",
  "construction-oversight",
  "commissioning",
] as const;

const RESOURCES = [
  { slug: "why-every-sub-5mw-project-needs-owners-rep", date: "2026-02-20" },
  { slug: "power-is-the-new-real-estate", date: "2026-02-20" },
  { slug: "the-inference-shift", date: "2026-02-20" },
  { slug: "modular-prefab-or-stick-built", date: "2026-02-20" },
  { slug: "beyond-air-cooling", date: "2026-02-20" },
  { slug: "winning-community-support", date: "2026-02-20" },
  { slug: "controlling-costs-in-data-center-construction", date: "2026-02-20" },
  { slug: "the-commissioning-playbook", date: "2026-02-20" },
  { slug: "sustainable-by-design", date: "2026-02-20" },
  { slug: "from-zero-to-operational", date: "2026-02-20" },
  { slug: "sub-5mw-planning-guide", date: "Coming Soon" },
  { slug: "cost-per-mw-benchmarks", date: "Coming Soon" },
  { slug: "modular-vs-traditional", date: "Coming Soon" },
  { slug: "commissioning-checklist", date: "Coming Soon" },
  { slug: "edge-ai-infrastructure", date: "Coming Soon" },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/resources`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/partners`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
    url: `${BASE_URL}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = RESOURCES.filter(
    (r) => r.date !== "Coming Soon"
  ).map((r) => ({
    url: `${BASE_URL}/resources/${r.slug}`,
    lastModified: new Date(r.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...resourceRoutes];
}
