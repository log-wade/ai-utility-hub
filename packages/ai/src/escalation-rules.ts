/**
 * Escalation rules for the AI agent.
 * When any of these conditions are met, hand off to a human (partner, support).
 */

export interface EscalationCondition {
  id: string;
  description: string;
  /** Trigger phrases or indicators (for agent instructions). */
  triggers: string[];
}

/** Conditions that require human handoff. */
export const ESCALATION_CONDITIONS: EscalationCondition[] = [
  {
    id: "high_budget",
    description: "Project budget or scope suggests high-value engagement (e.g. explicit $5M+, multi-MW, multi-site)",
    triggers: [
      "5 million",
      "$5M",
      "$10M",
      "multi-site",
      "multiple sites",
      "5MW+",
      "above 5MW",
    ],
  },
  {
    id: "explicit_human_request",
    description: "Prospect explicitly asks to speak with a person",
    triggers: [
      "speak to a person",
      "talk to someone",
      "human",
      "real person",
      "sales rep",
      "account manager",
    ],
  },
  {
    id: "frustration_detected",
    description: "Signs of frustration or dissatisfaction",
    triggers: [
      "frustrated",
      "annoyed",
      "not helpful",
      "waste of time",
      "disappointed",
    ],
  },
  {
    id: "legal_or_complex",
    description: "Legal, contract, or highly complex topics",
    triggers: [
      "contract",
      "legal",
      "attorney",
      "lawsuit",
      "liability",
      "indemnification",
    ],
  },
];

/** Instruction text for the ElevenLabs agent system prompt. */
export const ESCALATION_INSTRUCTION = `
When the prospect matches any escalation condition, respond: "I'd like to connect you with our team directly. Please schedule a call using the link I'll share, or share your email and we'll reach out within one business day." Then offer the scheduling link or capture their contact info for follow-up.
`.trim();
