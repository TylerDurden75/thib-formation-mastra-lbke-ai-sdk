import { generateText, Output, type LanguageModel } from "ai";
import { llmConfig } from "../core/config.js";
import {
  favoriteTechnoUserPrompt,
  nextJsInfoPrompt,
  systemPrompt,
  technoUserPrompt,
  yodaPrefix,
  yodaSystemPrompt,
} from "../core/prompt.js";
import {
  NextJsInfo,
  nextJsInfoSchema,
  technoElementSchema,
  TechnosOutput,
} from "../core/schema.js";

export async function fetchTechnologies(
  model: LanguageModel,
): Promise<TechnosOutput> {
  const { output } = await generateText({
    model,
    system: systemPrompt,
    prompt: technoUserPrompt,
    output: Output.array({
      element: technoElementSchema,
    }),
    maxOutputTokens: llmConfig.maxOutputTokens,
  });

  return output;
}

export function formatTechnologiesReply(output: TechnosOutput): string {
  return JSON.stringify(
    output.map((item) => item.name),
    null,
    2,
  );
}

export async function fetchYodaFavoriteReply(
  model: LanguageModel,
  history: {
    userPrompt: string;
    assistantReply: string;
  },
): Promise<string> {
  const { text } = await generateText({
    model,
    system: yodaSystemPrompt(systemPrompt),
    messages: [
      { role: "user", content: history.userPrompt },
      { role: "assistant", content: history.assistantReply },
      { role: "user", content: favoriteTechnoUserPrompt },
      {
        role: "assistant",
        content: yodaPrefix,
        providerOptions: {
          mistral: {
            prefix: true,
          },
        },
      },
    ],
    maxOutputTokens: llmConfig.maxOutputTokens,
  });

  return text;
}

export function mergePrefixedReply(prefix: string, completion: string): string {
  return completion.startsWith(prefix) ? completion : prefix + completion;
}

export async function fetchNextJsInfo(
  model: LanguageModel,
): Promise<NextJsInfo> {
  const { output } = await generateText({
    model,
    system: systemPrompt,
    prompt: nextJsInfoPrompt,
    output: Output.object({ schema: nextJsInfoSchema }),
    maxOutputTokens: llmConfig.maxOutputTokens,
  });

  return output;
}
