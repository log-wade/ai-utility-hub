const RESEND_API_KEY = process.env.RESEND_API_KEY;
const NOTIFICATION_EMAIL = "info@nextgenmissioncritical.com";

interface LeadNotification {
  source: "contact_form" | "ai_conversation";
  email: string;
  name?: string | null;
  company?: string | null;
  phone?: string | null;
  projectSize?: string | null;
  timeline?: string | null;
  message?: string | null;
  qualificationScore?: number | null;
  routingOutcome?: string | null;
}

/**
 * Send an email notification to info@ when a new lead is captured.
 * Uses Resend HTTP API directly — no extra npm package required.
 * Fails silently so lead capture is never blocked by email issues.
 */
export async function notifyNewLead(lead: LeadNotification): Promise<void> {
  if (!RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — skipping email notification");
    return;
  }

  const sourceLabel =
    lead.source === "contact_form" ? "Contact Form" : "AI Conversation";

  const details = [
    `Source: ${sourceLabel}`,
    `Email: ${lead.email}`,
    lead.name && `Name: ${lead.name}`,
    lead.company && `Company: ${lead.company}`,
    lead.phone && `Phone: ${lead.phone}`,
    lead.projectSize && `Project Size: ${lead.projectSize}`,
    lead.timeline && `Timeline: ${lead.timeline}`,
    lead.qualificationScore != null &&
      `Qualification Score: ${lead.qualificationScore}`,
    lead.routingOutcome && `Routing: ${lead.routingOutcome}`,
    lead.message && `\nMessage:\n${lead.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "NextGen Leads <onboarding@resend.dev>",
        to: [NOTIFICATION_EMAIL],
        subject: `New ${sourceLabel} Lead: ${lead.name || lead.email}`,
        text: [
          `New lead received via ${sourceLabel}`,
          "",
          details,
          "",
          "View all leads in your Supabase dashboard.",
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error("Resend email error:", res.status, err);
    }
  } catch (err) {
    console.error("Failed to send lead notification email:", err);
  }
}
