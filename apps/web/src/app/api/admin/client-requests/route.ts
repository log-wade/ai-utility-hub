import { NextRequest, NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import { assertAdminRequest } from "@/lib/admin-auth";

const VALID_STATUSES = ["open", "in_review", "closed"] as const;

export async function GET(req: NextRequest) {
  const authError = assertAdminRequest(req);
  if (authError) return authError;

  const { searchParams } = req.nextUrl;
  const statusParam = searchParams.get("status");
  const typeParam = searchParams.get("type");
  const dir = searchParams.get("dir");
  const ascending =
    dir === "asc" || dir === "desc" ? dir === "asc" : false;

  const supabase = getSupabaseAdmin();

  let query = supabase
    .from("client_requests")
    .select(
      "id, submitted_at, status, type, summary, external_email, external_name, company, project_id",
    )
    .order("submitted_at", { ascending })
    .limit(50);

  if (
    statusParam &&
    VALID_STATUSES.includes(statusParam as (typeof VALID_STATUSES)[number])
  ) {
    query = query.eq("status", statusParam);
  }
  if (typeParam && typeParam !== "all") {
    query = query.eq("type", typeParam);
  }

  const { data, error } = await query;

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

