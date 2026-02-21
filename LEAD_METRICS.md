# Lead Metrics Instrumentation

**Purpose:** Track funnel steps and scheduled calls for investor storytelling. See the Lead Metrics Framework (researcher outcome) for full metrics definitions and investor narrative structure.

---

## 1. Event Tracking (Vercel Analytics)

Custom events are sent via `@vercel/analytics` `track()`. View in Vercel Dashboard → Project → Analytics.

| Event | When | Props |
|-------|------|-------|
| `lead_form_submitted` | Contact form submitted successfully | `source: "contact_form"` |
| `ai_conversation_started` | User first interacts with ElevenLabs widget (once per session) | — |
| `scheduling_cta_clicked` | User clicks Cal.com/Calendly link | `source: "contact_page"` \| `"thank_you"` |

**Implementation:**

- `apps/web/src/lib/analytics.ts` — `track()` wrapper
- `apps/web/src/app/contact/contact-form.tsx` — form success + thank-you scheduling link
- `apps/web/src/app/contact/page.tsx` — uses `SchedulingCtaLink` for main CTA
- `apps/web/src/components/elevenlabs-widget.tsx` — first click on widget container
- `apps/web/src/components/scheduling-cta-link.tsx` — reusable CTA with tracking

**Requirements:**

- Vercel Analytics (included; Pro/Enterprise for custom events)
- No extra env vars

---

## 2. Cal.com / Calendly Webhook

Webhook endpoint receives booking events and stores them in Supabase `scheduled_calls`.

**Endpoint:** `POST /api/scheduling-webhook`

**Supported payloads:**

- **Cal.com:** `triggerEvent: "BOOKING_CREATED"` — stores attendee email, name, event start/end
- **Calendly:** `event: "invitee.created"` — stores invitee email, name, scheduled times

**Stored fields:** `source`, `external_id`, `email`, `name`, `event_start`, `event_end`, `event_title`, `metadata`

**Idempotency:** Duplicate bookings (same `source` + `external_id`) are ignored.

---

## 3. Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL (for webhook inserts) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key (already used for leads) |
| `NEXT_PUBLIC_CALENDLY_URL` | Recommended | Cal.com or Calendly scheduling link |
| `NEXT_PUBLIC_ELEVENLABS_AGENT_ID` | Optional | ElevenLabs widget (for `ai_conversation_started`) |

No new env vars are required beyond what's in `.env.example` and `DEPLOYMENT.md`.

---

## 4. Setup: Cal.com Webhook

1. **Cal.com** → Event Types → Your event → Automation / Webhooks
2. Add webhook: `https://nextgenmissioncritical.com/api/scheduling-webhook` (or your production URL)
3. Select trigger: **Booking Created**
4. Save

Cal.com sends `triggerEvent: "BOOKING_CREATED"` and our handler parses `payload.attendees[0]`, `payload.startTime`, `payload.endTime`.

---

## 5. Setup: Calendly Webhook

**Note:** Calendly webhooks require a paid plan (Standard, Teams, or Enterprise).

1. **Calendly API** — create webhook subscription via [API](https://developer.calendly.com/api-docs/YXU2Y2Y0NjYtYTIzZi00NzQ5LTk1OWItYjM4MTU1MmM1Mjlj-create-a-webhook-subscription) or use a third-party integration
2. Set URL: `https://nextgenmissioncritical.com/api/scheduling-webhook`
3. Subscribe to event: `invitee.created`

If Calendly sends a different payload structure (e.g., resource URI instead of inline data), the handler may need adjustment. Check webhook logs and update `apps/web/src/app/api/scheduling-webhook/route.ts`.

---

## 6. Database

**Migration:** `supabase/migrations/20260220100000_create_scheduled_calls.sql`

Run: `npx supabase db push` or paste migration in Supabase SQL Editor.

**Table:** `scheduled_calls`

- `id`, `created_at`, `source`, `external_id`, `email`, `name`, `event_start`, `event_end`, `event_title`, `metadata`, `lead_id` (optional FK to `leads`)

---

## 7. SQL for Investor Metrics

```sql
-- Scheduled calls this month
SELECT COUNT(*) FROM scheduled_calls
WHERE created_at >= date_trunc('month', now());

-- Qualified-to-booked: leads with scheduled calls
SELECT l.id, l.email, l.qualification_score, sc.event_start
FROM leads l
JOIN scheduled_calls sc ON sc.email = l.email
WHERE l.source = 'ai_conversation' AND l.qualification_score >= 40;
```

---

## 8. Files Changed

| File | Purpose |
|------|---------|
| `apps/web/src/lib/analytics.ts` | Track helper |
| `apps/web/src/components/scheduling-cta-link.tsx` | CTA link with tracking |
| `apps/web/src/app/contact/contact-form.tsx` | Form + thank-you CTA tracking |
| `apps/web/src/app/contact/page.tsx` | SchedulingCtaLink usage |
| `apps/web/src/components/elevenlabs-widget.tsx` | AI conversation started tracking |
| `apps/web/src/app/api/scheduling-webhook/route.ts` | Cal.com/Calendly webhook handler |
| `supabase/migrations/20260220100000_create_scheduled_calls.sql` | `scheduled_calls` table |
