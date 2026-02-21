/**
 * Routing logic for qualified leads.
 * Determines whether to suggest: Schedule a call (Cal.com/Calendly), Browse resources, or Capture for follow-up.
 */

/** Routing outcome for the AI agent. */
export type RoutingOutcome =
  | "schedule_call"   // High intent, ready to talk → open Cal.com/Calendly
  | "send_to_resources" // Early stage → point to resources/insights
  | "follow_up";       // Capture only → save lead, we'll follow up

/**
 * Collected answers from the qualification flow.
 * Keys match QualificationField; values are raw string answers (or undefined if not answered).
 */
export interface QualificationAnswers {
  project_size?: string | null;
  timeline?: string | null;
  location?: string | null;
  budget_range?: string | null;
  existing_team?: string | null;
}

/**
 * Optional score shape for future Supabase logging.
 * Can be extended with more fields (e.g. intent_score, completeness).
 */
export interface QualificationScore {
  /** Outcome chosen by routing rules. */
  outcome: RoutingOutcome;
  /** Simple 0–100 style score; higher = more qualified / ready to talk. Refinable later. */
  score?: number;
  /** Which rules or triggers contributed (for debugging / tuning). */
  triggers?: string[];
}

/** Keywords that suggest high intent / ready to schedule a call. */
const HIGH_INTENT_KEYWORDS = [
  "schedule", "call", "talk", "meeting", "ready", "soon", "urgent",
  "break ground", "breaking ground", "need to start", "this quarter", "next quarter",
];

/** Keywords that suggest early stage / research only. */
const EARLY_STAGE_KEYWORDS = [
  "exploring", "research", "just looking", "early", "considering",
  "maybe", "someday", "no timeline", "not sure",
];

/**
 * Simple routing rules: score thresholds and keyword triggers.
 * Returns the recommended RoutingOutcome and optional score metadata.
 */
export function evaluateRouting(answers: QualificationAnswers): QualificationScore {
  const triggers: string[] = [];
  let score = 0;
  const maxScore = 100;

  // Project size: sub-5MW or specific MW mentioned = +20
  const size = (answers.project_size ?? "").toLowerCase();
  if (/\d+\s*(mw|megawatt)/i.test(size) || /sub-?5|1-5|under 5|small/i.test(size)) {
    score += 20;
    triggers.push("project_size_in_range");
  } else if (size.length > 0) {
    score += 5;
  }

  // Timeline: near-term (e.g. 12–24 months, quarter mentioned) = +25
  const timeline = (answers.timeline ?? "").toLowerCase();
  if (/\b(q[1-4]\s*20\d{2}|202[5-9]|12\s*month|18\s*month|24\s*month|this year|next year)\b/i.test(timeline)) {
    score += 25;
    triggers.push("timeline_near_term");
  } else if (timeline.length > 0) {
    score += 5;
  }

  // Location given = +10
  if ((answers.location ?? "").trim().length > 0) {
    score += 10;
    triggers.push("location_provided");
  }

  // Budget range given = +15 (shows seriousness)
  if ((answers.budget_range ?? "").trim().length > 0) {
    score += 15;
    triggers.push("budget_provided");
  }

  // Existing team clarified = +10
  if ((answers.existing_team ?? "").trim().length > 0) {
    score += 10;
    triggers.push("existing_team_provided");
  }

  // Keyword overrides (intent)
  const allText = [
    answers.project_size,
    answers.timeline,
    answers.location,
    answers.budget_range,
    answers.existing_team,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const hasHighIntent = HIGH_INTENT_KEYWORDS.some((k) => allText.includes(k));
  const hasEarlyStage = EARLY_STAGE_KEYWORDS.some((k) => allText.includes(k));

  if (hasHighIntent) {
    score = Math.min(maxScore, score + 25);
    triggers.push("high_intent_keywords");
  }
  if (hasEarlyStage) {
    score = Math.max(0, score - 20);
    triggers.push("early_stage_keywords");
  }

  // Cap score
  score = Math.min(maxScore, Math.max(0, score));

  // Routing decision
  let outcome: RoutingOutcome;
  if (score >= 60 && hasHighIntent) {
    outcome = "schedule_call";
  } else if (score >= 40 && !hasEarlyStage) {
    outcome = "schedule_call";
  } else if (score >= 20 || allText.length > 0) {
    outcome = "follow_up";
  } else {
    outcome = "send_to_resources";
  }

  return { outcome, score, triggers };
}
