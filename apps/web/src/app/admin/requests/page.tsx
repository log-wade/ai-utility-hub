import Link from "next/link";
import { NextRequest } from "next/server";
import { buttonVariants } from "@nextgen/ui/button";

type ClientRequestSummary = {
  id: string;
  submittedAt: string;
  clientName: string;
  email: string;
  company: string | null;
  projectName: string | null;
  type: string;
  status: string;
  summary: string;
};

async function fetchAdminRequests(): Promise<ClientRequestSummary[]> {
  const headers: HeadersInit = {};
  const secret = process.env.NEXTGEN_ADMIN_BROWSER_SECRET;
  if (secret) {
    headers["x-nextgen-admin-secret"] = secret;
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_SITE_URL || ""}/api/admin/client-requests`, {
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  const data = (await res.json()) as ClientRequestSummary[];
  return Array.isArray(data) ? data : [];
}

export default async function AdminRequestsPage() {
  const requests = await fetchAdminRequests();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground-primary">
            Client Requests
          </h2>
          <p className="mt-1 text-sm text-foreground-muted">
            Live requests captured from forms and AI flows. Use this view to
            monitor and triage.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-border bg-background-elevated">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-background-surface">
              <th className="px-4 py-3 text-left font-medium text-foreground-muted">
                Client
              </th>
              <th className="px-4 py-3 text-left font-medium text-foreground-muted">
                Company
              </th>
              <th className="px-4 py-3 text-left font-medium text-foreground-muted">
                Type
              </th>
              <th className="px-4 py-3 text-left font-medium text-foreground-muted">
                Status
              </th>
              <th className="px-4 py-3 text-left font-medium text-foreground-muted">
                Submitted
              </th>
              <th className="px-4 py-3 text-left font-medium text-foreground-muted">
                Summary
              </th>
              <th className="px-4 py-3 text-right font-medium text-foreground-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {requests.length === 0 ? (
              <tr>
                <td
                  className="px-4 py-6 text-center text-foreground-muted"
                  colSpan={7}
                >
                  No live client requests found. They will appear here once
                  requests are created.
                </td>
              </tr>
            ) : (
              requests.map((r) => (
                <tr
                  key={r.id}
                  className="border-b border-border/70 last:border-0 hover:bg-background-hover/40"
                >
                  <td className="px-4 py-3 text-foreground-primary">
                    <div className="flex flex-col">
                      <span className="font-medium">{r.clientName}</span>
                      <span className="text-xs text-foreground-muted">
                        {r.email}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-foreground-secondary">
                    {r.company || "—"}
                  </td>
                  <td className="px-4 py-3 text-foreground-secondary">
                    {r.type}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-background-surface px-2.5 py-0.5 text-xs font-medium text-brand-primary">
                      {r.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-foreground-secondary">
                    {new Date(r.submittedAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-foreground-secondary">
                    {r.summary.length > 80
                      ? r.summary.slice(0, 77) + "…"
                      : r.summary}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/requests/${r.id}`}
                      className={buttonVariants({
                        size: "sm",
                        variant: "outline",
                      })}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

