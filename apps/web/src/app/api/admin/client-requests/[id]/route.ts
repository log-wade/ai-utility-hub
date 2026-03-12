import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { assertAdminRequest } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  const authError = assertAdminRequest(req);
  if (authError) return authError;

  const id = req.url.split("/").pop() || "";

  const supabase = getSupabaseAdmin();

  const { data: request, error } = await supabase
    .from("client_requests")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !request) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { data: events } = await supabase
    .from("client_request_events")
    .select("*")
    .eq("request_id", id)
    .order("created_at", { ascending: false });

  return NextResponse.json({
    request,
    events: events ?? [],
  });
}

export async function PATCH(req: NextRequest) {
  const authError = assertAdminRequest(req);
  if (authError) return authError;

  const id = req.url.split("/").pop() || "";

  const supabase = getSupabaseAdmin();
  let body: { status?: string; note?: string };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  const events: any[] = [];

  if (body.status) {
    updates.status = body.status;
    updates.last_updated_at = new Date().toISOString();
    events.push({
      request_id: id,
      event_type: "status_changed",
      previous_status: null,
      new_status: body.status,
      message: null,
      created_by: "admin",
    });
  }

  if (body.note && body.note.trim()) {
    events.push({
      request_id: id,
      event_type: "note_added",
      previous_status: null,
      new_status: null,
      message: body.note.trim(),
      created_by: "admin",
    });
  }

  if (Object.keys(updates).length === 0 && events.length === 0) {
    return NextResponse.json({ ok: true });
  }

  if (Object.keys(updates).length > 0) {
    const { error: updateError } = await supabase
      .from("client_requests")
      .update(updates)
      .eq("id", id);

    if (updateError) {
      console.error("admin/client-requests/[id]: update error", updateError);
      return NextResponse.json(
        { error: "Failed to update request" },
        { status: 500 },
      );
    }
  }

  if (events.length > 0) {
    await supabase.from("client_request_events").insert(events);
  }

  return NextResponse.json({ ok: true });
}

