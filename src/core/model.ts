import { openrouter } from "@openrouter/ai-sdk-provider";
import { llmConfig } from "./config.js";

export function createChatModel() {
  return openrouter(llmConfig.modelId);
}
