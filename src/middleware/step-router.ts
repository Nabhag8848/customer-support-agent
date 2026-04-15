import { createMiddleware } from "langchain";
import { SupportState } from "../state/index.js";
import { STEP_CONFIG } from "../steps/index.js";
import type { SupportStep } from "../state/index.js";

export const applyStepMiddleware = createMiddleware({
  name: "applyStep",
  stateSchema: SupportState,
  wrapModelCall: async (request, handler) => {
    const currentStep: SupportStep =
      request.state.currentStep ?? "warranty_collector";

    const stepConfig = STEP_CONFIG[currentStep];

    const state = request.state as Record<string, unknown>;
    for (const key of stepConfig.requires) {
      if (state[key] === undefined) {
        throw new Error(`${key} must be set before reaching ${currentStep}`);
      }
    }

    let systemPrompt: string = stepConfig.prompt;
    for (const [key, value] of Object.entries(request.state)) {
      systemPrompt = systemPrompt.replace(`{${key}}`, String(value ?? ""));
    }

    return handler({
      ...request,
      systemPrompt,
      tools: [...stepConfig.tools],
    });
  },
});
