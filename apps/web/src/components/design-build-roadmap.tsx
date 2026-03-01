"use client";

import { useState, useEffect } from "react";

/* ─── Types ─── */
type PartnerTypeId = "ae" | "vendors" | "gc" | "cx";

interface RoadmapPartner {
  id: PartnerTypeId;
  label: string;
  role: string;
}

interface RoadmapPhase {
  number: number;
  title: string;
  shortTitle: string;
  ownerRepRole: string;
  partners: RoadmapPartner[];
}

/* ─── Phase Data ─── */
const PHASES: RoadmapPhase[] = [
  {
    number: 1,
    title: "Site Selection & Due Diligence",
    shortTitle: "Site Selection",
    ownerRepRole:
      "Leads power-first site evaluation, develops requirements documentation, and prequalifies the project team — ensuring every decision is grounded in data before a single dollar is committed.",
    partners: [
      {
        id: "ae",
        label: "Architects & Engineers",
        role: "Early programming input, feasibility assessments, and preliminary system concepts to inform site requirements and budget assumptions.",
      },
      {
        id: "vendors",
        label: "Equipment Vendors",
        role: "Lead time intelligence, equipment availability, and preliminary pricing to validate budget assumptions and schedule feasibility.",
      },
    ],
  },
  {
    number: 2,
    title: "Design",
    shortTitle: "Design",
    ownerRepRole:
      "Manages design review at every milestone — Schematic Design, Design Development, and Construction Documents — ensuring specifications meet operational requirements, not just code minimums.",
    partners: [
      {
        id: "ae",
        label: "Architects & Engineers",
        role: "Primary design delivery across architecture, structural, electrical, mechanical, plumbing, and fire protection. Responsible for drawings, specifications, and permitting support.",
      },
      {
        id: "vendors",
        label: "Equipment Vendors",
        role: "Specification validation, equipment submittals, and performance data to confirm design assumptions match available products.",
      },
      {
        id: "cx",
        label: "Third-Party Cx Agents",
        role: "Commissioning planning begins during design. The Cx agent defines verification criteria, identifies testability requirements, and reviews designs for commissioning readiness.",
      },
    ],
  },
  {
    number: 3,
    title: "Preconstruction & Procurement",
    shortTitle: "Procurement",
    ownerRepRole:
      "Levels bids, prequalifies contractors, establishes the budget baseline, and develops the procurement strategy — so the owner selects partners based on capability and value, not just price.",
    partners: [
      {
        id: "gc",
        label: "General Contractors",
        role: "GC selection, subcontractor prequalification, preconstruction pricing, and constructability input. Evaluated on bonding capacity, safety records, and mission-critical experience.",
      },
      {
        id: "vendors",
        label: "Equipment Vendors",
        role: "Procurement strategy development, vendor negotiations, and delivery scheduling aligned with the construction timeline.",
      },
      {
        id: "ae",
        label: "Architects & Engineers",
        role: "Bid support, scope clarifications, and addenda during procurement to ensure accurate contractor pricing.",
      },
    ],
  },
  {
    number: 4,
    title: "Construction",
    shortTitle: "Construction",
    ownerRepRole:
      "Maintains daily site presence, manages quality assurance, reviews RFIs and submittals, evaluates change orders, and oversees the schedule — representing the owner's interests on the ground.",
    partners: [
      {
        id: "gc",
        label: "General Contractors",
        role: "Primary construction execution, subcontractor management, site logistics, and safety program implementation.",
      },
      {
        id: "ae",
        label: "Architects & Engineers",
        role: "RFI responses, field change documentation, site observations, and design intent clarification during construction.",
      },
      {
        id: "vendors",
        label: "Equipment Vendors",
        role: "Equipment delivery coordination, installation support, factory startup assistance, and warranty documentation.",
      },
    ],
  },
  {
    number: 5,
    title: "Commissioning & Turnover",
    shortTitle: "Commissioning",
    ownerRepRole:
      "Oversees the entire commissioning process — from individual component testing through integrated systems testing and failure scenario validation — ensuring the facility performs as designed before Day One.",
    partners: [
      {
        id: "cx",
        label: "Third-Party Cx Agents",
        role: "Primary testing execution, script development, integrated systems testing (IST), and failure scenario validation across all building systems.",
      },
      {
        id: "gc",
        label: "General Contractors",
        role: "Commissioning support labor, punchlist resolution, system startup coordination, and closeout documentation.",
      },
      {
        id: "vendors",
        label: "Equipment Vendors",
        role: "Factory witness testing, startup support, performance verification, and warranty activation.",
      },
      {
        id: "ae",
        label: "Architects & Engineers",
        role: "Design intent verification, as-built documentation review, and confirmation that installed systems match approved specifications.",
      },
    ],
  },
];

