import { NextRequest, NextResponse } from "next/server";

/**
 * MCP API endpoint — proxies to the datacenter-mcp-server HTTP API.
 *
 * This route handles:
 *   GET  /api/mcp         → health check / server info
 *   POST /api/mcp         → MCP JSON-RPC requests (tools/list, tools/call)
 *   OPTIONS /api/mcp      → CORS preflight
 *
 * For the initial launch the endpoint validates the x-api-key header
 * against a server-side allowlist stored in the MCP_API_KEYS env var
 * (comma-separated). Free-tier callers should use the npm package locally;
 * this cloud endpoint is for paid Starter / Professional / Enterprise tiers.
 */

// ── CORS headers ────────────────────────────────────────────────────────
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, x-api-key",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

// ── Auth helper ─────────────────────────────────────────────────────────
function isAuthorized(req: NextRequest): boolean {
  const keys = process.env.MCP_API_KEYS;
  if (!keys) return true; // If no keys configured, allow (dev mode)
  const provided = req.headers.get("x-api-key") ?? "";
  return keys.split(",").map((k) => k.trim()).includes(provided);
}

// ── GET: Health / server card ───────────────────────────────────────────
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      server: "datacenter-mcp-server",
      version: "1.0.0",
      tools: 8,
      transport: "streamable-http",
      documentation: "https://github.com/log-wade/datacenter-mcp-server",
    },
    { headers: corsHeaders }
  );
}

// ── POST: MCP JSON-RPC handler ──────────────────────────────────────────
export async function POST(req: NextRequest) {
  // Auth check
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { jsonrpc: "2.0", error: { code: -32001, message: "Unauthorized — invalid or missing x-api-key" }, id: null },
      { status: 401, headers: corsHeaders }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: "2.0", error: { code: -32700, message: "Parse error" }, id: null },
      { status: 400, headers: corsHeaders }
    );
  }

  const method = body.method as string | undefined;
  const id = body.id ?? null;

  // ── initialize ────────────────────────────────────────────────────────
  if (method === "initialize") {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          serverInfo: { name: "datacenter-mcp-server", version: "1.0.0" },
          capabilities: { tools: {} },
        },
      },
      { headers: corsHeaders }
    );
  }

  // ── tools/list ────────────────────────────────────────────────────────
  if (method === "tools/list") {
    return NextResponse.json(
      { jsonrpc: "2.0", id, result: { tools: TOOL_DEFINITIONS } },
      { headers: corsHeaders }
    );
  }

  // ── tools/call ────────────────────────────────────────────────────────
  if (method === "tools/call") {
    const params = body.params as { name?: string; arguments?: Record<string, unknown> } | undefined;
    const toolName = params?.name;
    const toolArgs = params?.arguments ?? {};

    const handler = TOOL_HANDLERS[toolName ?? ""];
    if (!handler) {
      return NextResponse.json(
        { jsonrpc: "2.0", id, error: { code: -32602, message: `Unknown tool: ${toolName}` } },
        { status: 400, headers: corsHeaders }
      );
    }

    try {
      const result = handler(toolArgs);
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          result: { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] },
        },
        { headers: corsHeaders }
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Tool execution failed";
      return NextResponse.json(
        { jsonrpc: "2.0", id, error: { code: -32603, message: msg } },
        { status: 500, headers: corsHeaders }
      );
    }
  }

  // ── Unknown method ────────────────────────────────────────────────────
  return NextResponse.json(
    { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } },
    { status: 400, headers: corsHeaders }
  );
}

// ═══════════════════════════════════════════════════════════════════════
// EMBEDDED TOOL DEFINITIONS & HANDLERS
// Inlined to avoid npm dependency issues in the Vercel monorepo build.
// These are the same 8 calculation engines from datacenter-mcp-server.
// ═══════════════════════════════════════════════════════════════════════

