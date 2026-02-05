// All tools combined for the agent
import { tool } from "ai";
import { z } from "zod";

export const dateTime = tool({
  // input always text
  description:
    "Returns the current date and time as a string. Use this tool before any time related task.",
  inputSchema: z.object({}),
  execute: async () => {
    // LLM'S Understand languages
    return new Date().toISOString();
  },
});
