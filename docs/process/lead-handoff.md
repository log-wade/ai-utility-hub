# Lead Handoff Process — NextGen Mission Critical

Internal process for qualified leads. Based on routing and escalation rules in `packages/ai/src/`.

---

## Qualification Score Thresholds

Leads are scored 0–100. Routing outcome:

| Score | Outcome | Action |
|-------|---------|--------|
| ≥ 60 + high intent | `schedule_call` | Offer Cal.com/Calendly link; open scheduling |
| ≥ 40 (no early-stage signals) | `schedule_call` | Offer scheduling |
| ≥ 20 or any answers | `follow_up` | Capture contact; add to CRM; follow up within 2 business days |
| &lt; 20, no answers | `send_to_resources` | Point to resources/insights; no capture required |

---

## Score Contributors

- **Project size** (sub-5MW, specific MW): +20
- **Timeline** (near-term, quarter/year mentioned): +25
- **Location** given: +10
- **Budget range** given: +15
- **Existing team** clarified: +10
- **High intent keywords** (schedule, call, ready, urgent): +25
- **Early-stage keywords** (exploring, research, no timeline): -20

---

## Escalation — Hand to Human

When any of these conditions are met, route to human (partner or team):

1. **High budget** — $5M+, multi-site, 5MW+
2. **Explicit human request** — "Speak to a person," "sales rep," etc.
3. **Frustration detected** — "Not helpful," "waste of time," etc.
4. **Legal or complex** — Contract, legal, attorney, liability

**Response:** "I'd like to connect you with our team directly. Please schedule a call using the link I'll share, or share your email and we'll reach out within one business day."

---

## CRM Fields

Capture for all `follow_up` and `schedule_call`:

- Name
- Email
- Phone (optional)
- Company (optional)
- Project size (MW)
- Timeline
- Location
- Budget range
- Existing team
- Qualification score
- Outcome
- Transcript/summary (if from AI conversation)
- Source (form, AI, referral)

---

## Routing Logic Reference

See `packages/ai/src/routing-rules.ts` and `escalation-rules.ts` for implementation.
