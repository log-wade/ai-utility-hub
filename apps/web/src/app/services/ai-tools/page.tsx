import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@nextgen/ui/card";
import { Button } from "@nextgen/ui/button";

export const metadata: Metadata = {
  title: "AI Engineering Tools — MCP Server | NextGen Mission Critical",
  description:
    "8 mission-critical calculation tools for AI agents: cooling load, power redundancy, tier classification, commissioning, GPU cooling, UPS sizing, and more. Plug into Claude, ChatGPT, or any MCP-compatible client.",
  keywords: [
    "MCP server",
    "data center AI tools",
    "cooling load calculator",
    "power redundancy",
    "tier classification",
    "commissioning plan",
    "GPU cooling",
    "UPS sizing",
    "AI agent tools",
  ],
};

const tools = [
  {
    name: "Cooling Load Calculator",
    id: "dc_calculate_cooling_load",
    description:
      "Compute total cooling capacity in kW, tons, and BTU/hr with airflow estimates, PUE rating, and altitude derating.",
  },
  {
    name: "Power Redundancy Analyzer",
    id: "dc_analyze_power_redundancy",
    description:
      "Evaluate N, N+1, 2N, and 2(N+1) power configurations with SPOF detection and reliability scoring.",
  },
  {
    name: "Tier Classification",
    id: "dc_assess_tier_classification",
    description:
      "Assess facility tier against Uptime Institute standards (Tier I–IV) with gap analysis and upgrade paths.",
  },
  {
    name: "Commissioning Plan Generator",
    id: "dc_generate_commissioning_plan",
    description:
      "Generate phase-by-phase Cx plans with test scripts, timelines, and resource requirements for IST.",
  },
  {
    name: "Rack Density Analyzer",
    id: "dc_analyze_rack_density",
    description:
      "Analyze power and cooling per rack at target densities with airflow, circuit, and capacity planning.",
  },
  {
    name: "GPU Cooling Optimizer",
    id: "dc_gpu_cooling_optimizer",
    description:
      "Model cooling for GPU clusters (H100, A100, MI300X) with air vs. liquid analysis and TCO comparison.",
  },
  {
    name: "UPS & Battery Sizing",
    id: "dc_ups_battery_sizing",
    description:
      "Size UPS systems and battery strings for target runtime with efficiency curves and redundancy validation.",
  },
  {
    name: "Reference Lookup",
    id: "dc_reference_lookup",
    description:
      "Query ASHRAE guidelines, tier requirements, PUE benchmarks, and industry constants on demand.",
  },
];

const tiers = [
  {
    name: "Free",
    price: "0",
    period: "",
    description: "Local MCP access via npm. Perfect for evaluation.",
    features: [
      "All 8 calculation tools",
      "Local stdio transport",
      "Works with Claude Desktop & Cursor",
      "Community support",
    ],
    cta: "Install Free",
    href: "https://www.npmjs.com/package/datacenter-mcp-server",
    variant: "outline" as const,
    highlight: false,
  },
  {
    name: "Starter",
    price: "149",
    period: "/mo",
    description: "Cloud API for teams integrating AI into their workflow.",
    features: [
      "Everything in Free",
      "Streamable HTTP transport",
      "1,000 API calls/month",
      "API key authentication",
      "Email support",
    ],
    cta: "Get Started",
    href: "https://buy.stripe.com/5kQ8wRcsm16ga0C8of4Ja01",
    variant: "default" as const,
    highlight: false,
  },
  {
    name: "Professional",
    price: "599",
    period: "/mo",
    description: "For engineering firms and operators running production workloads.",
    features: [
      "Everything in Starter",
      "10,000 API calls/month",
      "Priority support",
      "Custom tool configurations",
      "Webhook integrations",
    ],
    cta: "Go Professional",
    href: "https://buy.stripe.com/bJedRbboi4isgp0eMD4Ja03",
    variant: "default" as const,
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "2,999",
    period: "/mo",
    description: "Unlimited access with dedicated support and SLA.",
    features: [
      "Everything in Professional",
      "Unlimited API calls",
      "Dedicated account manager",
      "Custom SLA",
      "On-premise deployment option",
      "Custom tool development",
    ],
    cta: "Contact Sales",
    href: "https://buy.stripe.com/5kQdRbgIC9CMdcOeMD4Ja04",
    variant: "outline" as const,
    highlight: false,
  },
];

