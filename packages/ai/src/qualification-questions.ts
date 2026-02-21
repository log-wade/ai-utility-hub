/**
 * Lead qualification questions for the AI agent.
 * The agent asks these to qualify leads before routing (schedule call, resources, follow-up).
 */

/** Single qualification question with field name and description for the AI agent. */
export interface QualificationQuestion {
  /** Machine-readable field key; aligns with leads table and routing inputs. */
  field: QualificationField;
  /** Short label for UI or logs. */
  label: string;
  /** Description for the AI agent: what to ask and how to phrase it. */
  description: string;
  /** Optional hint for expected format (e.g. "e.g. 1–5 MW", "e.g. Q2 2026"). */
  hint?: string;
}

/** Field names used in qualification; match contact form / leads where applicable. */
export type QualificationField =
  | "project_size"
  | "timeline"
  | "location"
  | "budget_range"
  | "existing_team";

/**
 * Ordered list of qualification questions the AI agent should ask.
 * Order can be adjusted for conversation flow (e.g. project size first, then timeline).
 */
export const QUALIFICATION_QUESTIONS: readonly QualificationQuestion[] = [
  {
    field: "project_size",
    label: "Project size",
    description:
      "Ask about the size of the data center project in megawatts (MW). Sub-5MW is our sweet spot; note if they mention specific MW or 'small' / 'medium'.",
    hint: "e.g. 1–5 MW, sub-5MW",
  },
  {
    field: "timeline",
    label: "Timeline",
    description:
      "Ask when they plan to break ground or need to be operational. Helps distinguish urgent vs. early-stage.",
    hint: "e.g. Q2 2026, 12–18 months",
  },
  {
    field: "location",
    label: "Location / region",
    description:
      "Ask for general location or region (state, country). Useful for routing and follow-up.",
    hint: "e.g. Southeast US, Midwest",
  },
  {
    field: "budget_range",
    label: "Budget range",
    description:
      "Ask for a rough budget range if they're comfortable sharing. Do not promise pricing; use for qualification only.",
    hint: "e.g. under $10M, $10–50M",
  },
  {
    field: "existing_team",
    label: "Existing team",
    description:
      "Ask whether they have an internal team, GC, or owner's rep already. Clarifies if they need full oversight or specific services.",
    hint: "e.g. no team yet, have a GC",
  },
] as const;
