#!/usr/bin/env node
/**
 * Fetch current ElevenLabs agent configuration (agent_9101khybzwrsfb995dxda4k7jhv8).
 * Use to inspect settings for fine-tuning live phone calls.
 *
 * Usage: ELEVENLABS_API_KEY=xxx node scripts/fetch-elevenlabs-agent-config.mjs
 * Or: AGENT_ID=agent_xxx ELEVENLABS_API_KEY=xxx node scripts/fetch-elevenlabs-agent-config.mjs
 */

import { readFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env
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
const res = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${AGENT_ID}`, { headers });

if (!res.ok) {
  console.error("API Error:", res.status, await res.text());
  process.exit(1);
}

const agent = await res.json();

// Extract key settings for human-like phone tuning
const cfg = agent?.conversation_config || {};
const turn = cfg.turn || {};
const tts = cfg.tts || {};
const asr = cfg.asr || {};
const agentCfg = cfg.agent || {};

console.log(JSON.stringify({
  agent_id: agent.agent_id || agent.id,
  name: agent.name,
  // Turn / conversation flow (phone-critical)
  turn: {
    turn_timeout: turn.turn_timeout,
    turn_eagerness: turn.turn_eagerness,
    initial_wait_time: turn.initial_wait_time,
    silence_end_call_timeout: turn.silence_end_call_timeout,
    speculative_turn: turn.speculative_turn,
    spelling_patience: turn.spelling_patience,
    soft_timeout_config: turn.soft_timeout_config,
  },
  // TTS
  tts: {
    model_id: tts.model_id,
    voice_id: tts.voice_id,
    expressive_mode: tts.expressive_mode,
    suggested_audio_tags: tts.suggested_audio_tags,
    stability: tts.stability,
    speed: tts.speed,
    similarity_boost: tts.similarity_boost,
  },
  // ASR
  asr: {
    quality: asr.quality,
    provider: asr.provider,
    user_input_audio_format: asr.user_input_audio_format,
    keywords: asr.keywords,
  },
  // Agent
  agent: {
    first_message: agentCfg.first_message?.slice?.(0, 80) + (agentCfg.first_message?.length > 80 ? "..." : ""),
    language: agentCfg.language,
    disable_first_message_interruptions: agentCfg.disable_first_message_interruptions,
  },
  // Conversation config
  conversation: {
    max_duration_seconds: cfg.conversation?.max_duration_seconds,
    client_events: cfg.conversation?.client_events,
    text_only: cfg.conversation?.text_only,
  },
  // Knowledge base
  knowledge_base: agentCfg.prompt?.knowledge_base?.map((kb) => ({ type: kb.type, name: kb.name })) || [],
  // LLM
  llm: agentCfg.prompt?.llm,
}, null, 2));
