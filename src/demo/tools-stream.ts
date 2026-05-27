import { stepCountIs, streamText } from "ai";
import { llmConfig } from "../core/config.js";
import { createChatModel } from "../core/model.js";
import { weatherUserPrompt } from "../core/prompt.js";
import { weatherTool } from "../tools/weather.js";

export async function runToolsStream(): Promise<void> {
  const model = createChatModel();

  console.log(
    `--- Stream text + tool weather (stopWhen: stepCountIs(${llmConfig.toolMaxSteps})) ---\n`,
  );

  const result = streamText({
    model,
    tools: { weather: weatherTool },
    stopWhen: stepCountIs(llmConfig.toolMaxSteps),
    prompt: weatherUserPrompt,
    maxOutputTokens: llmConfig.maxOutputTokens,
  });

  /* for debug / noise */
  /* console.log("--- fullStream ---\n");

  for await (const part of result.fullStream) {
    console.log(`[${part.type}]`, part);
  } */

  console.log("\n--- Final text ---\n");
  console.log(await result.text);
}
