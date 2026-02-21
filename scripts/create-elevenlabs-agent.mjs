#!/usr/bin/env node
/**
 * Create the NextGen Mega Orchestrator agent in ElevenLabs via API.
 * Requires: ELEVENLABS_API_KEY in environment or .env.local
 * Usage: ELEVENLABS_API_KEY=your-key node scripts/create-elevenlabs-agent.mjs
 */

import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env.local from apps/web or project root
const envPaths = [
  join(__dirname, "..", "apps", "web", ".env.local"),
  join(__dirname, "..", ".env.local"),
  join(__dirname, "..", ".env"),
];
for (const p of envPaths) {
  if (existsSync(p)) {
    const content = readFileSync(p, "utf-8");
    for (const line of content.split("\n")) {
      const m = line.match(/^ELEVENLABS_API_KEY=(.+)$/);
      if (m) {
        process.env.ELEVENLABS_API_KEY = m[1].trim().replace(/^["']|["']$/g, "");
        break;
      }
    }
    if (process.env.ELEVENLABS_API_KEY) break;
  }
}

const API_KEY = process.env.ELEVENLABS_API_KEY;

if (!API_KEY) {
  console.error("Error: ELEVENLABS_API_KEY environment variable is required.");
  process.exit(1);
}

// Build prompt from orchestrator-mega.md (system prompt + expert knowledge)
const megaPath = join(__dirname, "..", "packages", "ai", "agent-suite", "orchestrator-mega.md");
const megaContent = readFileSync(megaPath, "utf-8");

// Extract System Prompt and Expert Knowledge (everything from "You are the NextGen" through SME section)
const promptStart = megaContent.indexOf("You are the NextGen Mission Critical conversational agent");
const knowledgeEnd = megaContent.indexOf("## First Message");
const promptEnd = knowledgeEnd > 0 ? knowledgeEnd : megaContent.length;
const fullPrompt = megaContent.slice(promptStart, promptEnd).trim();

// First message
const firstMsgMatch = megaContent.match(/"Hi, I'm here to help[^"]+"/);
const firstMessage = firstMsgMatch ? firstMsgMatch[0].replace(/^"|"$/g, "") : "Hi, I'm here to help with your sub-5MW data center project. What would you like to explore?";

const payload = {
  name: "NextGen Mission Critical - Mega Orchestrator",
  tags: ["nextgen", "data-center", "owners-rep", "sub-5MW"],
  conversation_config: {
    agent: {
      first_message: firstMessage,
      language: "en",
      prompt: {
        prompt: fullPrompt,
      },
    },
    asr: {
      quality: "high",
      provider: "elevenlabs",
      user_input_audio_format: "pcm_16000",
    },
    tts: {
      model_id: "eleven_flash_v2",
      voice_id: "cjVigY5qzO86Huf0OWal",
    },
    turn: {
      turn_timeout: 10,
      turn_eagerness: "normal",
    },
  },
};

const url = "https://api.elevenlabs.io/v1/convai/agents/create";
const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "xi-api-key": API_KEY,
  },
  body: JSON.stringify(payload),
});

if (!response.ok) {
  const err = await response.text();
  console.error("API Error:", response.status, response.statusText);
  console.error(err);
  process.exit(1);
}

const result = await response.json();
const agentId = result.agent_id || result.id;

console.log("Created agent successfully.");
console.log("Agent ID:", agentId);
console.log("");
console.log("Set in Vercel and .env.local:");
console.log(`NEXT_PUBLIC_ELEVENLABS_AGENT_ID=${agentId}`);
console.log("");
console.log("Note: Upload the 4 knowledge-base files (services, faqs, competitive-brief, guardrails)");
console.log("via the ElevenLabs dashboard for full knowledge. The prompt is embedded; KB adds context.");
