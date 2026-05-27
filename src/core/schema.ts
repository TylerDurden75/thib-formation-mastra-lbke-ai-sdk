import { z } from "zod";

export const technoElementSchema = z.object({
  name: z.string().describe("The name of the technology"),
  description: z.string().describe("The description of the technology"),
});

export type TechnoItem = z.infer<typeof technoElementSchema>;
export type TechnosOutput = TechnoItem[];

export const nextJsInfoSchema = z.object({
  name: z.string().describe("Framework name"),
  summary: z
    .string()
    .describe("What Next.js is and its role in the React ecosystem"),
  openSource: z.boolean(),
  companyBacked: z.string().describe("Company under the hood"),
  keyFeatures: z.array(z.string()).describe("Main features of Next.js"),
  useCases: z
    .array(z.string())
    .describe("Typical project types where Next.js is a good fit"),
});

export type NextJsInfo = z.infer<typeof nextJsInfoSchema>;
