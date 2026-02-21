# Create ElevenLabs Agents

How to create and deploy the NextGen agent-suite in ElevenLabs. Use the **Mega Orchestrator** for one agent that embodies all expert knowledge.

## Option 1: Mega Orchestrator (recommended)

One agent. All expertise. No routing — the agent answers like any expert.

### Steps

1. Go to [ElevenLabs Conversational AI](https://elevenlabs.io/app/conversational-ai) → **Create agent** or **New agent**.
2. **Name:** NextGen Mission Critical (or similar).
3. **Voice:** Choose a professional, confident voice.
4. **First message:** Use from `orchestrator-mega.md` (§ First Message).
5. **Instructions / System prompt:** Copy the entire "System Prompt" and "Expert Knowledge" sections from `orchestrator-mega.md` (everything from "You are the NextGen Mission Critical conversational agent" through the SME section).
6. **Knowledge base:** Upload these from `packages/ai/knowledge-base/`:
   - `services.md`
   - `faqs.md`
   - `competitive-brief.md`
   - `guardrails.md`
   - `brand-guidelines.md`
   - `specialists-overview.md` — specialists overview for "Who are your experts?" / "What can you help with?"
7. **Share / Embed:** Copy the agent ID → set `NEXT_PUBLIC_ELEVENLABS_AGENT_ID` in Vercel and `.env.local`.

Done. The widget will load this agent with full expert depth.

## Option 2: Standard Orchestrator (routes to experts)

Uses `orchestrator.md`. The agent routes by suggesting experts and offering scheduling. Use when you prefer handoff over embodied expertise.

Same steps as above, but use the system prompt from `orchestrator.md` instead of `orchestrator-mega.md`.

## Option 3: Multiple expert agents

Create separate ElevenLabs agents for Engineer, Architect, Contractor, Scientist, PM, Marketing, SME. Each gets:

- System prompt + Expert Knowledge from `experts/<slug>.md`
- Same 4 knowledge-base files

To use multiple agents, you’d need multiple widgets (one per agent) and front-end logic to show the right one, or a backend that routes to different agent IDs. The main widget currently uses one agent ID.

## Option 4: Create via API (automated)

Run the creation script (requires `ELEVENLABS_API_KEY` in env or `.env.local`):

```bash
# Add ELEVENLABS_API_KEY to apps/web/.env.local or .env.local, then:
ELEVENLABS_API_KEY=your-key node scripts/create-elevenlabs-agent.mjs
# Or if already in .env.local:
node scripts/create-elevenlabs-agent.mjs
```

The script creates the Mega Orchestrator with the full prompt from `orchestrator-mega.md`. Then run the upload script to attach the knowledge base:

```bash
ELEVENLABS_API_KEY=your-key AGENT_ID=agent_xxx node scripts/upload-knowledge-base.mjs
# Or if NEXT_PUBLIC_ELEVENLABS_AGENT_ID is in .env.local:
ELEVENLABS_API_KEY=your-key node scripts/upload-knowledge-base.mjs
```

This uploads the 6 files (services, faqs, competitive-brief, guardrails, brand-guidelines, specialists-overview) and attaches them to the agent.
