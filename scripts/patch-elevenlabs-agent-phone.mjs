#!/usr/bin/env node
/**
 * Patch ElevenLabs agent for human-like live phone calls.
 * Applies turn eagerness, speculative turn, silence timeout, TTS model,
 * ASR keywords, and soft timeout per docs/ELEVENLABS_PHONE_TUNING_RESEARCH.md
 *
 * Usage: ELEVENLABS_API_KEY=xxx node scripts/patch-elevenlabs-agent-phone.mjs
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

const payload = {
  conversation_config: {
    turn: {
      turn_timeout: 12,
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
      suggested_audio_tags: [
        { tag: "friendly" },
        { tag: "professional" },
      ],
      stability: 0.5,
      speed: 1,
      similarity_boost: 0.8,
    },
    asr: {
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
      ],
    },
    agent: {
      disable_first_message_interruptions: false,
    },
    conversation: {
      client_events: [
        "interruption",
        "user_transcript",
        "agent_response",
        "tentative_user_transcript",
      ],
    },
  },
};

const res = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, {
  method: "PATCH",
  headers: { "xi-api-key": API_KEY, "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

if (!res.ok) {
  console.error("Patch failed:", res.status, await res.text());
  process.exit(1);
}

console.log("Agent patched successfully for phone calls.");
console.log("Agent ID:", AGENT_ID);