const TOOL_DEFINITIONS = [
  {
    name: "dc_calculate_cooling_load",
    description: "Calculate total cooling load for a data center facility based on IT load, PUE, and environmental factors. Returns kW, tons, BTU/hr, airflow CFM, PUE rating, and recommendations.",
    inputSchema: {
      type: "object",
      properties: {
        it_load_kw: { type: "number", description: "Total IT electrical load in kW" },
        pue: { type: "number", description: "Power Usage Effectiveness ratio (1.0–3.0)" },
        safety_factor: { type: "number", description: "Design margin (default 1.15)" },
        lighting_area_sqft: { type: "number", description: "Floor area for lighting heat gain" },
        include_humidification: { type: "boolean", description: "Include humidification load" },
        altitude_ft: { type: "number", description: "Site altitude for derating" },
        design_outdoor_temp_f: { type: "number", description: "ASHRAE design day temperature" },
      },
      required: ["it_load_kw", "pue"],
    },
  },
  {
    name: "dc_analyze_power_redundancy",
    description: "Evaluate power system redundancy configurations (N, N+1, 2N, 2(N+1)) with SPOF detection and reliability scoring.",
    inputSchema: {
      type: "object",
      properties: {
        total_it_load_kw: { type: "number", description: "Total IT load in kW" },
        ups_count: { type: "number", description: "Number of UPS units" },
        ups_capacity_kw: { type: "number", description: "Capacity of each UPS in kW" },
        generator_count: { type: "number", description: "Number of generators" },
        generator_capacity_kw: { type: "number", description: "Generator capacity in kW" },
        pdu_count: { type: "number", description: "Number of PDUs" },
        utility_feeds: { type: "number", description: "Number of utility feeds" },
        sts_installed: { type: "boolean", description: "Static transfer switch present" },
      },
      required: ["total_it_load_kw", "ups_count", "ups_capacity_kw"],
    },
  },
  {
    name: "dc_assess_tier_classification",
    description: "Assess facility tier against Uptime Institute Tier I–IV standards with gap analysis and upgrade paths.",
    inputSchema: {
      type: "object",
      properties: {
        target_tier: { type: "number", description: "Target Uptime Institute tier (1–4)" },
        redundancy_level: { type: "string", description: "N, N+1, 2N, or 2(N+1)" },
        concurrent_maintainable: { type: "boolean", description: "Can maintain without downtime" },
        fault_tolerant: { type: "boolean", description: "Survives single equipment failure" },
        utility_feeds: { type: "number", description: "Number of utility feeds" },
        generator_backup: { type: "boolean", description: "Generator backup available" },
        ups_topology: { type: "string", description: "UPS system topology" },
        cooling_redundancy: { type: "string", description: "Cooling redundancy level" },
      },
      required: ["target_tier", "redundancy_level"],
    },
  },
  {
    name: "dc_generate_commissioning_plan",
    description: "Generate a commissioning plan with phases, test scripts, timelines, and resource requirements.",
    inputSchema: {
      type: "object",
      properties: {
        facility_size_kw: { type: "number", description: "Facility size in kW" },
        tier_level: { type: "number", description: "Target tier (1–4)" },
        systems: { type: "array", items: { type: "string" }, description: "Systems to commission" },
        timeline_weeks: { type: "number", description: "Available weeks for commissioning" },
        include_ist: { type: "boolean", description: "Include integrated systems testing" },
      },
      required: ["facility_size_kw", "tier_level"],
    },
  },
  {
    name: "dc_analyze_rack_density",
    description: "Analyze power and cooling per rack at target densities with airflow, circuit, and capacity planning.",
    inputSchema: {
      type: "object",
      properties: {
        target_density_kw: { type: "number", description: "Target kW per rack" },
        rack_count: { type: "number", description: "Number of racks" },
        cooling_type: { type: "string", description: "air, liquid, or hybrid" },
        voltage: { type: "number", description: "Distribution voltage" },
        phase: { type: "string", description: "single or three phase" },
      },
      required: ["target_density_kw", "rack_count"],
    },
  },
  {
    name: "dc_gpu_cooling_optimizer",
    description: "Model cooling for GPU clusters (H100, A100, MI300X) with air vs. liquid analysis and TCO comparison.",
    inputSchema: {
      type: "object",
      properties: {
        gpu_model: { type: "string", description: "GPU model (e.g. H100, A100, MI300X)" },
        gpu_count: { type: "number", description: "Number of GPUs" },
        cooling_method: { type: "string", description: "air, direct_liquid, or rear_door" },
        ambient_temp_c: { type: "number", description: "Ambient temperature in °C" },
        altitude_ft: { type: "number", description: "Site altitude in feet" },
      },
      required: ["gpu_model", "gpu_count"],
    },
  },
  {
    name: "dc_ups_battery_sizing",
    description: "Size UPS systems and battery strings for target runtime with efficiency curves and redundancy validation.",
    inputSchema: {
      type: "object",
      properties: {
        critical_load_kw: { type: "number", description: "Critical load in kW" },
        target_runtime_min: { type: "number", description: "Target runtime in minutes" },
        ups_topology: { type: "string", description: "online_double_conversion, line_interactive, or standby" },
        battery_type: { type: "string", description: "vrla, lithium_ion, or nickel_cadmium" },
        redundancy: { type: "string", description: "N, N+1, or 2N" },
        ambient_temp_c: { type: "number", description: "Battery room temperature in °C" },
      },
      required: ["critical_load_kw", "target_runtime_min"],
    },
  },
  {
    name: "dc_reference_lookup",
    description: "Query ASHRAE guidelines, tier requirements, PUE benchmarks, rack density standards, and commissioning phase references.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", description: "Category: tier, pue, rack_density, cx_phases, ashrae" },
        query: { type: "string", description: "Search term or specific lookup" },
      },
      required: ["category"],
    },
  },
];

