import { z } from "zod";
import { tool } from "langchain";
import { Command } from "@langchain/langgraph";

export const goBackToWarranty = tool(
  async () => {
    return new Command({ update: { currentStep: "warranty_collector" } });
  },
  {
    name: "go_back_to_warranty",
    description: "Go back to warranty verification step.",
    schema: z.object({}),
  },
);

export const goBackToClassification = tool(
  async () => {
    return new Command({ update: { currentStep: "issue_classifier" } });
  },
  {
    name: "go_back_to_classification",
    description: "Go back to issue classification step.",
    schema: z.object({}),
  },
);
