import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@nextgen/ui/button";
import { AdminRequestTypeFilter } from "./AdminRequestTypeFilter";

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

const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "open", label: "Open" },
  { value: "in_review", label: "In Review" },
  { value: "closed", label: "Closed" },
] as const;


function buildQueryString(params: {
  status?: string;
  type?: string;
  dir?: string;
}): string {
  const sp = new URLSearchParams();
  if (params.status && params.status !== "all") sp.set("status", params.status);
  if (params.type && params.type !== "all") sp.set("type", params.type);
  if (params.dir) sp.set("dir", params.dir);
  const s = sp.toString();
  return s ? `?${s}` : "";
}

async function fetchAdminRequests(queryString: string): Promise<ClientRequestSummary[]> {
  const headers: HeadersInit = {};
  const secret = process.env.ADMIN_API_SHARED_SECRET;
  if (secret) {
    headers["x-nextgen-admin-secret"] = secret;
  }

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const res = await fetch(`${base}/api/admin/client-requests${queryString}`, {
    headers,
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  const data = (await res.json()) as ClientRequestSummary[];
  return Array.isArray(data) ? data : [];
}

function statusBadgeClass(status: string): string {
  switch (status) {
    case "Open":
      return "bg-brand-primary/15 text-brand-primary";
    case "In Review":
      return "bg-amber-500/15 text-amber-600 dark:text-amber-400";
    case "Closed":
      return "bg-foreground-muted/15 text-foreground-muted";
    default:
      return "bg-background-surface text-foreground-secondary";
  }
}

type SearchParams = { status?: string; type?: string; dir?: string };
type PageProps = { searchParams?: Promise<SearchParams> };

export default async function AdminRequestsPage(props: PageProps) {
  const raw = await (props.searchParams ?? Promise.resolve({} as SearchParams));
  const status = raw.status ?? "all";
  const type = raw.type ?? "all";
  const dir = raw.dir ?? "desc";

  const queryString = buildQueryString({ status, type, dir });
  const requests = await fetchAdminRequests(queryString);

  const hasActiveFilters = status !== "all" || type !== "all";
  const nextDir = dir === "desc" ? "asc" : "desc";
  const sortLink = buildQueryString({ status, type, dir: nextDir });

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

      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-background-surface px-3 py-2">
        <span className="text-xs font-medium uppercase tracking-wide text-foreground-muted">
          Status
        </span>
        {STATUS_OPTIONS.map((opt) => {
          const isActive = status === opt.value;
          const qs = buildQueryString({ ...{ status: opt.value, type, dir } });
          return (
            <Link
              key={opt.value}
              href={`/admin/requests${qs}`}
              className={
                isActive
                  ? "rounded-full bg-brand-primary/20 px-3 py-1 text-xs font-medium text-brand-primary"
                  : "rounded-full bg-background-elevated px-3 py-1 text-xs font-medium text-foreground-secondary hover:bg-background-hover/60 hover:text-foreground-primary"
              }
            >
              {opt.label}
            </Link>
          );
        })}
        <span className="ml-2 border-l border-border pl-2 text-xs font-medium uppercase tracking-wide text-foreground-muted">
          Type
        </span>
        <Suspense fallback={<span className="text-foreground-muted">…</span>}>
          <AdminRequestTypeFilter currentStatus={status} currentDir={dir} />
        </Suspense>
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
                <Link
                  href={`/admin/requests${sortLink}`}
                  className="inline-flex items-center gap-1 hover:text-foreground-primary"
                >
                  Submitted
                  {dir === "desc" ? (
                    <span className="text-foreground-muted" aria-hidden>↓</span>
                  ) : (
                    <span className="text-foreground-muted" aria-hidden>↑</span>
                  )}
                </Link>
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
                  className="px-4 py-8 text-center text-foreground-muted"
                  colSpan={7}
                >
                  {hasActiveFilters ? (
                    <>
                      No requests match these filters.{" "}
                      <Link
                        href="/admin/requests"
                        className="font-medium text-brand-primary underline hover:no-underline"
                      >
                        Clear filters
                      </Link>
                    </>
                  ) : (
                    "No client requests yet. New contact form submissions will appear here."
                  )}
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
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClass(r.status)}`}
                    >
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
                      href={`/admin/requests/${r.id}${queryString ? `?list=${encodeURIComponent(queryString.slice(1))}` : ""}`}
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

