/**
 * AI agent utilities, prompts, and tool definitions.
 * Phase 1: ElevenLabs Conversational AI widget + knowledge base.
 * Phase 2: Tool-calling agent, text chat widget.
 */

import { join } from "path";

/** Path to the knowledge base folder (services.md, faqs.md, competitive-brief.md). Use with ElevenLabs or other AI agents. */
export const KNOWLEDGE_BASE_PATH = join(__dirname, "..", "knowledge-base");

/** Knowledge base file names for ingestion. */
export const KNOWLEDGE_BASE_FILES = [
  "services.md",
  "faqs.md",
  "competitive-brief.md",
  "guardrails.md",
  "brand-guidelines.md",
  "specialists-overview.md",
] as const;

/** Lead qualification flow: questions, routing rules, and types. */
export {
  QUALIFICATION_QUESTIONS,
  evaluateRouting,
  type QualificationQuestion,
  type QualificationField,
  type RoutingOutcome,
  type QualificationAnswers,
  type QualificationScore,
} from "./lead-qualification";

/** Escalation rules for when to hand off to a human. */
export {
  ESCALATION_CONDITIONS,
  ESCALATION_INSTRUCTION,
  type EscalationCondition,
} from "./escalation-rules";
