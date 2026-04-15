import { createAgent } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { MemorySaver } from "@langchain/langgraph";
import { ALL_TOOLS } from "./steps/index.js";
import { applyStepMiddleware } from "./middleware/step-router.js";

export function buildAgent(modelName = "gpt-4.1-mini") {
  const model = new ChatOpenAI({ model: modelName });

  return createAgent({
    model,
    tools: ALL_TOOLS,
    middleware: [applyStepMiddleware],
    checkpointer: new MemorySaver(),
  });
}
