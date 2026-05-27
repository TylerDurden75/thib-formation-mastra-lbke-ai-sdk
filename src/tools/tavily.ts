import { tavilySearch } from "@tavily/ai-sdk";
import {
  hasToolCall,
  stepCountIs,
  type StopCondition,
  type ToolChoice,
} from "ai";
import { llmConfig, type ToolChoiceSetting } from "../core/config.js";

export const TAVILY_TOOL_NAME = "tavilySearch" as const;

export type TavilyTools = {
  tavilySearch: ReturnType<typeof tavilySearch>;
};

export function requireTavilyApiKey(): string {
  if (!llmConfig.tavilyApiKey) {
    throw new Error(
      "TAVILY_API_KEY missing in .env — create a key on https://tavily.com",
    );
  }

  return llmConfig.tavilyApiKey;
}

export function createTavilySearchTool(
  options: Parameters<typeof tavilySearch>[0] = {},
) {
  return tavilySearch({
    apiKey: requireTavilyApiKey(),
    ...options,
  });
}

export function createTavilyTools(
  options: Parameters<typeof tavilySearch>[0] = {},
): TavilyTools {
  return {
    [TAVILY_TOOL_NAME]: createTavilySearchTool(options),
  };
}

export function resolveTavilyToolChoice(
  choice: ToolChoiceSetting,
): ToolChoice<TavilyTools> {
  switch (choice) {
    case "required":
      return "required";
    case "tavilySearch":
      return { type: "tool", toolName: TAVILY_TOOL_NAME };
    default:
      return "auto";
  }
}

export function resolveTavilyStopWhen(): StopCondition<TavilyTools> {
  return llmConfig.stopOnTavily
    ? hasToolCall(TAVILY_TOOL_NAME)
    : stepCountIs(llmConfig.toolMaxSteps);
}

export function describeTavilyStopWhen(): string {
  return llmConfig.stopOnTavily
    ? `hasToolCall('${TAVILY_TOOL_NAME}')`
    : `stepCountIs(${llmConfig.toolMaxSteps})`;
}
