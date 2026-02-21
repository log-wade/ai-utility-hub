#!/usr/bin/env node
/**
 * Upload knowledge-base files to ElevenLabs agent and attach to agent.
 * Requires: ELEVENLABS_API_KEY, AGENT_ID (or pass as arg)
 * Usage: ELEVENLABS_API_KEY=xxx AGENT_ID=agent_xxx node scripts/upload-knowledge-base.mjs
 */

import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env
const envPaths = [
  join(__dirname, "..", "apps", "web", ".env.local"),
  join(__dirname, "..", ".env.local"),
];
for (const p of envPaths) {
  if (existsSync(p)) {
    const content = readFileSync(p, "utf-8");
    for (const line of content.split("\n")) {
      const m = line.match(/^(ELEVENLABS_API_KEY|NEXT_PUBLIC_ELEVENLABS_AGENT_ID)=(.+)$/);
      if (m) {
        process.env[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
      }
    }
  }
}

const API_KEY = process.env.ELEVENLABS_API_KEY;
const AGENT_ID = process.env.AGENT_ID || process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;

if (!API_KEY || !AGENT_ID) {
  console.error("Error: ELEVENLABS_API_KEY and AGENT_ID (or NEXT_PUBLIC_ELEVENLABS_AGENT_ID) required.");
  process.exit(1);
}

const KB_DIR = join(__dirname, "..", "packages", "ai", "knowledge-base");
const FILES = ["services.md", "faqs.md", "competitive-brief.md", "guardrails.md", "brand-guidelines.md", "specialists-overview.md", "investor-demo-pitch.md"];

const headers = { "xi-api-key": API_KEY };

// 1. Upload each file
const docIds = [];
for (const name of FILES) {
  const path = join(KB_DIR, name);
  if (!existsSync(path)) {
    console.warn("Skipping (not found):", name);
    continue;
  }
  const body = new FormData();
  body.append("file", new Blob([readFileSync(path)], { type: "text/markdown" }), name);
  body.append("name", name.replace(".md", ""));
  const res = await fetch("https://api.elevenlabs.io/v1/convai/knowledge-base/file", {
    method: "POST",
    headers,
    body,
  });
  if (!res.ok) {
    console.error("Upload failed:", name, res.status, await res.text());
    process.exit(1);
  }
  const data = await res.json();
  docIds.push({ id: data.id, name: data.name || name.replace(".md", ""), type: "file" });
  console.log("Uploaded:", name, "->", data.id);
}

if (docIds.length === 0) {
  console.error("No files uploaded.");
  process.exit(1);
}

// 2. Get current agent config
const getRes = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, { headers });
if (!getRes.ok) {
  console.error("Get agent failed:", getRes.status, await getRes.text());
  process.exit(1);
}
const agent = await getRes.json();

// 3. Update agent with knowledge_base in prompt
const prompt = agent?.conversation_config?.agent?.prompt || agent?.agent?.prompt;
if (!prompt) {
  console.error("Could not find agent prompt in response.");
  process.exit(1);
}

const knowledgeBase = docIds.map((d) => ({
  type: "file",
  name: d.name,
  id: d.id,
  usage_mode: "auto",
}));

// Build prompt update: only prompt text + knowledge_base (+ llm). Omit tools/tool_ids to avoid API conflict.
const promptText = typeof prompt === "object" ? prompt.prompt : prompt;
const promptUpdate = {
  prompt: promptText,
  knowledge_base: knowledgeBase,
};
if (typeof prompt === "object" && prompt.llm) promptUpdate.llm = prompt.llm;

const updatePayload = {
  conversation_config: {
    agent: {
      prompt: promptUpdate,
    },
  },
};

const patchRes = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, {
  method: "PATCH",
  headers: { ...headers, "Content-Type": "application/json" },
  body: JSON.stringify(updatePayload),
});

if (!patchRes.ok) {
  console.error("Update agent failed:", patchRes.status, await patchRes.text());
  process.exit(1);
}

console.log("\nKnowledge base attached to agent successfully.");
console.log("Agent ID:", AGENT_ID);
