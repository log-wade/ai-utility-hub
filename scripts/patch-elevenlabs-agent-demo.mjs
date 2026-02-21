#!/usr/bin/env node
/**
 * Patch ElevenLabs agent for investor demo — maximum impact.
 * Blows away competition: premium LLM, latency optimization, expressive voice,
 * snappier turns, number normalization for PUE/MW.
 *
 * Usage: ELEVENLABS_API_KEY=xxx node scripts/patch-elevenlabs-agent-demo.mjs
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

const headers = { "xi-api-key": API_KEY };

// 1. Get current agent to preserve prompt + knowledge_base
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

// Build prompt update: keep text + knowledge_base, upgrade LLM, add temperature. Omit tools/tool_ids.
const promptText = typeof prompt === "object" ? prompt.prompt : prompt;
const knowledgeBase = typeof prompt === "object" ? prompt.knowledge_base : [];
const promptUpdate = {
  prompt: promptText,
  knowledge_base: knowledgeBase,
  llm: "claude-sonnet-4-5",
  temperature: 0.25,
};

const payload = {
  conversation_config: {
    agent: {
      prompt: promptUpdate,
      disable_first_message_interruptions: false,
    },
    turn: {
      turn_timeout: 10,
      initial_wait_time: 10,
      turn_eagerness: "eager",
      silence_end_call_timeout: 40,
      speculative_turn: true,
      spelling_patience: "auto",
      soft_timeout_config: {
        timeout_seconds: 3,
        message: "Let me think about that for a second.",
        use_llm_generated_message: true,
      },
    },
    tts: {
      model_id: "eleven_v3_conversational",
      expressive_mode: true,
      optimize_streaming_latency: 3,
      suggested_audio_tags: [
        { tag: "friendly" },
        { tag: "professional" },
        { tag: "confident" },
        { tag: "warm" },
      ],
      stability: 0.45,
      speed: 1.03,
      similarity_boost: 0.82,
      text_normalisation_type: "elevenlabs",
    },
    asr: {
      quality: "high",
      keywords: [
        "PUE",
        "MW",
        "UPS",
        "CRAH",
        "CRAC",
        "chiller",
        "commissioning",
        "sub-5MW",
        "kilowatt",
        "megawatt",
        "Owner's Rep",
        "NextGen",
        "IST",
        "Cx",
        "ASHRAE",
        "N+1",
        "2N",
      ],
    },
    conversation: {
      client_events: [
        "interruption",
        "user_transcript",
        "agent_response",
        "tentative_user_transcript",
      ],
      max_duration_seconds: 600,
    },
  },
};

const res = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, {
  method: "PATCH",
  headers: { ...headers, "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

if (!res.ok) {
  console.error("Patch failed:", res.status, await res.text());
  process.exit(1);
}

console.log("Demo-optimized settings applied successfully.");
console.log("Agent ID:", AGENT_ID);
console.log("");
console.log("Upgrades: Claude Sonnet 4.5, TTS latency=3, confident+warm tags,");
console.log("stability=0.45, speed=1.03, text_normalisation=elevenlabs,");
console.log("10s turns, 5 extra ASR keywords (IST, Cx, ASHRAE, N+1, 2N).");
