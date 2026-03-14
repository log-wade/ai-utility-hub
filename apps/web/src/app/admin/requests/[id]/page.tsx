import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { buttonVariants } from "@nextgen/ui/button";
import { AdminRequestStatusForm } from "./AdminRequestStatusForm";

type RequestEvent = {
  id: string;
  event_type: string;
  message: string | null;
  created_at: string;
};

type ClientRequestDetail = {
  id: string;
  status: string;
  type: string;
  summary: string;
  external_email: string;
  external_name: string | null;
  company: string | null;
  submitted_at: string;
  events: RequestEvent[];
};

async function fetchAdminRequest(
  id: string,
): Promise<ClientRequestDetail | null> {
  const headers: HeadersInit = {};
  const secret = process.env.ADMIN_API_SHARED_SECRET;
  if (secret) {
    headers["x-nextgen-admin-secret"] = secret;
  }

  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";
  const res = await fetch(`${base}/api/admin/client-requests/${id}`, {
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  const json = await res.json();
  const request = json.request as Omit<ClientRequestDetail, "events"> | null;
  const events = (json.events as RequestEvent[] | undefined) ?? [];
  if (!request) return null;

  return { ...request, events };
}

async function updateRequest(formData: FormData) {
  "use server";

  const id = formData.get("id");
  const status = formData.get("status");
  const note = formData.get("note");

  if (typeof id !== "string" || !id) return;

  const body: { status?: string; note?: string } = {};
  if (typeof status === "string" && status) {
    body.status = status;
  }
  if (typeof note === "string" && note.trim()) {
    body.note = note.trim();
  }

  if (!body.status && !body.note) return;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  const secret = process.env.ADMIN_API_SHARED_SECRET;
  if (secret) {
    headers["x-nextgen-admin-secret"] = secret;
  }

  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://nextgenmissioncritical.com";
  await fetch(`${base}/api/admin/client-requests/${id}`, {
    method: "PATCH",
    headers,
    body: JSON.stringify(body),
  });

  revalidatePath("/admin/requests");
  revalidatePath(`/admin/requests/${id}`);
}

type DetailPageProps = {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ list?: string }>;
};

export default async function AdminRequestDetailPage({
  params,
  searchParams,
}: DetailPageProps) {
  const { id } = await params;
  const request = await fetchAdminRequest(id);
  if (!request) notFound();

  const listQuery = searchParams
    ? (await searchParams).list
    : undefined;
  const backHref =
    listQuery && listQuery.trim()
      ? `/admin/requests?${decodeURIComponent(listQuery.trim())}`
      : "/admin/requests";

  const statusLabel =
    request.status === "open"
      ? "Open"
      : request.status === "in_review"
        ? "In Review"
        : request.status === "closed"
          ? "Closed"
          : request.status;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground-primary">
            Request Detail
          </h2>
          <p className="mt-1 text-sm text-foreground-muted">
            Type: {request.type} · Status:{" "}
            <span className="font-medium text-brand-primary">{statusLabel}</span>
          </p>
        </div>
        <a
          href={backHref}
          className={buttonVariants({ size: "sm", variant: "outline" })}
        >
          ← Back to list
        </a>
      </div>

      <section className="rounded-lg border border-border bg-background-elevated p-4 sm:p-6">
        <h3 className="mb-3 text-sm font-semibold text-foreground-primary">
          Client
        </h3>
        <dl className="grid gap-3 text-sm text-foreground-secondary sm:grid-cols-2">
          <div>
            <dt className="text-foreground-muted">Name</dt>
            <dd>{request.external_name || request.external_email}</dd>
          </div>
          <div>
            <dt className="text-foreground-muted">Email</dt>
            <dd>{request.external_email}</dd>
          </div>
          <div>
            <dt className="text-foreground-muted">Company</dt>
            <dd>{request.company || "—"}</dd>
          </div>
          <div>
            <dt className="text-foreground-muted">Submitted</dt>
            <dd>{new Date(request.submitted_at).toLocaleString()}</dd>
          </div>
        </dl>
      </section>

      <section className="rounded-lg border border-border bg-background-elevated p-4 sm:p-6">
        <h3 className="mb-3 text-sm font-semibold text-foreground-primary">
          Summary
        </h3>
        <p className="text-sm text-foreground-secondary">{request.summary}</p>
      </section>

      <section className="rounded-lg border border-border bg-background-elevated p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground-primary">
            Status &amp; Internal Notes
          </h3>
        </div>
        <AdminRequestStatusForm
          requestId={request.id}
          currentStatus={statusLabel}
          action={updateRequest}
        />
      </section>

      <section className="rounded-lg border border-border bg-background-elevated p-4 sm:p-6">
        <h3 className="mb-3 text-sm font-semibold text-foreground-primary">
          Events
        </h3>
        {request.events.length === 0 ? (
          <p className="text-sm text-foreground-muted">
            No events recorded for this request yet.
          </p>
        ) : (
          <ul className="space-y-3 text-sm">
            {request.events.map((e) => (
              <li
                key={e.id}
                className="border-b border-border/60 pb-2 last:border-0"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-foreground-primary">
                    {e.event_type}
                  </span>
                  <span className="text-xs text-foreground-muted">
                    {new Date(e.created_at).toLocaleString()}
                  </span>
                </div>
                {e.message && (
                  <p className="mt-1 text-foreground-secondary">{e.message}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