/* ─── SVG Icons (24x24, stroke-based, currentColor) ─── */

function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 2l7 3.5v5c0 5-2.8 9.5-7 11-4.2-1.5-7-6-7-11v-5L12 2z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function CompassIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon
        points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"
        fill="currentColor"
        fillOpacity={0.15}
        stroke="currentColor"
      />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function ServerIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="3" y="3" width="18" height="6" rx="1.5" />
      <rect x="3" y="15" width="18" height="6" rx="1.5" />
      <circle cx="7" cy="6" r="0.75" fill="currentColor" />
      <circle cx="7" cy="18" r="0.75" fill="currentColor" />
      <path d="M12 9v6" />
    </svg>
  );
}

function HardHatIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2 18h20" />
      <path d="M4 18v-1a8 8 0 0 1 16 0v1" />
      <path d="M10 18v-8a2 2 0 0 1 4 0v8" />
    </svg>
  );
}

function ClipboardCheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3v2h6V3" />
      <path d="M9 13l2 2 4-4" />
    </svg>
  );
}

function PartnerIcon({
  id,
  className,
}: {
  id: PartnerTypeId;
  className?: string;
}) {
  switch (id) {
    case "ae":
      return <CompassIcon className={className} />;
    case "vendors":
      return <ServerIcon className={className} />;
    case "gc":
      return <HardHatIcon className={className} />;
    case "cx":
      return <ClipboardCheckIcon className={className} />;
  }
}

/* ─── Main Component ─── */

