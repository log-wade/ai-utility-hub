# ElevenLabs Agent (agent_9101khybzwrsfb995dxda4k7jhv8) — Phone Call Tuning Research

**Goal:** Fine-tune the agent for live phone calls so conversations are indistinguishable from human interactions, while retaining the full knowledge base of all experts.

---

## 1. Current Agent Setup (from create-elevenlabs-agent.mjs)

| Setting | Current value |
|---------|---------------|
| **Agent ID** | agent_9101khybzwrsfb995dxda4k7jhv8 |
| **First message** | "Hi, I'm here to help with your sub-5MW data center project..." |
| **TTS model** | eleven_flash_v2 |
| **Voice ID** | cjVigY5qzO86Huf0OWal |
| **ASR** | quality: high, provider: elevenlabs, format: pcm_16000 |
| **Turn timeout** | 10 seconds |
| **Turn eagerness** | normal |
| **Knowledge base** | services, faqs, competitive-brief, guardrails, brand-guidelines, specialists-overview |
| **System prompt** | orchestrator-mega.md (17 expert personas) |

---

## 2. API-Configurable Settings for Human-Like Phone Calls

### 2.1 Turn / Conversation Flow (most critical for “indistinguishable”)

| Parameter | Type | Default | Phone-tuned recommendation | Notes |
|-----------|------|---------|---------------------------|------|
| **turn_eagerness** | `patient` \| `normal` \| `eager` | `normal` | `eager` | Human callers expect quick back-and-forth. `eager` = responds sooner based on speech patterns. Use `patient` only when collecting email/phone. |
| **turn_timeout** | number (1–30) | 7 | 10–15 | Seconds of silence before re-engaging. 10–15 feels natural on phone (people pause, think). |
| **initial_wait_time** | number | = turn_timeout | 15 | If first message is empty, how long to wait for user to speak. Slightly longer for phone (caller may take a moment). |
| **silence_end_call_timeout** | number | -1 (disabled) | 30–45 | For phone: auto-hangup after 30–45s of silence. Prevents dead air. |
| **speculative_turn** | boolean | false | **true** | Start generating LLM response during silence *before* full turn confidence. Reduces perceived latency; higher LLM cost but much more human-like. |
| **spelling_patience** | `auto` \| `off` | `auto` | `auto` | Wait extra when user is spelling numbers/names (email, phone). Essential for lead capture. |
| **soft_timeout_config** | object | disabled | `{ timeout_seconds: 3, message: "Let me think...", use_llm_generated_message: true }` | Quick filler during long LLM responses. Keeps call alive, avoids “dead” silences. |

### 2.2 TTS (Voice Quality)

| Parameter | Type | Phone recommendation | Notes |
|-----------|------|----------------------|------|
| **model_id** | string | `eleven_v3_conversational` or `eleven_flash_v2_5` | `eleven_v3_conversational` = most expressive, audio tags, real-time optimized. `eleven_flash_v2_5` = faster, lower latency. Eleven v3 “pre-recorded” is different; `eleven_v3_conversational` is the real-time variant in the API. |
| **expressive_mode** | boolean | true | Enables audio tags for more natural prosody. |
| **suggested_audio_tags** | array | `[{ tag: "friendly" }, { tag: "professional" }]` | Boosts expressive speech for v3. Short tags like `friendly`, `warm`, `professional`, `thoughtful`. |
| **stability** | 0–1 | 0.5 | Lower = more varied; higher = steadier. 0.4–0.6 for human-like. |
| **speed** | number | 1 | 0.95–1.05 for natural pacing. |
| **similarity_boost** | 0–1 | 0.8 | Voice consistency. |

### 2.3 ASR (Speech Recognition)

| Parameter | Type | Phone recommendation | Notes |
|-----------|------|----------------------|------|
| **quality** | `high` | `high` | Already set. |
| **provider** | `elevenlabs` \| `scribe_realtime` | `elevenlabs` | Scribe Realtime is alternative. |
| **user_input_audio_format** | enum | `pcm_16000` or `ulaw_8000` | `ulaw_8000` matches PSTN; `pcm_16000` for WebRTC/HD. Use format that matches your telephony pipeline. |
| **keywords** | string[] | Data center terms: `["PUE","MW","UPS","CRAH","chiller","commissioning","sub-5MW"]` | Boosts recognition of domain terms. |

### 2.4 Agent / First Message

| Parameter | Type | Phone recommendation | Notes |
|-----------|------|----------------------|------|
| **disable_first_message_interruptions** | boolean | false | Allow caller to interrupt greeting. Feels human. |
| **first_message** | string | Short, natural: “Hi, this is NextGen. How can I help you today?” | Avoid long scripts; humans don’t read paragraphs. |

### 2.5 Conversation Config

