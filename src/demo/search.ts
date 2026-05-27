import { streamText } from "ai";
import { llmConfig } from "../core/config.js";
import { createChatModel } from "../core/model.js";
import {
  createTavilyTools,
  describeTavilyStopWhen,
  resolveTavilyStopWhen,
  resolveTavilyToolChoice,
} from "../tools/tavily.js";

const langChainPrompt =
  "What is LangChain? Summarize its purpose, main features, and typical use cases for LLM applications.";

export async function runLangChainSearch(): Promise<void> {
  const model = createChatModel();
  const toolChoice = resolveTavilyToolChoice(llmConfig.toolChoice);

  console.log("--- Search LangChain (streamText + Tavily) ---");
  console.log(`stopWhen: ${describeTavilyStopWhen()}`);
  console.log(`toolChoice: ${JSON.stringify(toolChoice)}\n`);

  const result = streamText({
    model,
    tools: createTavilyTools({
      searchDepth: "advanced",
      includeAnswer: true,
      maxResults: 5,
    }),
    toolChoice,
    stopWhen: resolveTavilyStopWhen(),
    prompt: langChainPrompt,
    maxOutputTokens: llmConfig.searchMaxOutputTokens,
  });

  /* for debug / noise */
  /* console.log("--- fullStream (événements clés) ---\n");

  for await (const part of result.fullStream) {
    if (
      part.type === "tool-call" ||
      part.type === "tool-result" ||
      part.type === "text-delta" ||
      part.type === "finish-step" ||
      part.type === "finish" ||
      part.type === "error"
    ) {
      console.log(`[${part.type}]`, part);
    }
  } */

  console.log("\n--- Final text ---\n");
  console.log(await result.text);
}
