# ElevenLabs Conversational AI Widget Setup

This doc covers embedding the ElevenLabs Conversational AI widget on the NextGen marketing site, connecting it to the knowledge base, and wiring lead capture.

## 1. Environment variable

- **`NEXT_PUBLIC_ELEVENLABS_AGENT_ID`** (optional)  
  Your Conversational AI agent's ID from the ElevenLabs dashboard.  
  If unset, the widget is not rendered.

Add to `.env.local` (or Vercel env vars for production):

```bash
NEXT_PUBLIC_ELEVENLABS_AGENT_ID=your-agent-id-here
```

Copy from [ElevenLabs Conversational AI](https://elevenlabs.io/app/conversational-ai) → your agent → **Share** / **Embed** (agent ID is in the embed snippet).

## 2. Enabling the conversational agent (dashboard)

1. Go to [ElevenLabs](https://elevenlabs.io) → **Conversational AI** (or **Agents**).
2. Create a new agent or open the one you want to embed.
3. Configure name, voice, and first message as needed.
4. Under **Knowledge base** (or **Documents**), add the four files (see §3).
5. Under **Instructions** or **System prompt**, add qualification flow, guardrails, and escalation rules (see §5).
6. Use **Share** or **Embed** to get the agent ID and paste it into `NEXT_PUBLIC_ELEVENLABS_AGENT_ID`.

## 3. Knowledge base files

The widget runs in the browser and **cannot read local repo files at runtime**. The agent's knowledge must live in the ElevenLabs project.

**Source of truth in this repo:**  
`packages/ai/knowledge-base/` — upload or paste these files:

| File | Description |
|------|-------------|
| `services.md` | Service descriptions (Site Selection, Design Oversight, etc.) |
| `faqs.md` | FAQs for data center owners and Owner's Rep services |
| `competitive-brief.md` | Competitive positioning and differentiators |
| `guardrails.md` | **Must include** — no pricing, no legal advice, no competitor disparagement |
| `brand-guidelines.md` | Brand / logo / voice / collateral alignment |
| `specialists-overview.md` | Specialists overview for "Who are your experts?" / "What can you help with?" |
| `investor-demo-pitch.md` | **Investor demo** — Pitch Demo Mode context; co-founder persona, TED-style delivery, tag-team cues |

When you change these files in the repo, re-upload or re-paste into the ElevenLabs project so the agent stays in sync.

## 4. Lead capture API

The site exposes **`POST /api/ai-lead`** for capturing AI conversation leads into Supabase.

**Payload** (JSON):

```json
{
  "email": "required",
  "name": "optional",
  "company": "optional",
  "phone": "optional",
  "project_size": "optional",
  "timeline": "optional",
  "location": "optional",
  "budget_range": "optional",
  "message": "optional",
  "qualification_score": 0,
  "routing_outcome": "schedule_call | send_to_resources | follow_up",
  "transcript": {},
  "metadata": {}
}
```

If ElevenLabs supports **webhooks** or **conversation-end callbacks**, configure the agent to POST to:

```
https://<your-domain>/api/ai-lead
```

## 5. Agent instructions (system prompt)

Add to your agent's **Instructions** or **System prompt** in the ElevenLabs dashboard:

### Qualification flow

Ask prospects about: project size (MW), timeline, location/region, budget range, existing team. Use answers to route:

- **schedule_call** — Ready to talk; offer the scheduling link (Contact page / `NEXT_PUBLIC_CALENDLY_URL`)
- **send_to_resources** — Early stage; point to Resources / Insights
- **follow_up** — Capture contact info and say you'll follow up

### Guardrails (from `guardrails.md`)

- Do not provide specific pricing; direct to schedule a call
- Do not give legal advice; recommend an attorney
- Do not disparage competitors; focus on NextGen
- Do not guarantee timelines or outcomes

### Escalation

When the prospect asks to speak to a person, shows frustration, or discusses high-budget/complex topics: offer the scheduling link or capture their email for follow-up.

## 6. Phone call tuning (live calls)

For human-like phone conversations, apply the phone-tuned config:

1. Ensure `ELEVENLABS_API_KEY` is in `apps/web/.env.local` or `.env`.
2. Run: `npm run elevenlabs:patch-phone`

This sets turn eagerness, speculative turn, silence timeout, TTS model, ASR keywords, and soft timeout. See `docs/ELEVENLABS_PHONE_TUNING_RESEARCH.md` for details.

To inspect current config: `npm run elevenlabs:fetch-config`

## 7. Go-live checklist

- [x] Create agent via `node scripts/create-elevenlabs-agent.mjs` (or manually in dashboard)
- [x] Upload knowledge-base files via `node scripts/upload-knowledge-base.mjs` (or manually)
- [x] `NEXT_PUBLIC_ELEVENLABS_AGENT_ID` in `apps/web/.env.local` (local dev)
- [ ] Set `NEXT_PUBLIC_ELEVENLABS_AGENT_ID=agent_9101khybzwrsfb995dxda4k7jhv8` in Vercel → Project → Settings → Environment Variables
- [ ] Deploy to Vercel (push to main or run `vercel deploy --prod`)
- [ ] Run `npm run elevenlabs:patch-phone` (requires ELEVENLABS_API_KEY) to apply phone-tuning
- [ ] (Optional) Configure ElevenLabs webhook to POST to `/api/ai-lead` when conversation ends

## 8. Implementation notes

- Widget: `apps/web/src/components/elevenlabs-widget.tsx` — client component, injects script when env is set
- Layout: `apps/web/src/app/layout.tsx` — renders widget on all pages
- API: `apps/web/src/app/api/ai-lead/route.ts` — POST handler for leads with `source: 'ai_conversation'`

## 9. Investor Demo (Pitch Mode)

For investor pitches, the agent acts as your co-founder — world-class speaking, TED-caliber insights, tag-teaming the presentation. See `docs/INVESTOR_DEMO_SCRIPT.md` for the full script.

**To activate Pitch Demo Mode:** Open the site, click the AI widget, and say: *"We're pitching investors"* or *"Demo mode"*. The agent switches to co-founder persona and draws from `investor-demo-pitch.md`. No lead qualification during the pitch.

After adding or editing `investor-demo-pitch.md` or `orchestrator-mega.md`, run:
1. `node scripts/upload-knowledge-base.mjs` — uploads KB including investor-demo-pitch
2. `node scripts/sync-elevenlabs-prompt.mjs` — syncs Pitch Demo Mode instructions

## References

- [ElevenLabs Conversational AI](https://elevenlabs.io/app/conversational-ai)
- [Widget embed](https://elevenlabs.io/docs/conversational-ai/customization/widget)
- [Knowledge base (dashboard)](https://elevenlabs.io/docs/conversational-ai/customization/knowledge-base/dashboard)
