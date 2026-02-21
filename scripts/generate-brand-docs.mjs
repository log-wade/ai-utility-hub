#!/usr/bin/env node
/**
 * Generate branding and marketing docs using Claude or OpenAI.
 * Internal use only. Outputs are for NextGen employees and AI agents.
 * Requires: ANTHROPIC_API_KEY or OPENAI_API_KEY in environment or .env.local
 * Usage:
 *   ANTHROPIC_API_KEY=xxx node scripts/generate-brand-docs.mjs --doc=brand-identity
 *   OPENAI_API_KEY=xxx node scripts/generate-brand-docs.mjs --all
 *   node scripts/generate-brand-docs.mjs --list
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");

// Load .env
const envPaths = [
  join(ROOT, "apps", "web", ".env.local"),
  join(ROOT, ".env.local"),
  join(ROOT, ".env"),
];
for (const p of envPaths) {
  if (existsSync(p)) {
    const content = readFileSync(p, "utf-8");
    for (const line of content.split("\n")) {
      const m = line.match(/^(ANTHROPIC_API_KEY|OPENAI_API_KEY)=(.+)$/);
      if (m) process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
    }
  }
}

const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const DOCS = {
  "brand-identity": { out: "docs/brand/identity.md", promptKey: "brandIdentity" },
  "brand-colors": { out: "docs/brand/colors.md", promptKey: "brandColors" },
  "brand-typography": { out: "docs/brand/typography.md", promptKey: "brandTypography" },
  "brand-voice": { out: "docs/brand/voice-and-tone.md", promptKey: "brandVoice" },
  "brand-digital-print": { out: "docs/brand/digital-and-print.md", promptKey: "brandDigitalPrint" },
  "marketing-one-pager": { out: "docs/marketing/one-pager.md", promptKey: "onePager" },
  "marketing-case-study": { out: "docs/marketing/case-study-template.md", promptKey: "caseStudy" },
  "partner-onboarding": { out: "docs/partner/onboarding.md", promptKey: "partnerOnboarding" },
  "partner-proposal": { out: "docs/partner/proposal-standards.md", promptKey: "proposalStandards" },
  "process-lead-handoff": { out: "docs/process/lead-handoff.md", promptKey: "leadHandoff" },
  "process-deliverable-quality": { out: "docs/process/deliverable-quality.md", promptKey: "deliverableQuality" },
  "process-communication": { out: "docs/process/communication-protocol.md", promptKey: "communication" },
};

function loadContext() {
  const kbDir = join(ROOT, "packages", "ai", "knowledge-base");
  const tailwindPath = join(ROOT, "packages", "config", "tailwind", "base.ts");
  const files = ["services.md", "faqs.md", "competitive-brief.md", "guardrails.md", "brand-guidelines.md"];
  let kb = "";
  for (const f of files) {
    const p = join(kbDir, f);
    if (existsSync(p)) kb += `\n--- ${f} ---\n${readFileSync(p, "utf-8")}\n`;
  }
  const tailwind = existsSync(tailwindPath) ? readFileSync(tailwindPath, "utf-8") : "";
  const routingPath = join(ROOT, "packages", "ai", "src", "routing-rules.ts");
  const escalationPath = join(ROOT, "packages", "ai", "src", "escalation-rules.ts");
  const routing = existsSync(routingPath) ? readFileSync(routingPath, "utf-8") : "";
  const escalation = existsSync(escalationPath) ? readFileSync(escalationPath, "utf-8") : "";
  return { kb, tailwind, routing, escalation };
}

function buildPrompt(key, ctx) {
  const base = `You are a brand and operations documentation expert for NextGen Mission Critical, an Owner's Representative for sub-5MW data centers. Generate a professional Markdown document. Output ONLY the Markdown, no preamble.

Context - Knowledge base:
${ctx.kb}

Context - Tailwind design tokens:
${ctx.tailwind}

Context - Routing rules (for lead-handoff):
${ctx.routing}

Context - Escalation rules:
${ctx.escalation}
`;

  const prompts = {
    brandIdentity: `${base}

Generate docs/brand/identity.md: Logo usage, clear space, lockups, incorrect usage, tagline. Use the Tailwind brand colors and competitive brief. Format: markdown with clear sections.`,
    brandColors: `${base}

Generate docs/brand/colors.md: Primary, secondary, accent, backgrounds, foregrounds, semantic colors from Tailwind. Include hex values and WCAG notes.`,
    brandTypography: `${base}

Generate docs/brand/typography.md: Font (Inter), weights, hierarchy (hero, H1-H3, body, small), line height, letter spacing from Tailwind.`,
    brandVoice: `${base}

Generate docs/brand/voice-and-tone.md: Key messages, voice attributes, forbidden phrases, do/don't from competitive-brief and guardrails.`,
    brandDigitalPrint: `${base}

Generate docs/brand/digital-and-print.md: Web specs (background, CTA, border-radius), print (bleed, safe zone, formats), file formats.`,
    onePager: `${base}

Generate docs/marketing/one-pager.md: A one-page leave-behind for investors and prospects. Include who we are, services summary, differentiators, key messages, CTA. Markdown format, ready to convert to PDF/HTML.`,
    caseStudy: `${base}

Generate docs/marketing/case-study-template.md: A template for future client case studies. Sections: client profile, challenge, approach, results, quote placeholder. Markdown.`,
    partnerOnboarding: `${base}

Generate docs/partner/onboarding.md: Partner onboarding spec. Capabilities matrix, certification expectations, geographic reach, lead acceptance rules. For A/E/C partners.`,
    proposalStandards: `${base}

Generate docs/partner/proposal-standards.md: Response format, required sections, pricing structure (high-level), timeline expectations. For partners and internal.`,
    leadHandoff: `${base}

Generate docs/process/lead-handoff.md: Qualification score thresholds, routing rules (schedule_call, send_to_resources, follow_up), CRM fields. Based on routing-rules.ts and escalation-rules.ts. For internal use.`,
    deliverableQuality: `${base}

Generate docs/process/deliverable-quality.md: Document naming conventions, revision control, handoff checklist, approval gates. For internal and partners.`,
    communication: `${base}

Generate docs/process/communication-protocol.md: Response SLAs, escalation paths, preferred channels (email vs portal). For internal and partners.`,
  };
  return prompts[key] || base;
}

async function callClaude(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4096,
      messages: [{ role: "user", content: prompt }],
    }),
  });
  if (!res.ok) throw new Error(`Anthropic API: ${res.status} ${await res.text()}`);
  const data = await res.json();
  const block = data.content?.find((c) => c.type === "text");
  return block?.text?.trim() || "";
}

async function callOpenAI(prompt) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 4096,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI API: ${res.status} ${await res.text()}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || "";
}

async function generate(key, doc) {
  const ctx = loadContext();
  const prompt = buildPrompt(doc.promptKey, ctx);
  const provider = ANTHROPIC_API_KEY ? "claude" : OPENAI_API_KEY ? "openai" : null;
  if (!provider) {
    console.error("Error: ANTHROPIC_API_KEY or OPENAI_API_KEY required.");
    process.exit(1);
  }
  console.log(`Generating ${key} via ${provider}...`);
  const text = provider === "claude" ? await callClaude(prompt) : await callOpenAI(prompt);
  const outPath = join(ROOT, doc.out);
  const dir = dirname(outPath);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(outPath, text, "utf-8");
  console.log(`Wrote ${doc.out}`);
}

// CLI
const args = process.argv.slice(2);
const listIdx = args.indexOf("--list");
const allIdx = args.indexOf("--all");
const docArg = args.find((a) => a.startsWith("--doc="));

if (listIdx >= 0) {
  console.log("Available docs:");
  Object.entries(DOCS).forEach(([k, v]) => console.log(`  --doc=${k}  →  ${v.out}`));
  process.exit(0);
}

if (allIdx >= 0) {
  for (const [key, doc] of Object.entries(DOCS)) {
    await generate(key, doc);
  }
  process.exit(0);
}

if (docArg) {
  const docKey = docArg.split("=")[1];
  const doc = DOCS[docKey];
  if (!doc) {
    console.error(`Unknown doc: ${docKey}. Use --list for options.`);
    process.exit(1);
  }
  await generate(docKey, doc);
  process.exit(0);
}

console.error("Usage: node scripts/generate-brand-docs.mjs [--doc=DOC] [--all] [--list]");
console.error("  --doc=brand-identity  Generate specific doc");
console.error("  --all                 Generate all docs");
console.error("  --list                List available docs");
process.exit(1);
