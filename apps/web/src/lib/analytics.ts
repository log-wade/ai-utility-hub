/**
 * Lead funnel analytics — Vercel Analytics custom events.
 * Used for investor metrics: form submit, AI conversation start, scheduling CTA click.
 * See LEAD_METRICS.md for setup and event definitions.
 */
import { track as vercelTrack } from "@vercel/analytics";

export type LeadFunnelEvent =
  | "lead_form_submitted"
  | "ai_conversation_started"
  | "scheduling_cta_clicked";

export function track(event: LeadFunnelEvent, props?: Record<string, string | number | boolean>) {
  vercelTrack(event, props);
}
