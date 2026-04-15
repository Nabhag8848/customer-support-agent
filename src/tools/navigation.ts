import { z } from "zod";
import { tool, ToolMessage, type ToolRuntime } from "langchain";
import { Command } from "@langchain/langgraph";

export const goBackToWarranty = tool(
  async (_input, config: ToolRuntime) => {
    return new Command({
      update: {
        messages: [
          new ToolMessage({
            content: "Going back to warranty verification step.",
            tool_call_id: config.toolCallId,
          }),
        ],
        currentStep: "warranty_collector",
      },
    });
  },
  {
    name: "go_back_to_warranty",
    description: "Go back to warranty verification step.",
    schema: z.object({}),
  },
);

export const goBackToClassification = tool(
  async (_input, config: ToolRuntime) => {
    return new Command({
      update: {
        messages: [
          new ToolMessage({
            content: "Going back to issue classification step.",
            tool_call_id: config.toolCallId,
          }),
        ],
        currentStep: "issue_classifier",
      },
    });
  },
  {
    name: "go_back_to_classification",
    description: "Go back to issue classification step.",
    schema: z.object({}),
  },
);
