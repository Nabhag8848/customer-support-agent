import { StateSchema } from "@langchain/langgraph";
import {
  SupportStepSchema,
  WarrantyStatusSchema,
  IssueTypeSchema,
} from "./schemas.js";

export const SupportState = new StateSchema({
  currentStep: SupportStepSchema.optional(),
  warrantyStatus: WarrantyStatusSchema.optional(),
  issueType: IssueTypeSchema.optional(),
});

export type { SupportStep, WarrantyStatus, IssueType } from "./schemas.js";
export {
  SupportStepSchema,
  WarrantyStatusSchema,
  IssueTypeSchema,
} from "./schemas.js";
