import { NextResponse } from "next/server";
import { createClient } from "@nextgen/database";

/** Cal.com BOOKING_CREATED payload shape */
type CalComPayload = {
  triggerEvent?: string;
  payload?: {
    id?: number;
    uid?: string;
    title?: string;
    startTime?: string;
    endTime?: string;
    attendees?: Array<{ email?: string; name?: string }>;
  };
};

/** Calendly invitee.created payload shape (simplified) */
type CalendlyPayload = {
  event?: string;
  payload?: {
    email?: string;
    name?: string;
    uri?: string;
    scheduled_event_start_time?: string;
    scheduled_event_end_time?: string;
    event?: string;
  };
};

function isCalComPayload(body: unknown): body is CalComPayload {
  const b = body as Record<string, unknown>;
  if (typeof b !== "object" || b == null) return false;
  if (b.triggerEvent === "BOOKING_CREATED") return true;
  const p = b.payload as { attendees?: unknown } | undefined;
  return Array.isArray(p?.attendees);
}

function isCalendlyPayload(body: unknown): body is CalendlyPayload {
  const b = body as Record<string, unknown>;
  if (typeof b !== "object" || b == null) return false;
  if (b.event === "invitee.created") return true;
  const p = b.payload as { scheduled_event_start_time?: string } | undefined;
  return typeof p?.scheduled_event_start_time === "string";
}

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.json(
      { error: "Scheduling webhook is not configured." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  let record: {
    source: "calcom" | "calendly";
    external_id: string | null;
    email: string;
    name: string | null;
    event_start: string;
    event_end: string;
    event_title: string | null;
    metadata: Record<string, unknown>;
  };

  if (isCalComPayload(body)) {
    if (body.triggerEvent !== "BOOKING_CREATED") {
      return NextResponse.json({ ok: true, skipped: "Ignoring non-BOOKING_CREATED Cal.com event" });
    }
    const p = body.payload;
    if (!p?.attendees?.length) {
      return NextResponse.json({ error: "Missing attendees in Cal.com payload" }, { status: 400 });
    }
    const attendee = p.attendees[0];
    const email = typeof attendee?.email === "string" ? attendee.email.trim() : "";
    if (!email) {
      return NextResponse.json({ error: "Missing email in Cal.com payload" }, { status: 400 });
    }
    const startTime = typeof p.startTime === "string" ? p.startTime : "";
    const endTime = typeof p.endTime === "string" ? p.endTime : "";
    if (!startTime || !endTime) {
      return NextResponse.json({ error: "Missing start/end time in Cal.com payload" }, { status: 400 });
    }
    record = {
      source: "calcom",
      external_id: typeof p.uid === "string" ? p.uid : typeof p.id === "number" ? String(p.id) : null,
      email,
      name: typeof attendee?.name === "string" ? attendee.name.trim() || null : null,
      event_start: startTime,
      event_end: endTime,
      event_title: typeof p.title === "string" ? p.title : null,
      metadata: { raw: body },
    };
  } else if (isCalendlyPayload(body)) {
    if (body.event !== "invitee.created") {
      return NextResponse.json({ ok: true, skipped: "Ignoring non-invitee.created Calendly event" });
    }
    const p = body.payload;
    if (!p) {
      return NextResponse.json({ error: "Missing payload in Calendly webhook" }, { status: 400 });
    }
    const email = typeof p.email === "string" ? p.email.trim() : "";
    if (!email) {
      return NextResponse.json({ error: "Missing email in Calendly payload" }, { status: 400 });
    }
    const startTime = typeof p.scheduled_event_start_time === "string" ? p.scheduled_event_start_time : "";
    const endTime = typeof p.scheduled_event_end_time === "string" ? p.scheduled_event_end_time : "";
    if (!startTime || !endTime) {
      return NextResponse.json({ error: "Missing scheduled_event_start/end_time in Calendly payload" }, { status: 400 });
    }
    const externalId = typeof p.uri === "string" ? p.uri.split("/").pop() ?? p.uri : null;
    record = {
      source: "calendly",
      external_id: externalId,
      email,
      name: typeof p.name === "string" ? p.name.trim() || null : null,
      event_start: startTime,
      event_end: endTime,
      event_title: null,
      metadata: { raw: body },
    };
  } else {
    return NextResponse.json({ error: "Unknown webhook payload format" }, { status: 400 });
  }

  const supabase = createClient(url, anonKey);

  if (record.external_id) {
    const { data: existing } = await supabase
      .from("scheduled_calls")
      .select("id")
      .eq("source", record.source)
      .eq("external_id", record.external_id)
      .limit(1)
      .maybeSingle();
    if (existing) {
      return NextResponse.json({ ok: true, duplicate: true });
    }
  }

  const { error } = await supabase.from("scheduled_calls").insert({
    source: record.source,
    external_id: record.external_id,
    email: record.email,
    name: record.name,
    event_start: record.event_start,
    event_end: record.event_end,
    event_title: record.event_title,
    metadata: record.metadata,
  });

  if (error) {
    console.error("Scheduling webhook insert error:", error);
    return NextResponse.json({ error: "Failed to store booking" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
