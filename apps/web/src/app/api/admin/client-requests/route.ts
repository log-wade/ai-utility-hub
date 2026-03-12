import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { assertAdminRequest } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  const authError = assertAdminRequest(req);
  if (authError) return authError;

  const supabase = getSupabaseAdmin();

  const { data, error } = await supabase
    .from("client_requests")
    .select(
      "id, submitted_at, status, type, summary, external_email, external_name, company, project_id",
    )
    .order("submitted_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("admin/client-requests: query error", error);
    return NextResponse.json(
      { error: "Failed to load client requests" },
      { status: 500 },
    );
  }

  const toLabel = (status: string | null) => {
    switch (status) {
      case "open":
        return "Open";
      case "in_review":
        return "In Review";
      case "closed":
        return "Closed";
      default:
        return status || "Open";
    }
  };

  const items =
    data?.map((row: any) => ({
      id: row.id,
      submittedAt: row.submitted_at,
      clientName: row.external_name || row.external_email,
      email: row.external_email,
      company: row.company || null,
      projectName: null as string | null,
      type: row.type,
      status: toLabel(row.status),
      summary: row.summary,
    })) ?? [];

  return NextResponse.json(items);
}

