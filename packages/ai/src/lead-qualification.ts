/**
 * Lead qualification flow: questions + routing.
 * Single entry point for the AI agent (e.g. ElevenLabs widget) to ask qualification
 * questions and get a routing recommendation (schedule call, resources, follow-up).
 *
 * @example
 * import { QUALIFICATION_QUESTIONS, evaluateRouting } from "@nextgen/ai";
 * // Agent asks each question; collect answers into QualificationAnswers
 * const score = evaluateRouting(answers);
 * if (score.outcome === "schedule_call") openCalendlyUrl();
 */

export {
  QUALIFICATION_QUESTIONS,
  type QualificationQuestion,
  type QualificationField,
} from "./qualification-questions";

export {
  evaluateRouting,
  type RoutingOutcome,
  type QualificationAnswers,
  type QualificationScore,
} from "./routing-rules";
