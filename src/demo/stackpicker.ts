import { createChatModel } from "../core/model.js";
import { technoUserPrompt, yodaPrefix } from "../core/prompt.js";
import {
  fetchNextJsInfo,
  fetchTechnologies,
  fetchYodaFavoriteReply,
  formatTechnologiesReply,
  mergePrefixedReply,
} from "../llm/stackpicker.js";

export async function runStackpickerDemo(): Promise<void> {
  const model = createChatModel();

  const technologies = await fetchTechnologies(model);
  const assistantReply = formatTechnologiesReply(technologies);

  console.log("--- Technos (Zod-validated JSON) ---\n");
  console.log(assistantReply);

  const followUpReply = await fetchYodaFavoriteReply(model, {
    userPrompt: technoUserPrompt,
    assistantReply,
  });

  console.log("\n--- Yoda says : ---\n");
  console.log(mergePrefixedReply(yodaPrefix, followUpReply));

  const nextJsInfo = await fetchNextJsInfo(model);

  console.log("\n--- Next.js info ---\n");
  console.log(JSON.stringify(nextJsInfo, null, 2));
}
