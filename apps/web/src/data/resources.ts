export interface Resource {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  featured: boolean;
}

export const resources: Resource[] = [
  {
    slug: "why-every-sub-5mw-project-needs-owners-rep",
    title:
      "Why Every Sub-5MW Data Center Project Needs an Owner's Representative",
    excerpt:
      "First-time data center builders underestimate the complexity of a ground-up build. Here's why independent, owner-aligned project oversight consistently saves 10–15% on total project costs.",
    category: "Strategy",
    date: "February 20, 2026",
    featured: true,
  },
  {
    slug: "sub-5mw-vs-hyperscale-whats-actually-different",
    title: "Sub-5MW vs Hyperscale: What's Actually Different",
    excerpt:
      "Sub-5MW facilities aren't scaled-down hyperscale—they have different economics, timelines, risk profiles, and design tradeoffs. Here's what matters for owners and operators.",
    category: "Strategy",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "power-is-the-new-real-estate",
    title:
      "Power Is the New Real Estate: How to Secure Reliable Energy for Your Sub-5MW Data Center",
    excerpt:
      "Power availability has surpassed land and capital as the top constraint on new data center development. Here's how sub-5MW operators can navigate the power landscape without getting stranded.",
    category: "Power",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "the-inference-shift",
    title:
      "The Inference Shift: Why Sub-5MW Facilities Are the Backbone of the AI Edge",
    excerpt:
      "The AI industry is pivoting from centralized training clusters to distributed inference at the edge. Sub-5MW facilities are exactly what this shift demands.",
    category: "AI & Edge",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "modular-prefab-or-stick-built",
    title:
      "Modular, Prefab, or Stick-Built? A Decision Framework for Sub-5MW Data Centers",
    excerpt:
      "One of the most consequential early decisions in any data center project is the build methodology. Here's a structured framework for getting it right.",
    category: "Design",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "beyond-air-cooling",
    title:
      "Beyond Air Cooling: Navigating Liquid Cooling for GPU-Dense Sub-5MW Facilities",
    excerpt:
      "AI hardware is pushing rack densities past what air can handle. Here's what sub-5MW operators need to know about liquid cooling before committing to an approach.",
    category: "Cooling",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "winning-community-support",
    title:
      "Winning Community Support: How to Navigate Data Center Permitting Without the Backlash",
    excerpt:
      "Community opposition has killed more data center projects than engineering failures. Here's how to navigate permitting, earn local support, and avoid the political landmines.",
    category: "Permitting",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "controlling-costs-in-data-center-construction",
    title:
      "Controlling Costs in the $11.3M-per-MW Era: A Budget Management Playbook for Sub-5MW Builds",
    excerpt:
      "Data center construction costs have reached historic highs. Here's a practical playbook for sub-5MW developers to manage budgets without sacrificing quality or reliability.",
    category: "Cost",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "the-commissioning-playbook",
    title:
      "The Commissioning Playbook: Ensuring Your Sub-5MW Data Center Delivers on Day One",
    excerpt:
      "Commissioning is where your data center proves it can perform as designed. Here's the complete playbook for getting it right—from Cx plan to Day One.",
    category: "Commissioning",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "sustainable-by-design",
    title:
      "Sustainable by Design: Water-Smart Cooling and Carbon Strategy for Sub-5MW Data Centers",
    excerpt:
      "Sustainability is no longer optional—it's a permitting requirement, a tenant demand, and a competitive differentiator. Here's how sub-5MW operators can build green without sacrificing reliability.",
    category: "Sustainability",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "from-zero-to-operational",
    title:
      "From Zero to Operational: The Complete Roadmap for First-Time Data Center Developers",
    excerpt:
      "Building your first data center is a 12–24 month journey through unfamiliar territory. Here's the complete roadmap—from business case to ribbon-cutting.",
    category: "Planning",
    date: "February 20, 2026",
    featured: false,
  },
  {
    slug: "sub-5mw-planning-guide",
    title: "Sub-5MW Planning Guide",
    excerpt:
      "A practical framework for first-time data center builders. Site selection, budgeting, and timeline considerations.",
    category: "Planning",
    date: "Coming Soon",
    featured: false,
  },
  {
    slug: "cost-per-mw-benchmarks",
    title: "Cost-per-MW Benchmarking",
    excerpt:
      "Industry benchmarks for sub-5MW facility builds. Facility type, location, tier, and cooling impacts.",
    category: "Cost",
    date: "Coming Soon",
    featured: false,
  },
  {
    slug: "modular-vs-traditional",
    title: "Modular vs. Traditional: A Decision Framework",
    excerpt:
      "When to choose modular builds vs. traditional stick-built. Speed, cost, and operational considerations.",
    category: "Design",
    date: "Coming Soon",
    featured: false,
  },
  {
    slug: "commissioning-checklist",
    title: "Commissioning Checklist",
    excerpt:
      "Key milestones and verification steps for data center commissioning and integrated systems testing.",
    category: "Commissioning",
    date: "Coming Soon",
    featured: false,
  },
  {
    slug: "edge-ai-infrastructure",
    title: "Edge AI Infrastructure Considerations",
    excerpt:
      "GPU-dense racks, liquid cooling, power density — what sub-5MW builders need to know for AI workloads.",
    category: "Edge",
    date: "Coming Soon",
    featured: false,
  },
];

/** Published resources (excluding "Coming Soon") */
const published = resources.filter((r) => r.date !== "Coming Soon");

/**
 * Returns 2–3 resources for the homepage "Latest from the blog" section.
 * Puts the featured resource first, then fills with published non-featured items.
 */
export function getFeaturedForHomepage(limit = 3): Resource[] {
  const featured = published.find((r) => r.featured);
  const rest = published.filter((r) => !r.featured);
  const combined = featured ? [featured, ...rest] : rest;
  return combined.slice(0, limit);
}
