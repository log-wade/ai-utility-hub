# @nextgen/ai

AI agent utilities, prompts, knowledge base, and **lead qualification flow** for NextGen Mission Critical.

## Contents

- **Knowledge base** — `knowledge-base/*.md` (services, FAQs, competitive brief) for ingestion by ElevenLabs or other AI agents.
- **Lead qualification** — Questions and routing rules so the agent can qualify leads and recommend next steps.

## Lead qualification flow

### Overview

The agent asks a short set of qualification questions, then routing rules suggest one of:

| Outcome | When | Action |
|--------|------|--------|
| `schedule_call` | High intent, ready to talk (score ≥ 40–60, or high-intent keywords) | Open Cal.com/Calendly link |
| `send_to_resources` | Early stage, research only | Point to Resources / Insights |
| `follow_up` | Captured lead, not ready to schedule | Save lead; we follow up later |

### Usage

```ts
import {
  QUALIFICATION_QUESTIONS,
  evaluateRouting,
  type QualificationAnswers,
} from "@nextgen/ai";

// 1. Agent asks each question (use question.description / question.hint for phrasing)
// 2. Collect answers into QualificationAnswers
const answers: QualificationAnswers = {
  project_size: "2–3 MW",
  timeline: "Q2 2026",
  location: "Southeast US",
  budget_range: "under $15M",
  existing_team: "no team yet",
};

const result = evaluateRouting(answers);
// result.outcome === "schedule_call" | "send_to_resources" | "follow_up"
// result.score, result.triggers optional for logging
```

### Integration

#### (a) ElevenLabs Conversational AI widget

- **Questions:** Use `QUALIFICATION_QUESTIONS` in your ElevenLabs agent config or custom instructions so the agent asks: project size (MW), timeline, location/region, budget range, existing team. Each item has `field`, `label`, `description`, and optional `hint` for consistent phrasing.
- **Routing:** After the conversation (or at a defined step), map the extracted answers to `QualificationAnswers`, call `evaluateRouting(answers)`, and use `outcome` to drive the suggested CTA (schedule call vs. browse resources vs. we’ll follow up).

#### (b) Cal.com / Calendly (schedule_call)

- **Current:** When `outcome === "schedule_call"`, open the scheduling link. The app uses `NEXT_PUBLIC_CALENDLY_URL` (see `apps/web` Contact page). The widget or front end should open this URL (e.g. `window.open(process.env.NEXT_PUBLIC_CALENDLY_URL)` or a “Schedule a call” button that points to it).
- **Future:** A Cal.com API integration could create or suggest a specific event type server-side; this package only defines the flow and outcome; the actual “open URL” or API call stays in the app/widget layer.

#### (c) Supabase leads (future)

- **Current:** `apps/web/src/app/api/contact/route.ts` inserts into the `leads` table (source, email, name, company, phone, project_size, timeline, message). Field names in `QualificationAnswers` align with `project_size`, `timeline`; `location`, `budget_range`, `existing_team` can be added as columns or stored in a JSON field.
- **Future:** Store transcript + qualification score (e.g. `QualificationScore.outcome`, `QualificationScore.score`, `QualificationScore.triggers`) in a `conversations` table or extend `leads` so analytics and follow-up can use the same routing logic.

## Files

| File | Purpose |
|------|--------|
| `src/qualification-questions.ts` | Question definitions and `QualificationQuestion` / `QualificationField` types |
| `src/routing-rules.ts` | `RoutingOutcome`, `QualificationScore`, `evaluateRouting()` |
| `src/lead-qualification.ts` | Re-exports for a single import path |
| `src/index.ts` | Package exports including lead qualification |
| `knowledge-base/` | Markdown content for the AI agent |
