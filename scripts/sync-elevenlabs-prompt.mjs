#!/usr/bin/env node
/**
 * Sync prompt from orchestrator-mega.md to ElevenLabs agent.
 * Preserves knowledge_base. Use after editing orchestrator-mega.md.
 *
 * Usage: ELEVENLABS_API_KEY=xxx node scripts/sync-elevenlabs-prompt.mjs
 */

import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

const envPaths = [
  join(__dirname, "..", "apps", "web", ".env.local"),
  join(__dirname, "..", ".env.local"),
  join(__dirname, "..", ".env"),
];
for (const p of envPaths) {
  if (existsSync(p)) {
    const content = readFileSync(p, "utf-8");
    for (const line of content.split("\n")) {
      const m = line.match(/^(ELEVENLABS_API_KEY|NEXT_PUBLIC_ELEVENLABS_AGENT_ID|AGENT_ID)=(.+)$/);
      if (m) {
        const key = m[1] === "AGENT_ID" ? "AGENT_ID" : m[1];
        process.env[key] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
}

const API_KEY = process.env.ELEVENLABS_API_KEY;
const AGENT_ID = process.env.AGENT_ID || process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID || "agent_9101khybzwrsfb995dxda4k7jhv8";

if (!API_KEY) {
  console.error("Error: ELEVENLABS_API_KEY required.");
  process.exit(1);
}

const megaPath = join(__dirname, "..", "packages", "ai", "agent-suite", "orchestrator-mega.md");
const megaContent = readFileSync(megaPath, "utf-8");

const promptStart = megaContent.indexOf("You are the NextGen Mission Critical");
const knowledgeEnd = megaContent.indexOf("## First Message");
const promptEnd = knowledgeEnd > 0 ? knowledgeEnd : megaContent.length;
const fullPrompt = megaContent.slice(promptStart, promptEnd).trim();

const headers = { "xi-api-key": API_KEY };
const getRes = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, { headers });
if (!getRes.ok) {
  console.error("Get agent failed:", getRes.status, await getRes.text());
  process.exit(1);
}
const agent = await getRes.json();
const prompt = agent?.conversation_config?.agent?.prompt;
if (!prompt) {
  console.error("Could not find agent prompt.");
  process.exit(1);
}

const knowledgeBase = typeof prompt === "object" ? prompt.knowledge_base : [];
const promptUpdate = {
  prompt: fullPrompt,
  knowledge_base: knowledgeBase,
};
if (typeof prompt === "object") {
  if (prompt.llm) promptUpdate.llm = prompt.llm;
  if (prompt.temperature != null) promptUpdate.temperature = prompt.temperature;
}

const res = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, {
  method: "PATCH",
  headers: { ...headers, "Content-Type": "application/json" },
  body: JSON.stringify({
    conversation_config: {
      agent: { prompt: promptUpdate },
    },
  }),
});

if (!res.ok) {
  console.error("Patch failed:", res.status, await res.text());
  process.exit(1);
}

console.log("Prompt synced from orchestrator-mega.md (includes Investor Demo Mode).");
console.log("Agent ID:", AGENT_ID);
