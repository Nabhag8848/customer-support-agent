import { z } from "zod";

export const SupportStepSchema = z.enum([
  "warranty_collector",
  "issue_classifier",
  "resolution_specialist",
]);

export const WarrantyStatusSchema = z.enum(["in_warranty", "out_of_warranty"]);

export const IssueTypeSchema = z.enum(["hardware", "software"]);

export type SupportStep = z.infer<typeof SupportStepSchema>;
export type WarrantyStatus = z.infer<typeof WarrantyStatusSchema>;
export type IssueType = z.infer<typeof IssueTypeSchema>;
