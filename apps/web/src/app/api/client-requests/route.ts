import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

type CreateRequestBody = {
  name?: string | null;
  email?: string | null;
  company?: string | null;
  projectName?: string | null;
  type?: string | null;
  summary?: string | null;
};

export async function POST(req: NextRequest) {
  let body: CreateRequestBody;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const email = (body.email || "").trim();
  const name = (body.name || "").trim();
  const company = (body.company || "").trim() || null;
  const projectName = (body.projectName || "").trim() || null;
  const type = (body.type || "").trim();
  const summary = (body.summary || "").trim();

  if (!email || !type || !summary) {
    return NextResponse.json(
      { error: "email, type, and summary are required" },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdmin();

  // Upsert client by email
  const { data: clientRow, error: clientError } = await supabase
    .from("clients")
    .upsert(
      {
        email,
        name: name || email,
        company,
      },
      { onConflict: "email" },
    )
    .select("*")
    .single();

  if (clientError || !clientRow) {
    console.error("client-requests: client upsert error", clientError);
    return NextResponse.json(
      { error: "Failed to create client record" },
      { status: 500 },
    );
  }

  // For now, we do not create a structured project row; that can be added later.
  const projectId = null;

  const { data: requestRow, error: requestError } = await supabase
    .from("client_requests")
    .insert({
      client_id: clientRow.id,
      project_id: projectId,
      external_email: email,
      external_name: name || null,
      company,
      type,
      status: "open",
      summary,
    })
    .select("*")
    .single();

  if (requestError || !requestRow) {
    console.error("client-requests: insert error", requestError);
    return NextResponse.json(
      { error: "Failed to create client request" },
      { status: 500 },
    );
  }

  // Create initial event (optional, but helpful)
  await supabase.from("client_request_events").insert({
    request_id: requestRow.id,
    event_type: "created",
    previous_status: null,
    new_status: "open",
    message: "Request created via public API",
    created_by: "system",
  });

  return NextResponse.json(
    {
      id: requestRow.id,
      status: requestRow.status,
      submittedAt: requestRow.submitted_at,
    },
    { status: 201 },
  );
}

