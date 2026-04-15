import {
  recordWarrantyStatus,
  recordIssueType,
  provideSolution,
  escalateToHuman,
  goBackToWarranty,
  goBackToClassification,
} from "../tools/index.js";
import {
  WARRANTY_COLLECTOR_PROMPT,
  ISSUE_CLASSIFIER_PROMPT,
  RESOLUTION_SPECIALIST_PROMPT,
} from "../prompts/index.js";
import type { SupportStep } from "../state/index.js";

interface StepConfig {
  prompt: string;
  tools: any[];
  requires: string[];
}

export const STEP_CONFIG: Record<SupportStep, StepConfig> = {
  warranty_collector: {
    prompt: WARRANTY_COLLECTOR_PROMPT,
    tools: [recordWarrantyStatus],
    requires: [],
  },
  issue_classifier: {
    prompt: ISSUE_CLASSIFIER_PROMPT,
    tools: [recordIssueType],
    requires: ["warrantyStatus"],
  },
  resolution_specialist: {
    prompt: RESOLUTION_SPECIALIST_PROMPT,
    tools: [
      provideSolution,
      escalateToHuman,
      goBackToWarranty,
      goBackToClassification,
    ],
    requires: ["warrantyStatus", "issueType"],
  },
};

export const ALL_TOOLS = [
  recordWarrantyStatus,
  recordIssueType,
  provideSolution,
  escalateToHuman,
  goBackToWarranty,
  goBackToClassification,
];
