import { tool } from "ai";
import { z } from "zod";

function fahrenheitToCelsius(fahrenheit: number): number {
  return Math.round(((fahrenheit - 32) * 5) / 9);
}

export const weatherTool = tool({
  description:
    "Get the weather in a location. Returns temperature in Fahrenheit and Celsius.",
  inputSchema: z.object({
    location: z.string().describe("The location to get the weather for"),
  }),
  execute: async ({ location }) => {
    const temperatureF = 72 + Math.floor(Math.random() * 21) - 10;
    const temperatureC = fahrenheitToCelsius(temperatureF);

    return {
      location,
      temperatureF,
      temperatureC,
    };
  },
});