export default function AIToolsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-primary">
            AI Engineering Tools
          </p>
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            Data Center Calculations,{" "}
            <span className="text-brand-primary">Powered by AI</span>
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-foreground-secondary">
            8 mission-critical engineering tools that plug directly into Claude,
            ChatGPT, Cursor, and any MCP-compatible AI client. ASHRAE-validated
            calculations your AI assistant can call on demand.
          </p>
          <p className="mx-auto max-w-xl rounded-lg border border-[rgba(255,255,255,0.1)] bg-background-elevated/50 px-4 py-3 text-sm text-foreground-secondary">
            Built on the{" "}
            <span className="font-medium text-brand-primary">
              Model Context Protocol (MCP)
            </span>{" "}
            — the open standard for AI tool integration.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="border-b border-[rgba(255,255,255,0.08)] bg-background-elevated px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            8 Engineering Tools, One Server
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((tool) => (
              <Card
                key={tool.id}
                className="p-5 transition-colors hover:border-[rgba(0,194,255,0.3)]"
              >
                <h3 className="mb-2 text-sm font-semibold text-brand-primary">
                  {tool.name}
                </h3>
                <p className="text-xs leading-relaxed text-foreground-secondary">
                  {tool.description}
                </p>
                <p className="mt-3 font-mono text-[10px] text-foreground-muted">
                  {tool.id}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            How It Works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Install or Subscribe",
                desc: "Install via npm for local use, or subscribe for cloud HTTP access with an API key.",
              },
              {
                step: "2",
                title: "Connect Your AI",
                desc: "Add the server to Claude Desktop, Cursor, or any MCP client. One config block, no code required.",
              },
              {
                step: "3",
                title: "Ask Your AI",
                desc: "\"Calculate cooling for a 2MW facility at 6,000 ft altitude.\" Your AI calls the right tool automatically.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10 text-lg font-bold text-brand-primary">
                  {item.step}
                </div>
                <h3 className="mb-2 font-semibold">{item.title}</h3>
                <p className="text-sm text-foreground-secondary">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Code example */}
          <div className="mt-12 rounded-xl border border-[rgba(255,255,255,0.08)] bg-background-elevated p-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-foreground-muted">
              Claude Desktop Configuration
            </p>
            <pre className="overflow-x-auto text-sm leading-relaxed text-foreground-secondary">
              <code>{`{
  "mcpServers": {
    "datacenter-tools": {
      "command": "npx",
      "args": ["-y", "datacenter-mcp-server"]
    }
  }
}`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        className="border-b border-[rgba(255,255,255,0.08)] bg-background-surface px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-2xl font-semibold md:text-3xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-foreground-secondary">
            Start free with local access. Upgrade when you need cloud API,
            higher limits, or enterprise support.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={`flex flex-col p-6 ${
                  tier.highlight
                    ? "border-brand-primary ring-1 ring-brand-primary"
                    : ""
                }`}
              >
                {tier.highlight && (
                  <span className="mb-3 inline-block self-start rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                    Most Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{tier.name}</h3>
                <div className="mb-2 mt-2">
                  <span className="text-3xl font-bold">${tier.price}</span>
                  {tier.period && (
                    <span className="text-sm text-foreground-muted">
                      {tier.period}
                    </span>
                  )}
                </div>
                <p className="mb-6 text-sm text-foreground-secondary">
                  {tier.description}
                </p>
                <ul className="mb-8 flex-1 space-y-2">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-foreground-secondary"
                    >
                      <span className="mt-0.5 text-brand-accent">&#10003;</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={tier.href} target="_blank" rel="noopener noreferrer">
                  <Button variant={tier.variant} className="w-full">
                    {tier.cta}
                  </Button>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-b border-[rgba(255,255,255,0.08)] px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-2xl font-semibold md:text-3xl">
            Built For
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Data Center Operators",
                desc: "Run cooling, power, and tier calculations from your AI assistant during design reviews and capacity planning.",
              },
              {
                title: "Engineering Firms",
                desc: "Give your team instant access to ASHRAE-validated calculations without switching tools or spreadsheets.",
              },
              {
                title: "AI Agent Developers",
                desc: "Add domain-specific data center intelligence to your agents via the standard MCP protocol.",
              },
              {
                title: "Construction Managers",
                desc: "Generate commissioning plans and validate system sizing directly from project conversations.",
              },
              {
                title: "Colocation Providers",
                desc: "Analyze rack density, cooling requirements, and UPS sizing for customer deployments.",
              },
              {
                title: "GPU Infrastructure Teams",
                desc: "Model air vs. liquid cooling for H100/A100/MI300X clusters with full TCO analysis.",
              },
            ].map((uc) => (
              <Card
                key={uc.title}
                className="p-6 transition-colors hover:border-[rgba(0,194,255,0.3)]"
              >
                <h3 className="mb-2 font-semibold text-brand-primary">
                  {uc.title}
                </h3>
                <p className="text-sm text-foreground-secondary">{uc.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-2xl font-semibold">
            Ready to supercharge your data center workflow?
          </h2>
          <p className="mb-8 text-foreground-secondary">
            Install free in 30 seconds, or talk to us about enterprise
            deployment.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.npmjs.com/package/datacenter-mcp-server"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="lg">Install Free via npm</Button>
            </a>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Talk to Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