export function DesignBuildRoadmap() {
  const [activePhase, setActivePhase] = useState(1);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(false);
    const t = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(t);
  }, [activePhase]);

  const phase = PHASES.find((p) => p.number === activePhase)!;

  return (
    <section className="border-b border-[rgba(255,255,255,0.08)] bg-[#0D1B2A] px-4 py-16 sm:px-6 sm:py-20">
      <style>{`
        @keyframes cyanPulse {
          0%, 100% { box-shadow: 0 0 10px rgba(0,180,216,0.35), 0 0 20px rgba(0,180,216,0.15); }
          50% { box-shadow: 0 0 18px rgba(0,180,216,0.55), 0 0 36px rgba(0,180,216,0.25); }
        }
        .roadmap-pulse { animation: cyanPulse 2.5s ease-in-out infinite; }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .roadmap-fade-in { animation: fadeSlideIn 0.4s ease-out forwards; }

        .roadmap-connector::before {
          content: '';
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 1px;
          height: 32px;
          background: linear-gradient(to bottom, rgba(0,180,216,0.4), rgba(0,180,216,0.1));
        }
      `}</style>

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <h2 className="mb-3 text-center text-2xl font-bold text-white sm:text-3xl">
          The Design-Build Roadmap
        </h2>
        <p className="mx-auto mb-12 max-w-3xl text-center text-sm text-[rgba(255,255,255,0.6)] sm:text-base">
          Every data center follows a lifecycle from site selection through
          commissioning. Here&apos;s how we coordinate with each partner at
          every phase.
        </p>

        {/* ── Timeline Track ── */}
        {/* Desktop: horizontal */}
        <div className="relative mb-12 hidden sm:block">
          {/* Connecting line */}
          <div className="absolute left-[10%] right-[10%] top-5 h-[2px] bg-[rgba(0,180,216,0.15)]" />
          {/* Progress fill */}
          <div
            className="absolute top-5 h-[2px] bg-[#00B4D8] transition-all duration-500 ease-in-out"
            style={{
              left: "10%",
              width: `${((activePhase - 1) / 4) * 80}%`,
            }}
          />
          <div className="relative flex justify-between px-[10%]">
            {PHASES.map((p) => {
              const isActive = p.number === activePhase;
              const isPast = p.number < activePhase;
              return (
                <button
                  key={p.number}
                  onClick={() => setActivePhase(p.number)}
                  className="group flex flex-col items-center gap-2"
                >
                  <div
                    className={[
                      "relative z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all duration-300",
                      isActive
                        ? "roadmap-pulse bg-[#00B4D8] text-white"
                        : isPast
                          ? "bg-[#00B4D8]/20 text-[#00B4D8] border-2 border-[#00B4D8]/50"
                          : "border-2 border-[rgba(0,180,216,0.25)] bg-[#1E2D3D] text-[rgba(255,255,255,0.5)] group-hover:border-[rgba(0,180,216,0.5)] group-hover:text-white",
                    ].join(" ")}
                  >
                    {p.number}
                  </div>
                  <span
                    className={[
                      "max-w-[100px] text-center text-xs font-medium transition-colors duration-300",
                      isActive
                        ? "text-[#00B4D8]"
                        : "text-[rgba(255,255,255,0.4)] group-hover:text-[rgba(255,255,255,0.7)]",
                    ].join(" ")}
                  >
                    {p.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="relative mb-10 sm:hidden">
          {/* Vertical line */}
          <div className="absolute bottom-0 left-5 top-0 w-[2px] bg-[rgba(0,180,216,0.15)]" />
          <div className="flex flex-col gap-1">
            {PHASES.map((p) => {
              const isActive = p.number === activePhase;
              const isPast = p.number < activePhase;
              return (
                <button
                  key={p.number}
                  onClick={() => setActivePhase(p.number)}
                  className="group flex items-center gap-4 py-2"
                >
                  <div
                    className={[
                      "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-all duration-300",
                      isActive
                        ? "roadmap-pulse bg-[#00B4D8] text-white"
                        : isPast
                          ? "bg-[#00B4D8]/20 text-[#00B4D8] border-2 border-[#00B4D8]/50"
                          : "border-2 border-[rgba(0,180,216,0.25)] bg-[#1E2D3D] text-[rgba(255,255,255,0.5)] group-hover:border-[rgba(0,180,216,0.5)] group-hover:text-white",
                    ].join(" ")}
                  >
                    {p.number}
                  </div>
                  <span
                    className={[
                      "text-left text-sm font-medium transition-colors duration-300",
                      isActive
                        ? "text-[#00B4D8]"
                        : "text-[rgba(255,255,255,0.4)] group-hover:text-[rgba(255,255,255,0.7)]",
                    ].join(" ")}
                  >
                    {p.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Detail Panel ── */}
        <div
          className={[
            "min-h-[320px] transition-all duration-300 ease-in-out",
            visible
              ? "roadmap-fade-in"
              : "pointer-events-none opacity-0",
          ].join(" ")}
        >
          {/* Phase Title */}
          <div className="mb-6 text-center">
            <span className="inline-block rounded-full bg-[#00B4D8]/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-[#00B4D8]">
              Phase {phase.number}
            </span>
            <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              {phase.title}
            </h3>
          </div>

          {/* Owner's Rep Anchor Card */}
          <div className="mx-auto mb-2 max-w-2xl">
            <div className="relative rounded-xl border border-[rgba(0,180,216,0.3)] bg-[#0D1B2A] p-5 shadow-[0_0_30px_rgba(0,180,216,0.08)] sm:p-6">
              <div className="absolute -top-px left-0 right-0 h-[2px] rounded-t-xl bg-gradient-to-r from-transparent via-[#00B4D8] to-transparent" />
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#00B4D8]/10">
                  <ShieldIcon className="h-5 w-5 text-[#00B4D8]" />
                </div>
                <div>
                  <p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#00B4D8]">
                    Owner&apos;s Representative
                  </p>
                  <p className="text-sm leading-relaxed text-[rgba(255,255,255,0.75)]">
                    {phase.ownerRepRole}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Connector */}
          <div className="relative mx-auto h-8 w-px roadmap-connector" />

          {/* Partner Cards */}
          <div
            className={[
              "mx-auto grid max-w-4xl gap-4",
              phase.partners.length === 2
                ? "grid-cols-1 sm:grid-cols-2"
                : phase.partners.length === 4
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
            ].join(" ")}
          >
            {phase.partners.map((partner, i) => (
              <div
                key={partner.id}
                className="group relative rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#1E2D3D] p-5 transition-all duration-300 hover:border-[rgba(0,180,216,0.25)] hover:shadow-[0_0_20px_rgba(0,180,216,0.06)]"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Small top connector dot */}
                <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#1E2D3D] bg-[rgba(0,180,216,0.3)]" />

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[rgba(0,180,216,0.08)]">
                    <PartnerIcon
                      id={partner.id}
                      className="h-5 w-5 text-[#00B4D8]"
                    />
                  </div>
                  <div>
                    <p className="mb-1 text-sm font-semibold text-white">
                      {partner.label}
                    </p>
                    <p className="text-xs leading-relaxed text-[rgba(255,255,255,0.55)]">
                      {partner.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-12 text-center text-xs italic text-[rgba(255,255,255,0.35)]">
          NextGen Mission Critical acts as Owner&apos;s Representative at every
          phase — coordinating every partner exclusively in your interest.
        </p>
      </div>
    </section>
  );
}