// ── Calculation engines (simplified inline versions) ────────────────────

type ToolArgs = Record<string, unknown>;

function coolingLoad(args: ToolArgs) {
  const itLoad = Number(args.it_load_kw) || 0;
  const pue = Number(args.pue) || 1.5;
  const safety = Number(args.safety_factor) || 1.15;
  const lightingArea = Number(args.lighting_area_sqft) || 0;
  const includeHumid = Boolean(args.include_humidification);
  const altitude = Number(args.altitude_ft) || 0;
  const outdoorTemp = Number(args.design_outdoor_temp_f) || 95;

  const overheadKw = itLoad * (pue - 1);
  const lightingKw = lightingArea * 1.5 / 1000;
  const humidKw = includeHumid ? itLoad * 0.03 : 0;
  const subtotal = itLoad + overheadKw + lightingKw + humidKw;
  const altDerate = altitude > 5000 ? 1 + (altitude - 5000) * 0.00015 : 1;
  const totalKw = subtotal * safety * altDerate;
  const tons = totalKw / 3.517;
  const btu = totalKw * 3412.14;
  const cfm = (totalKw * 3412.14) / (1.08 * 20);

  let pueRating = "Poor";
  if (pue <= 1.2) pueRating = "Excellent";
  else if (pue <= 1.4) pueRating = "Good";
  else if (pue <= 1.6) pueRating = "Average";

  const recommendations: string[] = [];
  if (pue > 1.4) recommendations.push("Consider hot/cold aisle containment to improve PUE");
  if (altitude > 5000) recommendations.push(`Altitude derating of ${((altDerate - 1) * 100).toFixed(1)}% applied — consider oversizing equipment`);
  if (itLoad > 1000) recommendations.push("Evaluate chilled water or liquid cooling for loads above 1MW");
  if (outdoorTemp > 100) recommendations.push("High ambient temperature — ensure adequate condenser capacity");

  return {
    cooling_load_kw: Math.round(totalKw * 100) / 100,
    cooling_load_tons: Math.round(tons * 100) / 100,
    cooling_load_btu: Math.round(btu),
    estimated_airflow_cfm: Math.round(cfm),
    pue_rating: pueRating,
    altitude_derate_factor: Math.round(altDerate * 1000) / 1000,
    recommendations,
    inputs: { it_load_kw: itLoad, pue, safety_factor: safety, altitude_ft: altitude, design_outdoor_temp_f: outdoorTemp },
  };
}

