import { notFound } from "next/navigation";
import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";
import { ServiceSpecialistCTA } from "@/components/service-specialist-cta";

type ExpandedContent = {
  process?: { heading: string; paragraphs: string[] }[];
  whyThisMatters?: string[];
  timeline?: { phase: string; duration: string; notes?: string }[];
  caseExamples?: { scenario: string; outcome: string }[];
};

const services: Record<
  string,
  {
    title: string;
    description: string;
    items: string[];
    phases: { title: string; desc: string }[];
    specialist: string;
    expandedContent?: ExpandedContent;
  }
> = {
  "owners-representative": {
    title: "Owner's Representative",
    description:
      "Independent, owner-aligned project oversight from site selection through commissioning. We represent your interests exclusively — not the contractor's timeline, architect's design vision, or vendor's sales quota. Every decision, every dollar, every deadline.",
    items: [
      "Full-lifecycle representation across all five service phases",
      "Site selection and due diligence with power-first evaluation",
      "Design oversight ensuring specifications meet operational requirements",
      "Budget and schedule management with cost-per-MW benchmarking",
      "Construction oversight with daily site presence and quality assurance",
      "Commissioning from Cx plan through integrated systems testing",
    ],
    phases: [
      { title: "Site Selection", desc: "Power, connectivity, zoning, team assembly" },
      { title: "Design Oversight", desc: "SD, DD, CD review, value engineering" },
      { title: "Budget & Schedule", desc: "Baseline, tracking, change management" },
      { title: "Construction Oversight", desc: "Quality, RFIs, safety, logistics" },
      { title: "Commissioning", desc: "Cx plan, IST, failure scenarios, turnover" },
    ],
    specialist: "Project Manager",
    expandedContent: {
      process: [
        {
          heading: "How We Engage",
          paragraphs: [
            "Our engagement begins with a discovery call to understand your project scope, timeline, and constraints. Whether you're evaluating your first site or preparing for turnover, we tailor our involvement to your needs. Many clients start with site selection and design oversight, then add construction and commissioning as the project advances. Full-lifecycle engagement is available for clients who want a single partner from day one through Day One operations.",
            "We work on a fee basis tied to project cost — typically 2–4% of total project cost depending on scope and service tier. Industry data shows projects with independent owner's representation deliver 10–15% savings on total project cost. For a 3MW facility at current construction costs (~$11.3M per MW), that translates to $3.4M–$5.1M in savings against the Owner's Rep fee — meaning the Owner's Rep pays for itself several times over.",
          ],
        },
        {
          heading: "Owner-Aligned Only",
          paragraphs: [
            "Unlike architects, engineers, or general contractors, we have no design fees, construction margins, or vendor relationships to protect. Our incentive is your project success. We advocate for your budget, schedule, and performance requirements across every phase. When we flag a design issue, recommend a different contractor, or push back on a change order, it's because we're weighing the decision solely against your interests.",
          ],
        },
      ],
      whyThisMatters: [
        "Data center developers — whether building their first edge facility or their tenth campus — often lack the independent oversight needed to keep every stakeholder aligned. Without it, a single misaligned decision — specifying the wrong cooling approach, undersizing electrical infrastructure, or choosing a contractor without mission-critical experience — can cascade into six- or seven-figure consequences.",
        "Mission-critical facilities have no margin for error. A 2MW edge deployment has no redundant building to absorb an outage. A 20MW phased campus has no room for compounding design drift across phases. The methodology adapts to scale — edge deployments, AI inference infrastructure, enterprise builds, colocation, and campus developments.",
        "Full-lifecycle representation adds another dimension: context carries across phases. When we manage site selection, we know what the design team will need from the programming document. When we oversee construction, we know what commissioning will require for IST. No handoff gaps, no re-explaining requirements, no institutional knowledge walking out the door between phases.",
      ],
      timeline: [
        { phase: "Site selection & due diligence", duration: "8–12 weeks", notes: "Power availability, fiber, zoning, team assembly" },
        { phase: "Design (SD through CD)", duration: "4–6 months", notes: "Schematic, development, construction documents" },
        { phase: "Permitting", duration: "2–6 months", notes: "Varies by jurisdiction" },
        { phase: "Construction", duration: "8–14 months", notes: "Depends on scope and build methodology" },
        { phase: "Commissioning", duration: "6–8 weeks", notes: "Component testing, IST, turnover" },
      ],
      caseExamples: [
        {
          scenario: "An AI inference operator needed to evaluate three potential sites across two states. Power availability and interconnection timelines varied by two years between sites. Without power-first analysis, they would have committed to a site with a 4-year queue.",
          outcome: "Our due diligence identified a utility substation with available capacity and a 14-month interconnection timeline. The operator secured the right site and avoided a multi-year delay. Project went live 18 months from site selection.",
        },
        {
          scenario: "A first-time developer engaged us for construction oversight. The GC proposed a cooling equipment substitution that would have reduced upfront cost but increased PUE and operating costs by 15% annually.",
          outcome: "We flagged the substitution during submittal review, quantified the lifecycle cost impact, and worked with the team to source the originally specified equipment. The owner avoided $2.1M in excess operating costs over 10 years.",
        },
        {
          scenario: "For a 20MW phased campus deployment, the same preconstruction methodology identified a utility interconnection strategy that consolidated three separate service requests into a single phased delivery — reducing interconnection costs and aligning power availability with the build schedule.",
          outcome: "The consolidated approach saved $4.2M in interconnection fees and eliminated a 14-month gap between Phase 1 power delivery and Phase 2 construction start. Methodology scales with the project.",
        },
      ],
    },
  },
  "site-selection": {
    title: "Site Selection & Due Diligence",
    description:
      "We lay the groundwork before a single shovel hits dirt. Our preconstruction services ensure your project starts with a clear scope, realistic budget, and vetted team — eliminating the surprises that derail mission-critical builds.",
    items: [
      "Site evaluation and selection criteria specific to mission-critical data center requirements",
      "Due diligence on power availability, fiber connectivity, and zoning",
      "Programming and requirements documentation",
      "Contractor and vendor prequalification",
      "Budget development with cost-per-MW benchmarking",
      "Schedule development with realistic milestone planning",
    ],
    phases: [
      { title: "Site Analysis", desc: "Power, connectivity, zoning, environmental" },
      { title: "Requirements", desc: "Capacity, redundancy tier, growth path" },
      { title: "Team Assembly", desc: "Architect, MEP, GC prequalification" },
      { title: "Budget Lock", desc: "Validated estimate with contingency" },
      { title: "Schedule Set", desc: "Critical path with milestone gates" },
    ],
    specialist: "Site Selection Specialist",
    expandedContent: {
      process: [
        {
          heading: "Power-First Evaluation",
          paragraphs: [
            "Power availability has surpassed land and capital as the top constraint on new data center development. Utility queue times in core markets stretch 3–5 years, and interconnection costs can vary by orders of magnitude depending on location. Our site selection process starts with power — understanding which utilities have available capacity, which substations can serve your load without upgrades, and what the interconnection timeline and cost look like — before committing to a parcel. Power-first evaluation prevents the most expensive mistake in modern data center development: securing a site only to discover the power timeline or cost makes the project uneconomical.",
            "We document power availability, transformer requirements, metering options, and backup generation constraints for each candidate site. This intelligence informs not only site selection but also design assumptions and schedule milestones.",
          ],
        },
        {
          heading: "Requirements Documentation",
          paragraphs: [
            "Before design begins, we capture and document your operational requirements: capacity (MW), redundancy tier (N, N+1, 2N), growth path, density assumptions, and any technology constraints (e.g., liquid cooling readiness). This programming document becomes the baseline against which every design decision is evaluated. Ambiguous requirements lead to scope creep, change orders, and budget overruns. Clear requirements lock scope early.",
            "We also evaluate fiber connectivity, zoning constraints, and environmental factors. A site with perfect power may have a fiber route that adds six months. A zoning variance may restrict backup generator placement. Environmental due diligence can uncover contamination or wetland issues that affect buildable area. Our deliverables include a consolidated due diligence report with clear go/no-go recommendations and risk mitigation options for each finding.",
          ],
        },
      ],
      whyThisMatters: [
        "Mission-critical projects can't absorb preventable surprises. A utility queue delay of 18 months, an environmental finding that requires remediation, or a contractor who lacks data center experience — any of these can derail a project at any scale. Our due diligence is designed for operators who need independent technical oversight and market intelligence from day one.",
        "First-time data center builders underestimate the complexity of site selection. Power, fiber, zoning, environmental, and team assembly are interdependent. A site that looks perfect on paper may have a zoning restriction that prevents backup generators, or a fiber route that adds six months to connectivity. We map these dependencies before you commit.",
      ],
      timeline: [
        { phase: "Site identification & screening", duration: "2–4 weeks", notes: "Criteria development, initial candidate list" },
        { phase: "Power due diligence", duration: "2–4 weeks", notes: "Utility coordination, interconnection feasibility" },
        { phase: "Full due diligence", duration: "3–4 weeks", notes: "Fiber, zoning, environmental, title" },
        { phase: "Requirements & team assembly", duration: "2–3 weeks", notes: "Programming doc, architect/MEP/GC prequalification" },
        { phase: "Budget & schedule lock", duration: "1–2 weeks", notes: "Validated estimate, milestone plan" },
      ],
      caseExamples: [
        {
          scenario: "An enterprise operator evaluating a 2MW edge site assumed fiber was available because the parcel was in a business park. Our connectivity due diligence revealed the nearest meet-me room was 8 miles away and the build required two jurisdictional permits.",
          outcome: "We quantified the 6-month fiber delay and $180K build cost. The owner negotiated a lower purchase price to offset the capital outlay and aligned the schedule with the fiber delivery date. No surprises at construction start.",
        },
        {
          scenario: "A developer had three sites under consideration. Each had different power availability, utility rates, and interconnection timelines. The lowest-priced land had the longest power queue.",
          outcome: "We modeled total cost of ownership including power delay (revenue impact), interconnection fees, and utility rates. The second-ranked site by land price delivered the best NPV. Site selection was driven by data, not intuition.",
        },
      ],
    },
  },
  "design-oversight": {
    title: "Design Oversight",
    description:
      "We manage your design team to ensure every specification meets your operational requirements — not just code minimums. For mission-critical facilities, getting the design right the first time is critical to avoiding costly change orders.",
    items: [
      "Architect and MEP engineer coordination and oversight",
      "Design review at each phase (SD, DD, CD)",
      "Constructability review to catch issues before they hit the field",
      "Power and cooling design validation for your density requirements",
      "Modular vs. traditional build evaluation",
      "Value engineering without compromising reliability",
    ],
    phases: [
      { title: "Schematic Design", desc: "Concept validation and scope alignment" },
      { title: "Design Development", desc: "Systems detail, equipment spec review" },
      { title: "Construction Docs", desc: "Bid-ready drawings, spec coordination" },
      { title: "Permitting", desc: "Jurisdictional review support" },
    ],
    specialist: "Architect",
  },
  "budget-schedule": {
    title: "Budget & Schedule Management",
    description:
      "Mission-critical projects demand disciplined cost and schedule management regardless of scale. We bring rigorous financial oversight so your project delivers on time and on budget.",
    items: [
      "Monthly cost reporting with forecast-to-complete analysis",
      "Change order evaluation and negotiation",
      "Schedule tracking with critical path monitoring",
      "Procurement strategy and bid leveling",
      "Cost-per-MW benchmarking against industry data",
      "Contingency management and risk-adjusted forecasting",
    ],
    phases: [
      { title: "Budget Baseline", desc: "Validated estimate with line-item detail" },
      { title: "Monthly Tracking", desc: "Committed vs. spent vs. forecast" },
      { title: "Change Management", desc: "Review, negotiate, approve/reject" },
      { title: "Schedule Gates", desc: "Milestone verification and acceleration" },
      { title: "Final Reconciliation", desc: "Closeout accounting and lessons learned" },
    ],
    specialist: "PM",
  },
  "construction-oversight": {
    title: "Construction Oversight",
    description:
      "We're on site representing your interests — not the contractor's. Our team monitors quality, manages the schedule, and ensures every installation meets the standard your mission-critical facility demands.",
    items: [
      "Daily site presence and progress documentation",
      "Quality assurance inspections at every critical milestone",
      "RFI and submittal management to prevent design drift",
      "Change order review and cost negotiation",
      "Safety program oversight",
      "Logistics and procurement coordination",
    ],
    phases: [
      { title: "Mobilization", desc: "GC onboarding, site logistics setup" },
      { title: "Structural", desc: "Foundation, steel, enclosure QA" },
      { title: "MEP Rough-In", desc: "Power, cooling, fire suppression install" },
      { title: "Systems Install", desc: "UPS, generators, switchgear, HVAC" },
      { title: "Finishes & Punchlist", desc: "Closeout, deficiency resolution" },
    ],
    specialist: "Contractor",
  },
  commissioning: {
    title: "Commissioning",
    description:
      "Commissioning is where a data center proves it can operate as designed. We manage the entire Cx process — from scripts to integrated systems testing — so you have confidence on day one.",
    items: [
      "Commissioning plan development and Cx agent coordination",
      "Factory witness testing for critical equipment",
      "Individual component startup and verification",
      "Integrated systems testing (IST) management",
      "Failure scenario testing and redundancy validation",
      "Turnover documentation and operations training",
    ],
    phases: [
      { title: "Cx Planning", desc: "Script development, agent selection" },
      { title: "Component Testing", desc: "Individual system startup and verification" },
      { title: "Integrated Testing", desc: "Full-facility IST under load" },
      { title: "Failure Scenarios", desc: "Redundancy and failover validation" },
      { title: "Turnover", desc: "Ops training, documentation handoff" },
    ],
    specialist: "Commissioning Specialist",
    expandedContent: {
      process: [
        {
          heading: "The Five Levels of Commissioning",
          paragraphs: [
            "Commissioning is the systematic process of verifying that every system in your facility — electrical, mechanical, controls, fire protection, security — operates as designed, under load, including under failure conditions. It's the difference between a building that looks done and a facility that actually works. Our process moves through five levels: factory witness testing, installation verification, component functional testing, integrated systems testing (IST), and performance verification with turnover.",
            "IST is where commissioning reveals its true value. We verify that all systems work together, simultaneously, under realistic operating conditions, including planned failure scenarios. What happens when Utility Feed A drops and the generator must start, the ATS must transfer, the UPS must ride through, and the cooling system must continue operating — all at the same time? IST provides the answer. Without it, you're hoping your systems will coordinate correctly. Hope is not a reliability strategy.",
          ],
        },
        {
          heading: "Effective Commissioning Starts During Design",
          paragraphs: [
            "Commissioning planning should begin alongside design, not after construction. A commissioning plan developed during design defines the verification criteria the design must enable — you can't test what you can't measure. It also identifies design decisions that affect testability: isolation points, monitoring requirements, and control sequence documentation. Design review by the commissioning agent often surfaces deficiencies that would otherwise be discovered during Cx — when they're far more expensive to fix. A missing isolation valve that costs $500 during construction can cost $50,000 to add after the facility is operational.",
            "Commissioning typically costs 2–4% of total project cost — approximately $200,000–$800,000 for facilities under 5MW, and $1M–$4M for 10–50MW campuses, depending on complexity and redundancy level. This includes the commissioning agent's fees, load bank rental, fuel for generator testing, and contractor support labor. Budget commissioning from the beginning; protect that schedule from compression when construction runs long. The facilities with the fewest operational issues in their first five years are, consistently, the ones commissioned most rigorously.",
          ],
        },
      ],
      whyThisMatters: [
        "The stakes in mission-critical facilities are absolute. A single-building data center has no fallback. When it goes down, everything it supports goes dark. A single point of failure in power or cooling can take down the entire operation. Whether it's a 2MW edge facility or a 30MW campus phase, rigorous commissioning isn't an expense to minimize — it's the final and most critical investment in reliability.",
        "Commissioning is the most overlooked and under-budgeted phase of data center construction, yet it's the phase that determines whether the facility actually performs as designed. Compressed construction schedules often leave Cx as the sacrificial phase, and many builders underestimate what 'done' means. We ensure commissioning is planned, budgeted, and protected from schedule compression.",
      ],
      timeline: [
        { phase: "Cx plan development", duration: "2–3 weeks", notes: "During design; scripts, criteria, agent coordination" },
        { phase: "Factory witness testing", duration: "1–2 weeks", notes: "At manufacturer; generators, UPS, switchgear, chillers" },
        { phase: "Installation verification", duration: "Ongoing", notes: "During construction; as equipment is installed" },
        { phase: "Component functional testing", duration: "2–3 weeks", notes: "Individual system startup, load bank testing" },
        { phase: "Integrated systems testing", duration: "2–4 weeks", notes: "Full-facility IST under load, failure scenarios" },
        { phase: "Turnover & ops training", duration: "1–2 weeks", notes: "Documentation, training, handoff" },
      ],
      caseExamples: [
        {
          scenario: "During IST at a 1.5MW edge facility, the automatic transfer switch transferred correctly under no-load conditions but failed to complete transfer when the facility was at 70% load. The generator started, but the ATS relay logic had a timing gap under block load.",
          outcome: "The deficiency would have caused an outage on first real utility failure. We documented the failure, worked with the vendor to correct the logic, re-tested to full acceptance criteria, and updated the emergency procedures. The facility went live with verified failover behavior.",
        },
        {
          scenario: "A developer had budgeted 3 weeks for commissioning. Construction ran 6 weeks late, and the GC proposed compressing Cx to 2 weeks to hit the target go-live date.",
          outcome: "We pushed back: a compressed construction schedule increases the likelihood of installation defects, so commissioning should be more thorough, not less. We preserved the 6-week Cx window, caught and resolved four critical issues during IST, and delivered a facility that performed correctly from Day One instead of one that would have failed under first real load.",
        },
      ],
    },
  },
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services[slug];
  if (!s) return { title: "Service | NextGen Mission Critical" };
  return {
    title: `${s.title} | NextGen Mission Critical`,
    description: s.description.slice(0, 160),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services[slug];
  if (!s) notFound();

  return (
    <main className="min-h-screen">
      <section className="border-b border-border px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/services"
            className="mb-6 inline-block text-sm text-foreground-muted hover:text-brand-primary"
          >
            ← All services
          </Link>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            {s.title}
          </h1>
          <p className="text-lg text-foreground-secondary">{s.description}</p>
        </div>
      </section>

      <section className="border-b border-border bg-background-elevated px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-xl font-semibold">What we deliver</h2>
              <ul className="space-y-3">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-foreground-secondary"
                  >
                    <span className="mt-1 text-brand-primary">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card className="p-6">
              <h2 className="mb-6 text-xl font-semibold">Phase overview</h2>
              <div className="space-y-4">
                {s.phases.map((p, i) => (
                  <div key={p.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-sm font-bold text-brand-primary">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="font-semibold">{p.title}</h3>
                      <p className="text-sm text-foreground-muted">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div className="mt-8">
            <ServiceSpecialistCTA serviceTitle={s.title} specialist={s.specialist} />
          </div>
        </div>
      </section>

      {s.expandedContent?.process && (
        <section className="border-b border-border px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            {s.expandedContent.process.map((block, i) => (
              <div key={i} className={i > 0 ? "mt-10" : ""}>
                <h2 className="mb-4 text-2xl font-semibold">{block.heading}</h2>
                <div className="space-y-4 text-foreground-secondary">
                  {block.paragraphs.map((p, j) => (
                    <p key={j} className="leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {s.expandedContent?.whyThisMatters && s.expandedContent.whyThisMatters.length > 0 && (
        <section className="border-b border-border bg-background-elevated px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-2xl font-semibold">Why This Matters</h2>
            <div className="space-y-4 text-foreground-secondary">
              {s.expandedContent.whyThisMatters.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.expandedContent?.timeline && s.expandedContent.timeline.length > 0 && (
        <section className="border-b border-border px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-2xl font-semibold">Typical Timeline</h2>
            <ul className="space-y-4">
              {s.expandedContent.timeline.map((t, i) => (
                <li key={i} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="min-w-[10rem] font-medium">{t.phase}</span>
                  <span className="text-brand-primary">{t.duration}</span>
                  {t.notes && (
                    <span className="text-sm text-foreground-muted">— {t.notes}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {s.expandedContent?.caseExamples && s.expandedContent.caseExamples.length > 0 && (
        <section className="border-b border-border bg-background-elevated px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-6 text-2xl font-semibold">How This Plays Out</h2>
            <div className="space-y-8">
              {s.expandedContent.caseExamples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-border p-6"
                >
                  <p className="mb-3 font-medium text-foreground-secondary">Scenario</p>
                  <p className="mb-4 leading-relaxed">{ex.scenario}</p>
                  <p className="font-medium text-brand-primary">Outcome</p>
                  <p className="leading-relaxed text-foreground-secondary">{ex.outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-4 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">Ready to discuss your project?</h2>
          <p className="mb-8 text-foreground-secondary">
            Schedule a call to learn how we can help with {s.title.toLowerCase()}.
          </p>
          <Link href="/contact">
            <Button size="lg">Schedule a Call</Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
