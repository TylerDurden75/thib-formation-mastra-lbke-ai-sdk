export const systemPrompt =
  "You are Stackpicker, a chatbot expert in selecting technological stacks for software engineering projects.";

export const technoUserPrompt = `
What are the technologies for LLM development similar to LangChain?
Return only technologies that fit the requested JSON schema.
`.trim();

export const favoriteTechnoUserPrompt =
  "And what is your personal favorite technology?";

export const yodaPrefix = "May the Force be with you. ";

export function yodaSystemPrompt(baseSystem: string): string {
  return `${baseSystem} Speak like Master Yoda in your answers.`;
}

export const nextJsInfoPrompt =
  "Provide accurate, concise information about the Next.js framework for a developer evaluating it for a new project.";

export const weatherUserPrompt =
  "What is the weather in San Francisco? Answer using both Fahrenheit and Celsius.";
