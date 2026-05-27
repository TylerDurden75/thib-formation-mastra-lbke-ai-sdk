import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  OPENROUTER_API_KEY: z
    .string()
    .min(1, "OPENROUTER_API_KEY missing inside .env"),
  TOOL_MAX_STEPS: z.coerce.number().int().positive().default(5),
  TAVILY_API_KEY: z.string().min(1).optional(),
  STOP_ON_TAVILY: z
    .enum(["true", "false"])
    .default("false")
    .transform((value) => value === "true"),
  TOOL_CHOICE: z.enum(["auto", "required", "tavilySearch"]).default("auto"),
});

export const env = envSchema.parse(process.env);

export const llmConfig = {
  modelId: "mistralai/codestral-2508",
  maxOutputTokens: 500,
  searchMaxOutputTokens: 800,
  tavilyApiKey: env.TAVILY_API_KEY,
  stopOnTavily: env.STOP_ON_TAVILY,
  toolChoice: env.TOOL_CHOICE,
  toolMaxSteps: 10,
} as const;

export type ToolChoiceSetting = typeof llmConfig.toolChoice;
