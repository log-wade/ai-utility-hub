import { NextResponse } from "next/server";
import { createClient } from "@nextgen/database";
import { notifyNewLead } from "@/lib/notify";

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.json(
      { error: "Contact form is not configured. Set Supabase environment variables." },
      { status: 503 }
    );
  }

  let body: {
    name?: string | null;
    email: string;
    company?: string | null;
    phone?: string | null;
    projectSize?: string | null;
    timeline?: string | null;
    message?: string | null;
  };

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
  const name = (body.name?.trim() ?? "").slice(0, MAX.name) || null;
  const company = (body.company?.trim() ?? "").slice(0, MAX.company) || null;
  const phone = (body.phone?.trim() ?? "").slice(0, MAX.phone) || null;
  const message = (body.message?.trim() ?? "").slice(0, MAX.message) || null;
  const timeline = (body.timeline?.trim() ?? "").slice(0, 100) || null;

  const supabase = createClient(url, anonKey);

  const { error } = await supabase.from("leads").insert({
    source: "contact_form",
    email: email.slice(0, MAX.email),
    name,
    company,
    phone,
    project_size: body.projectSize || null,
    timeline,
    message,
  });

  if (error) {
    console.error("Lead insert error:", error);
    return NextResponse.json(
      { error: "Failed to save your message. Please try again." },
      { status: 500 }
    );
  }

  // Fire-and-forget email notification (never blocks the response)
  notifyNewLead({
    source: "contact_form",
    email,
    name,
    company,
    phone,
    projectSize: body.projectSize || null,
    timeline,
    message,
  }).catch(() => {});

  // Fire-and-forget client request creation for the admin console pipeline
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";

  fetch(`${siteUrl}/api/client-requests`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      company,
      type: "Contact Form – Owner's Representative inquiry",
      summary: message || "New contact form submission from website.",
    }),
  }).catch(() => {});

  return NextResponse.json({ ok: true });
}
