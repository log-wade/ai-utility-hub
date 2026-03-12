import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import { SchedulingCtaLink } from "@/components/scheduling-cta-link";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

export const metadata = {
  title: "Our Methodology | Data Center Project Delivery Framework",
  description:
    "A 7-phase methodology for data center project delivery. Site selection through commissioning. Adapted by scale — edge, enterprise, campus. Published by NextGen Mission Critical.",
  alternates: {
    canonical: `${siteUrl}/methodology`,
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Seven Phases of Data Center Project Delivery",
  author: { "@type": "Organization", name: "NextGen Mission Critical" },
  publisher: {
    "@type": "Organization",
    name: "NextGen Mission Critical",
    url: siteUrl,
  },
  description:
    "A 7-phase methodology for data center project delivery. Discovery through turnover. Adapted by scale for edge, enterprise, colocation, and campus developments.",
  mainEntityOfPage: `${siteUrl}/methodology`,
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Deliver a Data Center Project",
  description:
    "A 7-phase methodology for mission-critical data center delivery, from discovery through Day One operations.",
  step: [
    {
      "@type": "HowToStep",
      name: "Discovery & Requirements",
      text: "Define capacity requirements, redundancy targets, power density, cooling constraints, budget envelope, and success criteria before site selection begins.",
    },
    {
      "@type": "HowToStep",
      name: "Site Selection & Due Diligence",
      text: "Evaluate sites using a power-first methodology. Assess utility capacity, interconnection timeline, fiber connectivity, zoning, and environmental conditions.",
    },
    {
      "@type": "HowToStep",
      name: "Design Oversight",
      text: "Review design deliverables at SD, DD, and CD milestones against the requirements document. Verify power distribution, cooling capacity, constructability, and budget alignment.",
    },
    {
      "@type": "HowToStep",
      name: "Preconstruction & Procurement",
      text: "Select GC, develop procurement strategy based on equipment lead times, establish baseline schedule with critical path analysis.",
    },
    {
      "@type": "HowToStep",
      name: "Construction Oversight",
      text: "Provide on-site quality monitoring, manage RFIs and submittals, evaluate change orders for scope-schedule-cost impact, and track monthly budget-to-actual.",
    },
    {
      "@type": "HowToStep",
      name: "Commissioning",
      text: "Execute Cx plan including component testing, subsystem testing, integrated systems testing under simulated load, and failure scenario validation.",
    },
    {
      "@type": "HowToStep",
      name: "Turnover & Day One Operations",
      text: "Deliver as-built documentation, O&M manuals, warranty consolidation, spare parts inventory, and operator training for independent facility operation.",
    },
  ],
};

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com";

const phases = [
  {
    id: "discovery",
    number: 1,
    title: "Discovery & Requirements",
    duration: "2–4 weeks",
    outputs: "Requirements document, project charter, success criteria",
    intro:
      "Before site selection begins, the project needs a single document that defines what success looks like. Capacity requirements. Redundancy targets. Power density. Cooling approach constraints. Timeline. Budget envelope.",
    closing:
      "This phase prevents the most expensive mistake in data center development: solving the wrong problem precisely.",
    bullets: [
      "Capacity requirements (kW, rack count, density per rack)",
      "Redundancy and tier targets",
      "Power density and cooling approach constraints",
      "Budget envelope and funding timeline",
      "Regulatory and compliance requirements",
      "Operational model (owner-operated, leased, colocation)",
    ],
  },
  {
    id: "site-selection",
    number: 2,
    title: "Site Selection & Due Diligence",
    duration: "8–12 weeks",
    outputs: "Site evaluation matrix, utility analysis, risk assessment",
    intro:
      "Power is the first filter. Not geography, not cost-per-acre, not proximity to demand. Every site evaluation begins with utility capacity, interconnection timeline, and cost-per-MW of delivered power.",
    closing:
      "A site with available land but a 4-year utility queue is not a viable site. A site with fast interconnection but insufficient fiber density limits tenant attraction. The evaluation matrix weights these factors against the requirements document from Phase 1.",
    bullets: [
      "Utility capacity and interconnection timeline",
      "Fiber connectivity (carrier diversity, latency to demand centers)",
      "Zoning and permitting pathway",
      "Environmental and geotechnical conditions",
      "Labor market for construction and operations",
      "Natural disaster exposure and insurance implications",
      "Tax incentives and jurisdictional considerations",
    ],
    note: "What we hold back for client engagements: Proprietary weighting model and scoring thresholds that determine go/no-go decisions.",
  },
  {
    id: "design",
    number: 3,
    title: "Design Oversight",
    duration: "4–6 months (SD through CD)",
    outputs: "Design review reports at SD, DD, and CD milestones",
    intro:
      "Design oversight is not design management. The architect and MEP engineer design the facility. We review every deliverable against the requirements document, flag deviations, and ensure the owner's operational intent survives the translation from specification to drawing.",
    closing:
      "The three most common design failures we catch: undersized electrical infrastructure that limits future density, cooling approaches that optimize first cost at the expense of PUE, and constructability issues that create change orders during build.",
    gates: [
      "Schematic Design (SD): Does the concept satisfy the requirements document?",
      "Design Development (DD): Are systems sized correctly? Are redundancy paths validated?",
      "Construction Documents (CD): Can this actually be built as drawn? Are specifications procurement-ready?",
    ],
    verify: [
      "Power distribution architecture and redundancy paths",
      "Cooling system capacity and efficiency projections",
      "Structural and spatial coordination (will it all fit?)",
      "Code compliance and AHJ requirements",
      "Constructability and sequencing feasibility",
      "Budget alignment (is the design still within the envelope?)",
    ],
  },
  {
    id: "preconstruction",
    number: 4,
    title: "Preconstruction & Procurement",
    duration: "2–4 months",
    outputs: "GC selection, equipment procurement strategy, baseline schedule",
    intro:
      "Preconstruction is where the project transitions from paper to commitment. GC selection, equipment procurement, and schedule baselining happen here. The decisions made in this phase determine the financial trajectory of the entire build.",
    closing:
      "Equipment lead times drive the critical path. A generator with a 40-week lead time ordered 2 weeks late pushes commissioning by 2 weeks — and every week of delayed commissioning is a week of delayed revenue.",
    bullets: [
      "GC qualification and bid evaluation",
      "Equipment procurement strategy (direct-buy vs. GC-furnished)",
      "Lead time tracking and procurement sequencing",
      "Baseline schedule development with critical path analysis",
      "Subcontractor prequalification",
      "Insurance and bonding verification",
    ],
  },
  {
    id: "construction",
    number: 5,
    title: "Construction Oversight",
    duration: "8–14 months (varies by scale and methodology)",
    outputs: "Monthly progress reports, QA documentation, change order log",
    intro:
      "Construction oversight means presence. Site visits. Submittal reviews. RFI management. Change order evaluation. Safety monitoring. The Owner's Rep is the owner's eyes on the ground — the role that ensures what gets built matches what was designed and what was paid for.",
    closing:
      "Change orders are the primary financial risk during construction. Not material cost increases. Not labor shortages. Change orders — because they compound. A $50K change order that shifts ductwork creates a $200K cascade through electrical and fire protection. We evaluate every change order against scope, schedule, and downstream impact before the owner approves.",
    bullets: [
      "Site walk and progress documentation",
      "Submittal and shop drawing review",
      "RFI tracking and resolution",
      "Change order evaluation (scope, cost, schedule impact)",
      "Schedule update and critical path monitoring",
      "Safety and quality assurance observations",
      "Monthly cost reporting and budget-to-actual tracking",
    ],
    costTable: [
      { scale: "Under 1MW", cost: "$12–15M/MW", duration: "6–10 months" },
      { scale: "1–5MW", cost: "$10–13M/MW", duration: "8–14 months" },
      { scale: "5–20MW", cost: "$8–11M/MW", duration: "12–18 months" },
      { scale: "20–50MW", cost: "$7–10M/MW", duration: "14–24 months" },
    ],
  },
  {
    id: "commissioning",
    number: 6,
    title: "Commissioning",
    duration: "6–8 weeks",
    outputs: "Cx plan, test scripts, IST results, punch list, turnover documentation",
    intro:
      "Commissioning is where the data center proves it can perform as designed. It is the most technically demanding phase — and the most commonly under-resourced.",
    closing:
      "A facility that passes commissioning operates as specified from Day One. A facility that skips or shortcuts commissioning discovers its failures in production — at the cost of uptime, revenue, and reputation.",
    sequence: [
      "Cx Plan Development — Define every system to be tested, every failure scenario to be validated, every performance threshold to be met",
      "Component Testing — Individual equipment startup and verification",
      "Subsystem Testing — Integrated testing within each discipline (electrical, mechanical, controls)",
      "Integrated Systems Testing (IST) — Full-facility testing under simulated load conditions, including failure scenarios",
      "Failure Scenario Validation — Utility loss, generator transfer, cooling failure, switchgear failure — every designed redundancy path is tested",
      "Punch List Resolution — Deficiencies identified, tracked, and resolved",
      "Turnover — Documentation, training, and operational handoff",
    ],
    cxTable: [
      { scale: "Under 5MW", cost: "$200K–$800K", duration: "4–6 weeks", complexity: "Moderate" },
      { scale: "5–20MW", cost: "$800K–$2M", duration: "6–8 weeks", complexity: "High" },
      { scale: "20–50MW", cost: "$2M–$4M", duration: "8–12 weeks", complexity: "Very High" },
    ],
  },
  {
    id: "turnover",
    number: 7,
    title: "Turnover & Day One Operations",
    duration: "2–4 weeks",
    outputs: "As-built documentation, O&M manuals, training completion, operational procedures",
    intro:
      "The project is not complete when commissioning passes. It is complete when the operations team can run the facility independently. Turnover includes as-built documentation, operations and maintenance manuals, vendor warranty consolidation, and operator training.",
    bullets: [
      "As-built drawings (architectural, structural, MEP, controls)",
      "Operations and maintenance manuals for all major systems",
      "Warranty documentation and vendor contact consolidation",
      "Spare parts inventory and recommended stock levels",
      "Standard operating procedures for normal and emergency operations",
      "Training completion records for all operational staff",
    ],
  },
];

const scaleCards = [
  {
    title: "Edge Deployments (Under 1MW)",
    body: "Single-building, often remote. Power procurement is the entire project. Compressed timelines. Modular or prefab builds predominate. Commissioning is streamlined but still rigorous — a 500kW facility with no redundant building has zero margin for error.",
  },
  {
    title: "Enterprise & AI Infrastructure (1–10MW)",
    body: "Purpose-built for a single operator. GPU-dense facilities demand liquid cooling analysis. Power density per rack drives the entire design. Timeline pressure is high — AI inference demand doesn't wait for construction delays.",
  },
  {
    title: "Colocation & Multi-Tenant (5–30MW)",
    body: "Phased deployment. Tenant-ready shell with fit-out flexibility. The methodology must account for variable density requirements, metering, and common infrastructure shared across tenants. Design oversight focuses on future-proofing.",
  },
  {
    title: "Campus Developments (20–50MW+)",
    body: "Multi-building, phased over years. The methodology scales into program management — coordinating multiple design teams, multiple GCs, and phased utility interconnections. A decision in Phase 1 Building A constrains Phase 3 Building D. Context continuity across phases is the primary value of full-lifecycle engagement.",
  },
];

const benchmarks = [
  { metric: "Total project cost ($/MW)", range: "$7M–$15M", notes: "Varies by scale, location, tier, cooling" },
  { metric: "Construction duration", range: "6–24 months", notes: "Scale and methodology dependent" },
  { metric: "Commissioning cost", range: "$200K–$4M", notes: "Scales with facility complexity" },
  { metric: "Owner's Rep fee", range: "2–4% of project cost", notes: "Scope and service tier dependent" },
  { metric: "Typical project savings with OR", range: "10–15%", notes: "Through avoided change orders and optimized procurement" },
  { metric: "Site selection duration", range: "8–12 weeks", notes: "Power availability drives timeline" },
  { metric: "Design phase (SD through CD)", range: "4–6 months", notes: "Complexity dependent" },
  { metric: "Commissioning duration", range: "4–12 weeks", notes: "Scale and IST complexity dependent" },
];

function Table({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full min-w-[320px] border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  );
}

export default function MethodologyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="border-b border-border px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              Our Methodology
            </p>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              Seven Phases. One Methodology. Every Scale.
            </h1>
            <p className="text-lg text-foreground-secondary">
              Data center delivery follows a sequence. Each phase generates
              decisions that constrain every phase after it. The methodology
              exists to make those decisions with precision — whether the
              project is a 2MW edge deployment or a 50MW phased campus.
            </p>
          </div>
        </section>

        {/* Premise */}
        <section className="border-b border-border bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              Why Methodology Matters
            </p>
            <div className="space-y-4 text-foreground-secondary">
              <p className="leading-relaxed">
                Most data center projects don&apos;t fail during construction.
                They fail during the decisions that precede construction.
              </p>
              <p className="leading-relaxed">
                A site selected without power-first analysis locks the project
                into a 3–5 year utility queue. A design approved without
                constructability review creates change orders during steel
                erection. A cooling specification chosen without lifecycle
                cost analysis costs seven figures over a decade.
              </p>
              <p className="leading-relaxed">
                The methodology is the countermeasure. It sequences decisions so
                each phase informs the next, surfaces risks before they become
                costs, and ensures every stakeholder operates against the same
                set of constraints. It is not a checklist. It is an operating
                system for project delivery.
              </p>
            </div>
          </div>
        </section>

        {/* Seven Phases */}
        <section className="border-b border-border px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              The Framework
            </p>
            <p className="mb-12 text-foreground-secondary">
              Every data center project — regardless of scale, location, or
              build methodology — moves through the same seven phases. What
              changes between a 2MW edge facility and a 30MW campus is not the
              sequence. It is the depth, duration, and complexity within each
              phase.
            </p>

            <div className="space-y-16">
              {phases.map((phase) => (
                <article
                  key={phase.id}
                  id={phase.id}
                  className="scroll-mt-24"
                >
                  <div className="flex flex-col gap-6 sm:flex-row sm:gap-8">
                    <div className="flex shrink-0 items-start gap-3 sm:flex-col sm:gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-primary/15 text-sm font-bold text-brand-primary">
                        {phase.number}
                      </span>
                      <div>
                        <h2 className="text-xl font-semibold">{phase.title}</h2>
                        <p className="text-sm text-brand-primary">
                          {phase.duration}
                        </p>
                        <p className="mt-1 text-xs text-foreground-muted">
                          {phase.outputs}
                        </p>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1 space-y-4">
                      <p className="text-foreground-secondary">
                        {phase.intro}
                      </p>
                      {phase.closing && (
                        <p className="text-foreground-secondary">
                          {phase.closing}
                        </p>
                      )}
                      {phase.gates && (
                        <>
                          <p className="font-medium text-foreground-primary">
                            Review gates:
                          </p>
                          <ul className="list-disc space-y-1 pl-5 text-foreground-secondary">
                            {phase.gates.map((g, i) => (
                              <li key={i}>{g}</li>
                            ))}
                          </ul>
                          <p className="font-medium text-foreground-primary">
                            At each gate, we verify:
                          </p>
                          <ul className="list-disc space-y-1 pl-5 text-foreground-secondary">
                            {phase.verify?.map((v, i) => (
                              <li key={i}>{v}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {phase.sequence && (
                        <>
                          <p className="font-medium text-foreground-primary">
                            Commissioning sequence:
                          </p>
                          <ol className="list-decimal space-y-1 pl-5 text-foreground-secondary">
                            {phase.sequence.map((s, i) => (
                              <li key={i}>{s}</li>
                            ))}
                          </ol>
                        </>
                      )}
                      {phase.bullets && (
                        <>
                          <p className="font-medium text-foreground-primary">
                            {phase.number === 1 && "What we document:"}
                            {phase.number === 2 && "Evaluation criteria:"}
                            {phase.number === 4 && "What we manage:"}
                            {phase.number === 5 && "Weekly activities:"}
                            {phase.number === 7 && "Turnover deliverables:"}
                          </p>
                          <ul className="list-disc space-y-1 pl-5 text-foreground-secondary">
                            {phase.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        </>
                      )}
                      {phase.note && (
                        <p className="rounded border border-border bg-background-elevated/50 px-3 py-2 text-sm italic text-foreground-muted">
                          {phase.note}
                        </p>
                      )}
                      {phase.costTable && (
                        <div className="pt-2">
                          <p className="mb-2 font-medium text-foreground-primary">
                            Cost benchmarks (published ranges):
                          </p>
                          <Table className="rounded-lg border border-border">
                            <thead>
                              <tr className="border-b border-border bg-background-elevated">
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  Scale
                                </th>
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  Typical $/MW
                                </th>
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  Construction Duration
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {phase.costTable.map((row, i) => (
                                <tr
                                  key={i}
                                  className="border-b border-border last:border-0"
                                >
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.scale}
                                  </td>
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.cost}
                                  </td>
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.duration}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </Table>
                          <p className="mt-2 text-xs italic text-foreground-muted">
                            These are order-of-magnitude ranges. Actual costs
                            vary by location, tier, cooling approach, and build
                            methodology.
                          </p>
                        </div>
                      )}
                      {phase.cxTable && (
                        <div className="pt-2">
                          <p className="mb-2 font-medium text-foreground-primary">
                            Commissioning scope by scale:
                          </p>
                          <Table className="rounded-lg border border-border">
                            <thead>
                              <tr className="border-b border-border bg-background-elevated">
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  Scale
                                </th>
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  Typical Cx Cost
                                </th>
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  Cx Duration
                                </th>
                                <th className="px-4 py-3 font-medium text-foreground-primary">
                                  IST Complexity
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {phase.cxTable.map((row, i) => (
                                <tr
                                  key={i}
                                  className="border-b border-border last:border-0"
                                >
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.scale}
                                  </td>
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.cost}
                                  </td>
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.duration}
                                  </td>
                                  <td className="px-4 py-3 text-foreground-secondary">
                                    {row.complexity}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </Table>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Scale Adaptation */}
        <section className="border-b border-border bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              Scale Adaptation
            </p>
            <p className="mb-10 text-foreground-secondary">
              The seven phases are constant. The methodology within each phase
              adapts to three variables: project scale, operational model, and
              build methodology.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {scaleCards.map((card) => (
                <Card key={card.title} className="p-6">
                  <h3 className="mb-2 font-semibold text-foreground-primary">
                    {card.title}
                  </h3>
                  <p className="text-foreground-secondary">{card.body}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* AI in Our Workflow */}
        <section className="border-b border-border px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              AI in Our Workflow
            </p>
            <p className="mb-6 text-foreground-secondary">
              AI is a practice within the methodology, not a product we sell. It
              amplifies analysis across every phase — but never replaces the
              judgment that mission-critical facilities demand.
            </p>
            <p className="mb-3 font-medium text-foreground-primary">
              How we use AI in project delivery:
            </p>
            <ul className="mb-6 list-disc space-y-1 pl-5 text-foreground-secondary">
              <li>
                <strong>Site evaluation:</strong> AI-powered analysis of utility
                data, interconnection timelines, and regulatory environments to
                accelerate due diligence
              </li>
              <li>
                <strong>Design review:</strong> Automated cross-referencing of
                specifications against requirements documents and industry
                standards
              </li>
              <li>
                <strong>Cost analysis:</strong> Pattern matching against
                historical project data to identify cost anomalies and benchmark
                deviations
              </li>
              <li>
                <strong>Schedule optimization:</strong> Critical path analysis
                with lead time variability modeling
              </li>
              <li>
                <strong>Commissioning:</strong> Test script generation and IST
                scenario planning based on system topology
              </li>
            </ul>
            <p className="mb-6 text-foreground-secondary">
              <strong>What AI does not do in our workflow:</strong> Make
              decisions. Approve change orders. Accept design compromises.
              Override engineering judgment. AI surfaces information. People
              make calls.
            </p>
            <p className="text-foreground-secondary">
              We also publish 8 open-source MCP-powered engineering calculation
              tools — cooling load, power sizing, tier classification, GPU
              cooling, UPS sizing, and more. These are available to any AI
              client and any operator.{" "}
              <Link
                href="/services/ai-tools"
                className="font-medium text-brand-primary hover:underline"
              >
                View AI Tools →
              </Link>
            </p>
          </div>
        </section>

        {/* Benchmarks */}
        <section className="border-b border-border bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
              Benchmarks
            </p>
            <p className="mb-8 text-foreground-secondary">
              We publish benchmarks because informed owners make better
              decisions. These are industry ranges derived from project data and
              published sources — not proprietary client data.
            </p>
            <Table className="rounded-lg border border-border">
              <thead>
                <tr className="border-b border-border bg-background-primary">
                  <th className="px-4 py-3 font-medium text-foreground-primary">
                    Metric
                  </th>
                  <th className="px-4 py-3 font-medium text-foreground-primary">
                    Range
                  </th>
                  <th className="px-4 py-3 font-medium text-foreground-primary">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody>
                {benchmarks.map((row, i) => (
                  <tr
                    key={i}
                    className="border-b border-border last:border-0"
                  >
                    <td className="px-4 py-3 text-foreground-secondary">
                      {row.metric}
                    </td>
                    <td className="px-4 py-3 text-foreground-secondary">
                      {row.range}
                    </td>
                    <td className="px-4 py-3 text-foreground-muted">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-2xl font-semibold">
              Discuss your project.
            </h2>
            <p className="mb-8 text-foreground-secondary">
              One conversation. No obligation. We&apos;ll tell you where in the
              seven phases your project sits — and what the next decision should
              be.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <SchedulingCtaLink
                href={CALENDLY_URL}
                source="methodology_page"
                className="inline-flex h-12 items-center justify-center rounded-lg bg-brand-primary px-6 font-semibold text-background-primary transition-opacity hover:opacity-90"
              >
                Schedule a Call
              </SchedulingCtaLink>
              <Link href="/services">
                <Button variant="outline" size="lg">
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