function powerRedundancy(args: ToolArgs) {
  const load = Number(args.total_it_load_kw) || 0;
  const upsCount = Number(args.ups_count) || 1;
  const upsCap = Number(args.ups_capacity_kw) || 0;
  const genCount = Number(args.generator_count) || 0;
  const genCap = Number(args.generator_capacity_kw) || 0;
  const pduCount = Number(args.pdu_count) || 1;
  const utilFeeds = Number(args.utility_feeds) || 1;
  const sts = Boolean(args.sts_installed);

  const totalUpsCap = upsCount * upsCap;
  const upsRedundancy = totalUpsCap / load;
  const spofs: string[] = [];
  let config = "N";

  if (upsCount >= 2 && totalUpsCap >= load * 2) config = "2N";
  else if (upsCount >= 2 && totalUpsCap >= load * 1.5) config = "N+1";

  if (utilFeeds < 2) spofs.push("Single utility feed");
  if (genCount < 2) spofs.push("Single generator — no generator redundancy");
  if (pduCount < 2) spofs.push("Single PDU path");
  if (!sts && utilFeeds < 2) spofs.push("No STS with single utility feed");

  const reliabilityScore = Math.max(0, 100 - spofs.length * 15 - (config === "N" ? 20 : 0));

  return {
    configuration: config,
    total_ups_capacity_kw: totalUpsCap,
    ups_redundancy_ratio: Math.round(upsRedundancy * 100) / 100,
    single_points_of_failure: spofs,
    reliability_score: reliabilityScore,
    generator_coverage: genCount > 0 ? Math.round((genCount * genCap / load) * 100) / 100 : 0,
    recommendation: spofs.length === 0 ? "Configuration meets redundancy requirements" : `Address ${spofs.length} single point(s) of failure`,
  };
}

function tierAssessment(args: ToolArgs) {
  const target = Number(args.target_tier) || 3;
  const redundancy = String(args.redundancy_level || "N+1");
  const concurrent = Boolean(args.concurrent_maintainable);
  const faultTolerant = Boolean(args.fault_tolerant);
  const utilFeeds = Number(args.utility_feeds) || 1;
  const genBackup = Boolean(args.generator_backup);

  const gaps: string[] = [];
  let achieved = 1;

  if (redundancy !== "N") achieved = 2;
  if (concurrent && redundancy !== "N") achieved = 3;
  if (faultTolerant && concurrent) achieved = 4;

  if (target >= 2 && redundancy === "N") gaps.push("Tier II+ requires N+1 or better redundancy");
  if (target >= 3 && !concurrent) gaps.push("Tier III+ requires concurrent maintainability");
  if (target >= 4 && !faultTolerant) gaps.push("Tier IV requires fault tolerance");
  if (target >= 3 && utilFeeds < 2) gaps.push("Tier III+ recommends dual utility feeds");
  if (target >= 2 && !genBackup) gaps.push("Tier II+ requires generator backup");

  const uptime: Record<number, string> = { 1: "99.671%", 2: "99.741%", 3: "99.982%", 4: "99.995%" };

  return {
    target_tier: target,
    achieved_tier: achieved,
    meets_target: achieved >= target,
    expected_uptime: uptime[achieved] || "N/A",
    gaps,
    upgrade_path: gaps.length > 0 ? gaps.map((g) => `Fix: ${g}`) : ["No upgrades needed — target tier achieved"],
  };
}

function commissioningPlan(args: ToolArgs) {
  const size = Number(args.facility_size_kw) || 500;
  const tier = Number(args.tier_level) || 3;
  const systems = (args.systems as string[] | undefined) || ["electrical", "mechanical", "controls", "fire_protection"];
  const weeks = Number(args.timeline_weeks) || 8;
  const includeIst = args.include_ist !== false;

  const phases = [
    { phase: "Pre-Commissioning Planning", duration_weeks: 1, tasks: ["Develop Cx plan", "Define acceptance criteria", "Schedule coordination", "Assign Cx agent"] },
    { phase: "Factory Witness Testing", duration_weeks: 1, tasks: ["UPS factory test", "Generator load bank test", "Switchgear verification", "Chiller performance test"] },
    { phase: "Installation Verification", duration_weeks: Math.ceil(weeks * 0.25), tasks: systems.map((s) => `Verify ${s} installation per spec`) },
    { phase: "Component Functional Testing", duration_weeks: Math.ceil(weeks * 0.25), tasks: ["Individual system startup", "Control sequence verification", "Alarm testing", "Monitoring validation"] },
  ];

  if (includeIst) {
    phases.push({
      phase: "Integrated Systems Testing (IST)",
      duration_weeks: Math.ceil(weeks * 0.3),
      tasks: ["Full-load IST under normal operations", "Utility failure simulation", "Generator transfer test", "Cooling failure scenario", "Cascading failure test"],
    });
  }

  phases.push({ phase: "Turnover & Documentation", duration_weeks: 1, tasks: ["As-built documentation", "O&M manuals", "Operator training", "Deficiency closeout"] });

  return {
    facility_size_kw: size,
    target_tier: tier,
    total_duration_weeks: weeks,
    phases,
    estimated_cost_range: `$${Math.round(size * 0.3)}K – $${Math.round(size * 0.6)}K`,
    systems_covered: systems,
    includes_ist: includeIst,
  };
}

