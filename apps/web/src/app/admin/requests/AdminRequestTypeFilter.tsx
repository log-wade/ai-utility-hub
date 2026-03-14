"use client";

import { useRouter, useSearchParams } from "next/navigation";

const TYPE_OPTIONS = [
  { value: "all", label: "All" },
  { value: "inquiry", label: "Inquiry" },
  { value: "project", label: "Project" },
  { value: "design_oversight", label: "Design oversight" },
  { value: "site_selection", label: "Site selection" },
  { value: "ai_tools", label: "AI tools" },
  { value: "other", label: "Other" },
] as const;

type Props = { currentStatus: string; currentDir: string };

export function AdminRequestTypeFilter({
  currentStatus,
  currentDir,
}: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentType = searchParams.get("type") ?? "all";

  function buildQuery(type: string): string {
    const sp = new URLSearchParams();
    if (currentStatus !== "all") sp.set("status", currentStatus);
    if (type !== "all") sp.set("type", type);
    if (currentDir !== "desc") sp.set("dir", currentDir);
    const s = sp.toString();
    return s ? `?${s}` : "";
  }

  return (
    <select
      className="rounded-md border border-border bg-background-elevated px-2 py-1 text-sm text-foreground-primary outline-none focus:border-brand-primary"
      value={currentType}
      onChange={(e) => {
        const qs = buildQuery(e.target.value);
        router.push(`/admin/requests${qs}`);
      }}
    >
      {TYPE_OPTIONS.map((t) => (
        <option key={t.value} value={t.value}>
          {t.label}
        </option>
      ))}
    </select>
  );
}
