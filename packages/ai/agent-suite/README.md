# NextGen Mission Critical — Agent Suite

**Internal use only.** Agents, prompts, and knowledge base are for NextGen employees and AI systems. Do not share externally.

ElevenLabs expert fleet for NextGen Mission Critical: orchestrator + 20 expert agents including Engineer, Architect, Contractor, Scientist, PM, Marketing, Brand Specialist, SME, and Autodesk specialists (AutoCAD, Revit) for CAD/BIM automation.

## Overview

| Agent | Purpose |
|-------|---------|
| **Orchestrator** | Front-door agent: greets visitors, qualifies leads, answers simple questions, routes to experts |
| **Engineer** | Technical / MEP / electrical / power architecture |
| **Architect** | Design / design oversight / schematics / DD/CD |
| **Contractor** | Construction / GC / site work / installation |
| **Scientist** | Cooling / sustainability / environmental / PFAS / immersion |
| **PM** | Budget / schedule / cost tracking / change orders |
| **Marketing** | Positioning / market / messaging / competitive |
| **Brand Specialist** | Logo / colors / typography / voice / collateral alignment |
| **SME** | General sub-5MW / early-stage / exploratory |

## Orchestrator vs. Experts

The main website widget runs **one** ElevenLabs agent: the **Orchestrator**. A single widget cannot switch between agents mid-conversation.

- **One widget = Orchestrator.** The Orchestrator handles greeting, qualification, simple answers, and routing logic. When a prospect needs deep expert input, the Orchestrator explains which expert would help and offers to schedule a call (or captures contact for follow-up).
- **Multi-agent routing** would require either:
  - Multiple widgets (one per expert) and front-end logic to show the right widget, or
  - A backend that routes ElevenLabs API calls to different agents based on intent.
- For the current setup, the Orchestrator is the single conversational interface.

## Creating agents in ElevenLabs

1. Go to [ElevenLabs](https://elevenlabs.io) → **Conversational AI** (or **Agents**).
2. Create a new agent (or edit the Orchestrator).
3. **Name & voice** — Set a friendly name and voice for the Orchestrator.
4. **Knowledge base** — Upload or paste these files from `packages/ai/knowledge-base/`:
   - `services.md`
   - `faqs.md`
   - `competitive-brief.md`
   - `guardrails.md`
   - `brand-guidelines.md`
5. **Instructions / System prompt** — Paste the system prompt from `orchestrator.md` (everything after the YAML frontmatter). Alternatively, paste the full file and strip the frontmatter if your setup supports it.
6. **Share / Embed** — Copy the agent ID and set it in your env (see below).

For expert agents (Engineer, Architect, etc.), create separate ElevenLabs agents with prompts tailored to each domain. The Orchestrator does not hand off to them automatically; it routes by offering scheduling or follow-up.

## Environment variable

Set the Orchestrator's agent ID so the widget loads the correct agent:

```bash
NEXT_PUBLIC_ELEVENLABS_AGENT_ID=<orchestrator-agent-id>
```

Add to `.env.local` (local) and Vercel (production). The main widget uses this ID.

## Mega Orchestrator (recommended)

For maximum capability in a single agent, use **`orchestrator-mega.md`**. It combines the orchestrator prompt with condensed expert knowledge from all 7 specialists. One agent embodies Engineer, Architect, Contractor, Scientist, PM, Marketing, and SME — no routing, full depth. Paste the system prompt + expert knowledge into ElevenLabs; upload the 4 knowledge-base files. Multiply and grow.

## File structure

```
packages/ai/
├── agent-suite/
│   ├── orchestrator.md        # Orchestrator (routes to experts)
│   ├── orchestrator-mega.md   # Mega: one agent, all expertise (recommended)
│   ├── README.md              # This file
│   ├── agents.json            # Manifest of all agents
└── knowledge-base/
    ├── services.md
    ├── faqs.md
    ├── competitive-brief.md
    ├── guardrails.md
    └── brand-guidelines.md
```

## Manifest

See `agents.json` for the full manifest: name, slug, file path, and one-line description for each agent. Used by docs and scripts.