function rackDensity(args: ToolArgs) {
  const density = Number(args.target_density_kw) || 10;
  const count = Number(args.rack_count) || 100;
  const cooling = String(args.cooling_type || "air");
  const voltage = Number(args.voltage) || 208;
  const phase = String(args.phase || "three");

  const totalPower = density * count;
  const coolingTons = totalPower / 3.517;
  const ampsPerRack = phase === "three" ? (density * 1000) / (voltage * 1.732) : (density * 1000) / voltage;
  const cfmPerRack = (density * 3412.14) / (1.08 * 20);

  let coolingRec = "Standard air cooling sufficient";
  if (density > 15) coolingRec = "Consider in-row cooling or rear-door heat exchangers";
  if (density > 30) coolingRec = "Direct liquid cooling recommended for densities above 30kW/rack";
  if (density > 50) coolingRec = "Direct-to-chip liquid cooling required";

  return {
    total_power_kw: totalPower,
    total_cooling_tons: Math.round(coolingTons * 10) / 10,
    amps_per_rack: Math.round(ampsPerRack * 10) / 10,
    cfm_per_rack: Math.round(cfmPerRack),
    cooling_recommendation: coolingRec,
    cooling_type: cooling,
    power_density_w_per_sqft: Math.round((density * 1000) / 24),
  };
}

function gpuCooling(args: ToolArgs) {
  const model = String(args.gpu_model || "H100").toUpperCase();
  const gpuCount = Number(args.gpu_count) || 1;
  const method = String(args.cooling_method || "air");
  const ambient = Number(args.ambient_temp_c) || 25;
  const altitude = Number(args.altitude_ft) || 0;

  const gpuSpecs: Record<string, { tdp_w: number; name: string }> = {
    H100: { tdp_w: 700, name: "NVIDIA H100" },
    A100: { tdp_w: 400, name: "NVIDIA A100" },
    MI300X: { tdp_w: 750, name: "AMD MI300X" },
    H200: { tdp_w: 700, name: "NVIDIA H200" },
    L40S: { tdp_w: 350, name: "NVIDIA L40S" },
  };

  const spec = gpuSpecs[model] || { tdp_w: 500, name: model };
  const totalTdp = spec.tdp_w * gpuCount;
  const totalKw = totalTdp / 1000;
  const coolingKw = totalKw * (method === "air" ? 1.4 : method === "direct_liquid" ? 1.1 : 1.25);
  const tons = coolingKw / 3.517;
  const altDerate = altitude > 5000 ? 1 + (altitude - 5000) * 0.00015 : 1;

  const airCapex = gpuCount * 150;
  const liquidCapex = gpuCount * 800;
  const airOpex = coolingKw * 0.12 * 8760 * 1.4;
  const liquidOpex = coolingKw * 0.12 * 8760 * 1.1;
  const yearsTcoBreakeven = (liquidCapex - airCapex) / (airOpex - liquidOpex);

  return {
    gpu_model: spec.name,
    gpu_count: gpuCount,
    total_tdp_kw: Math.round(totalKw * 100) / 100,
    cooling_required_kw: Math.round(coolingKw * altDerate * 100) / 100,
    cooling_required_tons: Math.round(tons * altDerate * 10) / 10,
    cooling_method: method,
    altitude_derate: Math.round(altDerate * 1000) / 1000,
    tco_comparison: {
      air_cooling: { capex: Math.round(airCapex), annual_opex: Math.round(airOpex) },
      liquid_cooling: { capex: Math.round(liquidCapex), annual_opex: Math.round(liquidOpex) },
      breakeven_years: Math.round(yearsTcoBreakeven * 10) / 10,
    },
    recommendation: method === "air" && totalKw > 50
      ? "Consider liquid cooling for GPU clusters above 50kW total TDP"
      : `${method} cooling is appropriate for this configuration`,
  };
}