| Parameter | Type | Phone recommendation | Notes |
|-----------|------|----------------------|------|
| **max_duration_seconds** | integer | 600 (10 min) | Adjust for expected call length. |
| **client_events** | array | Include `interruption` | Ensures client receives interruption events for barge-in. |
| **text_only** | boolean | false | Must be false for voice. |

### 2.6 Interruptions (Client Events)

- By default, `interruption` is sent when the user interrupts.
- Ensure `client_events` includes `interruption` so the client can stop playback and accept barge-in.
- **disable_interruptions** (per tool): Set to true only for tools that must complete (e.g. reading a legal disclaimer).
- **disable_first_message_interruptions**: Keep false so callers can interrupt the greeting.

---

## 3. Knowledge Base (unchanged)

Current KB files:
- services.md, faqs.md, competitive-brief.md, guardrails.md, brand-guidelines.md, specialists-overview.md

All remain attached. No changes needed for phone; the Mega Orchestrator prompt already encodes 17 expert personas.

---

## 4. System Prompt Adjustments for Phone

Suggested additions to the system prompt (orchestrator-mega):

```
### Phone / Live Call Behavior
- Keep responses concise (1–3 sentences per turn). Humans don’t monologue on calls.
- Use natural filler when thinking: "Let me check…", "One moment…"
- If the caller goes silent, briefly re-engage: "Still there?" or "Would you like me to go over that again?"
- When collecting email/phone, confirm each character or segment aloud to avoid errors.
```

---

## 5. PATCH Payload for Phone-Tuned Config

Use `PATCH /v1/convai/agents/agent_9101khybzwrsfb995dxda4k7jhv8` with:

```json
{
  "conversation_config": {
    "turn": {
      "turn_timeout": 12,
      "turn_eagerness": "eager",
      "silence_end_call_timeout": 40,
      "speculative_turn": true,
      "spelling_patience": "auto",
      "soft_timeout_config": {
        "timeout_seconds": 3,
        "message": "Let me think about that for a second.",
        "use_llm_generated_message": true
      }
    },
    "tts": {
      "model_id": "eleven_v3_conversational",
      "expressive_mode": true,
      "suggested_audio_tags": [
        { "tag": "friendly" },
        { "tag": "professional" }
      ],
      "stability": 0.5,
      "speed": 1,
      "similarity_boost": 0.8
    },
    "asr": {
      "keywords": [
        "PUE", "MW", "UPS", "CRAH", "CRAC", "chiller", "commissioning",
        "sub-5MW", "kilowatt", "megawatt", "Owner's Rep", "NextGen"
      ]
    },
    "agent": {
      "disable_first_message_interruptions": false
    },
    "conversation": {
      "client_events": ["interruption", "user_transcript", "agent_response", "tentative_user_transcript"]
    }
  }
}
```

---

## 6. How to Inspect Current Settings

```bash
ELEVENLABS_API_KEY=your-key node scripts/fetch-elevenlabs-agent-config.mjs
```

Outputs JSON of the agent’s current turn, TTS, ASR, and conversation config. Pipe to a file if needed.

---

## 7. How to Apply Changes

**Option A – Dashboard:**  
ElevenLabs → Conversational AI → agent_9101khybzwrsfb995dxda4k7jhv8 → Advanced / Settings. Adjust Turn Timeout, Turn Eagerness, TTS model, etc.

**Option B – API script:**  
Add `scripts/patch-elevenlabs-agent-phone.mjs` that PATCHes the agent with the payload above. Run with `ELEVENLABS_API_KEY=xxx node scripts/patch-elevenlabs-agent-phone.mjs`.

---

## 9. Investor Demo Mode

For demos that impress skeptical investors, run:

```bash
npm run elevenlabs:patch-demo
npm run elevenlabs:sync-prompt
```

**Demo upgrades over phone tuning:**
- **LLM:** Claude Sonnet 4.5 (premium reasoning, nuance)
- **TTS:** optimize_streaming_latency=3, stability=0.45, speed=1.03, similarity_boost=0.82
- **Audio tags:** Add confident, warm (friendly, professional)
- **text_normalisation_type:** elevenlabs (correct PUE, MW, kW)
- **Turns:** 10s timeout, initial_wait_time=10
- **ASR keywords:** IST, Cx, ASHRAE, N+1, 2N
- **Prompt:** Investor Demo Mode — lead with insight, use specific numbers, sound confident

---

## 10. References

- [ElevenLabs Agents API – Update](https://elevenlabs.io/docs/api-reference/agents/update)
- [ElevenLabs Agents API – Get](https://elevenlabs.io/docs/api-reference/agents/get)
- [Conversation Flow](https://elevenlabs.io/docs/agents-platform/customization/conversation-flow) (timeouts, interruptions, turn eagerness)
- [Eleven v3 Conversational Model](https://elevenlabs.io/docs/models) – real-time TTS
- Local: `docs/ELEVENLABS_SETUP.md`, `scripts/create-elevenlabs-agent.mjs`, `scripts/upload-knowledge-base.mjs`
