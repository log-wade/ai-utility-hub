import { NextResponse } from "next/server";
import { createClient } from "@nextgen/database";
import { notifyNewLead } from "@/lib/notify";

/** Payload from ElevenLabs widget or any AI conversation capture. */
interface AiLeadPayload {
  email: string;
  name?: string | null;
  company?: string | null;
  phone?: string | null;
  project_size?: string | null;
  timeline?: string | null;
  location?: string | null;
  budget_range?: string | null;
  message?: string | null;
  qualification_score?: number | null;
  routing_outcome?: string | null; // schedule_call | send_to_resources | follow_up
  transcript?: unknown;
  metadata?: Record<string, unknown>;
}

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.json(
      { error: "AI lead capture is not configured. Set Supabase environment variables." },
      { status: 503 }
    );
  }

  let body: AiLeadPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  const MAX = { name: 255, email: 255, company: 255, phone: 50, message: 2000 };
  const sanitize = (v: unknown, len: number) =>
    (typeof v === "string" ? v.trim().slice(0, len) : "") || null;

  const name = sanitize(body.name, MAX.name);
  const company = sanitize(body.company, MAX.company);
  const phone = sanitize(body.phone, MAX.phone);
  const projectSize = sanitize(body.project_size, 100);
  const timeline = sanitize(body.timeline, 100);
  const message = sanitize(body.message, MAX.message);
  const qualificationScore =
    typeof body.qualification_score === "number"
      ? Math.min(100, Math.max(0, body.qualification_score))
      : null;

  const supabase = createClient(url, anonKey);

  const { error } = await supabase.from("leads").insert({
    source: "ai_conversation",
    email: email.slice(0, MAX.email),
    name,
    company,
    phone,
    project_size: projectSize,
    timeline,
    location: sanitize(body.location, 255),
    budget_range: sanitize(body.budget_range, 100),
    message,
    qualification_score: qualificationScore,
    transcript: body.transcript != null ? body.transcript : null,
    metadata:
      body.metadata != null
        ? {
            ...(typeof body.metadata === "object" && body.metadata !== null
              ? body.metadata
              : {}),
            routing_outcome: body.routing_outcome ?? null,
          }
        : body.routing_outcome != null
          ? { routing_outcome: body.routing_outcome }
          : null,
  });

  if (error) {
    console.error("AI lead insert error:", error);
    return NextResponse.json(
      { error: "Failed to save your conversation. Please try the contact form." },
      { status: 500 }
    );
  }

  // Fire-and-forget email notification (never blocks the response)
  notifyNewLead({
    source: "ai_conversation",
    email,
    name,
    company,
    phone,
    projectSize,
    timeline,
    message,
    qualificationScore,
    routingOutcome: body.routing_outcome || null,
  }).catch(() => {});

  return NextResponse.json({ ok: true });
}