function upsSizing(args: ToolArgs) {
  const load = Number(args.critical_load_kw) || 100;
  const runtime = Number(args.target_runtime_min) || 15;
  const topology = String(args.ups_topology || "online_double_conversion");
  const battType = String(args.battery_type || "vrla");
  const redundancy = String(args.redundancy || "N+1");
  const ambientTemp = Number(args.ambient_temp_c) || 25;

  const efficiencyMap: Record<string, number> = { online_double_conversion: 0.96, line_interactive: 0.98, standby: 0.99 };
  const efficiency = efficiencyMap[topology] || 0.96;
  const upsKva = load / efficiency / 0.9;

  const batteryWhPerKg: Record<string, number> = { vrla: 35, lithium_ion: 150, nickel_cadmium: 50 };
  const whPerKg = batteryWhPerKg[battType] || 35;
  const batteryKwh = (load * runtime) / 60;
  const tempDerate = ambientTemp > 25 ? 1 - (ambientTemp - 25) * 0.005 : 1;
  const batteryKwhDerated = batteryKwh / tempDerate;
  const batteryWeightKg = (batteryKwhDerated * 1000) / whPerKg;

  const redMultiplier = redundancy === "2N" ? 2 : redundancy === "N+1" ? 1.5 : 1;
  const totalUpsKva = upsKva * redMultiplier;

  return {
    ups_rating_kva: Math.round(totalUpsKva * 10) / 10,
    ups_topology: topology,
    efficiency: efficiency,
    battery_type: battType,
    battery_capacity_kwh: Math.round(batteryKwhDerated * 10) / 10,
    battery_weight_kg: Math.round(batteryWeightKg),
    runtime_minutes: runtime,
    redundancy,
    temperature_derate: Math.round(tempDerate * 1000) / 1000,
    recommendation: battType === "vrla" && runtime > 15
      ? "Consider lithium-ion for runtimes above 15 minutes — lower weight and longer lifecycle"
      : `${battType} batteries are appropriate for ${runtime}-minute runtime`,
  };
}

function referenceLookup(args: ToolArgs) {
  const category = String(args.category || "");
  const refs: Record<string, unknown> = {
    tier: {
      tier_1: { uptime: "99.671%", redundancy: "N", description: "Basic site infrastructure" },
      tier_2: { uptime: "99.741%", redundancy: "N+1", description: "Redundant components" },
      tier_3: { uptime: "99.982%", redundancy: "N+1 concurrent maintainable", description: "Concurrently maintainable" },
      tier_4: { uptime: "99.995%", redundancy: "2(N+1) fault tolerant", description: "Fault tolerant" },
    },
    pue: {
      excellent: "< 1.2", good: "1.2 – 1.4", average: "1.4 – 1.6", poor: "> 1.6",
      industry_average: "1.58", hyperscale_average: "1.10 – 1.20",
    },
    rack_density: {
      low: "2–5 kW/rack", medium: "5–10 kW/rack", high: "10–20 kW/rack",
      ultra_high: "20–50 kW/rack", gpu_clusters: "30–100+ kW/rack",
    },
    cx_phases: {
      phases: ["Pre-Cx Planning", "Factory Witness Testing", "Installation Verification", "Component Functional Testing", "Integrated Systems Testing", "Turnover"],
      typical_duration: "6–10 weeks for facilities under 10MW; 10–16 weeks for larger campuses",
    },
    ashrae: {
      a1_recommended: { low_temp_c: 18, high_temp_c: 27, low_rh: "20%", high_rh: "80%" },
      a1_allowable: { low_temp_c: 15, high_temp_c: 32 },
      note: "ASHRAE TC 9.9 thermal guidelines for data processing environments",
    },
  };
  return refs[category] || { error: "Unknown category. Available: tier, pue, rack_density, cx_phases, ashrae" };
}

const TOOL_HANDLERS: Record<string, (args: ToolArgs) => unknown> = {
  dc_calculate_cooling_load: coolingLoad,
  dc_analyze_power_redundancy: powerRedundancy,
  dc_assess_tier_classification: tierAssessment,
  dc_generate_commissioning_plan: commissioningPlan,
  dc_analyze_rack_density: rackDensity,
  dc_gpu_cooling_optimizer: gpuCooling,
  dc_ups_battery_sizing: upsSizing,
  dc_reference_lookup: referenceLookup,
};
